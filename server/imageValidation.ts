import sharp from "sharp";

export interface ValidationResult {
  valid: boolean;
  reason?: string;
  brightness?: number;
  contrast?: number;
}

export async function validateUploadedImage(buffer: Buffer): Promise<ValidationResult> {
  try {
    const image = sharp(buffer, { failOn: "error" });
    const metadata = await image.metadata();

    if (!metadata.width || !metadata.height) {
      return { valid: false, reason: "Unable to read image." };
    }

    if (metadata.width < 400 || metadata.height < 300) {
      return { valid: false, reason: "Image resolution is too low." };
    }

    const { data, info } = await image
      .resize({
        width: 256,
        height: 256,
        fit: "inside",
        withoutEnlargement: true,
      })
      .removeAlpha()
      .toColourspace("srgb")
      .raw()
      .toBuffer({ resolveWithObject: true });

    const channels = Math.max(1, info.channels || 3);
    const pixelCount = info.width * info.height;
    if (pixelCount === 0) {
      return { valid: false, reason: "Invalid or corrupted image." };
    }

    let brightnessSum = 0;
    let brightnessSquaredSum = 0;
    let veryDarkPixels = 0;

    for (let index = 0; index < data.length; index += channels) {
      const r = data[index];
      const g = data[index + 1] ?? r;
      const b = data[index + 2] ?? r;
      const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      brightnessSum += luminance;
      brightnessSquaredSum += luminance * luminance;

      if (luminance < 10) {
        veryDarkPixels += 1;
      }
    }

    const meanBrightness = brightnessSum / pixelCount;
    const variance = brightnessSquaredSum / pixelCount - meanBrightness * meanBrightness;
    const standardDeviation = Math.sqrt(Math.max(variance, 0));
    const darkPixelRatio = veryDarkPixels / pixelCount;

    if (darkPixelRatio > 0.95) {
      return {
        valid: false,
        reason: "Image is almost completely black. Please capture the issue again.",
        brightness: meanBrightness,
        contrast: standardDeviation,
      };
    }

    if (meanBrightness < 15 && standardDeviation < 8) {
      return {
        valid: false,
        reason: "Image is too dark or does not contain enough visual information.",
        brightness: meanBrightness,
        contrast: standardDeviation,
      };
    }

    if (standardDeviation < 4) {
      return {
        valid: false,
        reason: "Image does not contain enough visual detail.",
        brightness: meanBrightness,
        contrast: standardDeviation,
      };
    }

    return {
      valid: true,
      brightness: meanBrightness,
      contrast: standardDeviation,
    };
  } catch {
    return { valid: false, reason: "Invalid or corrupted image." };
  }
}
