export function isImageTooDark(imageElement: HTMLImageElement): boolean {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context || imageElement.naturalWidth === 0 || imageElement.naturalHeight === 0) {
    return true;
  }

  canvas.width = imageElement.naturalWidth;
  canvas.height = imageElement.naturalHeight;
  context.drawImage(imageElement, 0, 0);

  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  let colorSum = 0;

  for (let index = 0; index < imageData.data.length; index += 4) {
    colorSum += (imageData.data[index] + imageData.data[index + 1] + imageData.data[index + 2]) / 3;
  }

  const brightness = colorSum / (canvas.width * canvas.height);
  return brightness < 20;
}