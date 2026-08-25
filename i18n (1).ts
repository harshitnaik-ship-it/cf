import type { Language } from "./types.ts";

export const languages: Array<{ code: Language; label: string; nativeLabel: string }> = [
    { code: "en", label: "English", nativeLabel: "English" },
    { code: "fr", label: "French", nativeLabel: "Français" },
    { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
    { code: "es", label: "Spanish", nativeLabel: "Español" },
    { code: "zh", label: "Chinese", nativeLabel: "中文" },
    { code: "bn", label: "Bengali", nativeLabel: "বাংলা" },
];

const translations = {
    en: {
        language: "Language",
        citizenPortal: "Citizen Portal",
        integrityPortal: "Integrity Portal",
        adminDashboard: "Admin Dashboard",
        fieldOperations: "Field Operations",
        systemAnalytics: "System Analytics",
        systemStatus: "System Status",
        operational: "Operational",
        secure: "SECURE",
        switchPersona: "Switch Persona & Role",
        citizen: "Citizen",
        vault: "Vault",
        admin: "Admin",
        field: "Field",
        analytics: "Analytics",
        platformDescription: "AI-Assisted Civic Accountability & Integrity Platform",
        footer: "© 2026 CivicAI Global Monitoring System • v2.5.0-stable",
        database: "Database Cluster: Primary",
        aiNode: "AI Node: Gemini-3.7-Flash",
    },
    hi: {
        language: "भाषा",
        citizenPortal: "नागरिक पोर्टल",
        integrityPortal: "सत्यनिष्ठा पोर्टल",
        adminDashboard: "प्रशासन डैशबोर्ड",
        fieldOperations: "मैदानी संचालन",
        systemAnalytics: "सिस्टम एनालिटिक्स",
        systemStatus: "सिस्टम स्थिति",
        operational: "सक्रिय",
        secure: "सुरक्षित",
        switchPersona: "भूमिका बदलें",
        citizen: "नागरिक",
        vault: "वॉल्ट",
        admin: "प्रशासन",
        field: "मैदान",
        analytics: "एनालिटिक्स",
        platformDescription: "AI-सहायित नागरिक जवाबदेही और सत्यनिष्ठा प्लेटफ़ॉर्म",
        footer: "© 2026 CivicAI ग्लोबल मॉनिटरिंग सिस्टम • v2.5.0-stable",
        database: "डेटाबेस क्लस्टर: प्राथमिक",
        aiNode: "AI नोड: Gemini-3.7-Flash",
    },
    es: {
        language: "Idioma",
        citizenPortal: "Portal Ciudadano",
        integrityPortal: "Portal de Integridad",
        adminDashboard: "Panel de Administración",
        fieldOperations: "Operaciones de Campo",
        systemAnalytics: "Analítica del Sistema",
        systemStatus: "Estado del Sistema",
        operational: "Operativo",
        secure: "SEGURO",
        switchPersona: "Cambiar Persona y Rol",
        citizen: "Ciudadano",
        vault: "Bóveda",
        admin: "Admin",
        field: "Campo",
        analytics: "Analítica",
        platformDescription: "Plataforma de responsabilidad e integridad cívica asistida por IA",
        footer: "© 2026 Sistema de Monitoreo Global CivicAI • v2.5.0-stable",
        database: "Clúster de Base de Datos: Primario",
        aiNode: "Nodo de IA: Gemini-3.7-Flash",
    },
    fr: {
        language: "Langue",
        citizenPortal: "Portail citoyen",
        integrityPortal: "Portail d'intégrité",
        adminDashboard: "Tableau de bord administratif",
        fieldOperations: "Opérations de terrain",
        systemAnalytics: "Analyses du système",
        systemStatus: "État du système",
        operational: "Opérationnel",
        secure: "SÉCURISÉ",
        switchPersona: "Changer de profil et de rôle",
        citizen: "Citoyen",
        vault: "Coffre",
        admin: "Admin",
        field: "Terrain",
        analytics: "Analyses",
        platformDescription: "Plateforme de responsabilité et d'intégrité civique assistée par IA",
        footer: "© 2026 Système mondial de surveillance CivicAI • v2.5.0-stable",
        database: "Cluster de base de données : principal",
        aiNode: "Nœud IA : Gemini-3.7-Flash",
    },
    zh: {
        language: "语言",
        citizenPortal: "公民门户",
        integrityPortal: "诚信门户",
        adminDashboard: "管理面板",
        fieldOperations: "现场运营",
        systemAnalytics: "系统分析",
        systemStatus: "系统状态",
        operational: "运行中",
        secure: "安全",
        switchPersona: "切换身份和角色",
        citizen: "公民",
        vault: "保险库",
        admin: "管理员",
        field: "现场",
        analytics: "分析",
        platformDescription: "AI 辅助的公民问责与诚信平台",
        footer: "© 2026 CivicAI 全球监控系统 • v2.5.0-stable",
        database: "数据库集群：主集群",
        aiNode: "AI 节点：Gemini-3.7-Flash",
    },
    bn: {
        language: "ভাষা",
        citizenPortal: "নাগরিক পোর্টাল",
        integrityPortal: "সততা পোর্টাল",
        adminDashboard: "প্রশাসন ড্যাশবোর্ড",
        fieldOperations: "মাঠ পরিচালনা",
        systemAnalytics: "সিস্টেম অ্যানালিটিক্স",
        systemStatus: "সিস্টেমের অবস্থা",
        operational: "সচল",
        secure: "নিরাপদ",
        switchPersona: "পরিচয় ও ভূমিকা বদলান",
        citizen: "নাগরিক",
        vault: "ভল্ট",
        admin: "অ্যাডমিন",
        field: "মাঠ",
        analytics: "অ্যানালিটিক্স",
        platformDescription: "AI-সহায়িত নাগরিক জবাবদিহি ও সততা প্ল্যাটফর্ম",
        footer: "© 2026 CivicAI গ্লোবাল মনিটরিং সিস্টেম • v2.5.0-stable",
        database: "ডেটাবেস ক্লাস্টার: প্রাথমিক",
        aiNode: "AI নোড: Gemini-3.7-Flash",
    },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function translate(language: Language, key: TranslationKey): string {
    const lang = language as keyof typeof translations;
    return translations[lang]?.[key] ?? translations.en[key];
}

const phraseTranslations: Record<Language, Record<string, string>> = {
    en: {},
    hi: {
        "Citizen Accountability Dashboard": "नागरिक जवाबदेही डैशबोर्ड",
        "Integrity Evidence Vault": "सत्यनिष्ठा साक्ष्य वॉल्ट",
        "Neighborhood Live Issue Map": "पड़ोस का लाइव समस्या मानचित्र",
        "High Urgency Neighborhood Alerts": "पड़ोस की उच्च प्राथमिकता सूचनाएं",
        "Start Report": "रिपोर्ट शुरू करें",
        "Open Vault": "वॉल्ट खोलें",
        "System Analytics": "सिस्टम एनालिटिक्स",
        "Field Officer Operations": "मैदानी अधिकारी संचालन",
        "Total Assigned": "कुल सौंपे गए",
        "In Progress": "प्रगति में",
        "Critical Urgency": "अत्यंत जरूरी",
        "Resolved": "समाधान किया गया",
        "Search tickets, addresses...": "टिकट, पते खोजें...",
        "Status:": "स्थिति:",
        "Sort:": "क्रम:",
        "Report Issue": "समस्या रिपोर्ट करें",
        "Submit Report": "रिपोर्ट जमा करें",
        "Cancel": "रद्द करें",
        "Close": "बंद करें",
        "Description": "विवरण",
        "Category": "श्रेणी",
        "Department": "विभाग",
        "Assigned Officer": "सौंपे गए अधिकारी",
        "Report Count / Upvotes": "रिपोर्ट संख्या / समर्थन",
        "Search": "खोजें",
        "Refresh": "रिफ्रेश करें",
        "Loading...": "लोड हो रहा है...",
        "No issues found": "कोई समस्या नहीं मिली",
        "Target threshold: > 90%": "लक्ष्य सीमा: > 90%",
        "Based on verified sign-offs": "सत्यापित अनुमोदनों पर आधारित",
    },
    es: {
        "Citizen Accountability Dashboard": "Panel de Responsabilidad Ciudadana",
        "Integrity Evidence Vault": "Bóveda de Evidencias de Integridad",
        "Neighborhood Live Issue Map": "Mapa de Problemas en Vivo del Vecindario",
        "High Urgency Neighborhood Alerts": "Alertas Vecinales de Alta Urgencia",
        "Start Report": "Iniciar Reporte",
        "Open Vault": "Abrir Bóveda",
        "System Analytics": "Analítica del Sistema",
        "Field Officer Operations": "Operaciones del Oficial de Campo",
        "Total Assigned": "Total Asignado",
        "In Progress": "En Progreso",
        "Critical Urgency": "Urgencia Crítica",
        "Resolved": "Resuelto",
        "Search tickets, addresses...": "Buscar tickets, direcciones...",
        "Status:": "Estado:",
        "Sort:": "Ordenar:",
        "Report Issue": "Reportar Problema",
        "Submit Report": "Enviar Reporte",
        "Cancel": "Cancelar",
        "Close": "Cerrar",
        "Description": "Descripción",
        "Category": "Categoría",
        "Department": "Departamento",
        "Assigned Officer": "Oficial Asignado",
        "Report Count / Upvotes": "Informes / Votos",
        "Search": "Buscar",
        "Refresh": "Actualizar",
        "Loading...": "Cargando...",
        "No issues found": "No se encontraron problemas",
        "Target threshold: > 90%": "Umbral objetivo: > 90%",
        "Based on verified sign-offs": "Basado en aprobaciones verificadas",
    },
    fr: {},
    zh: {},
    bn: {
        "Citizen Accountability Dashboard": "নাগরিক জবাবদিহি ড্যাশবোর্ড",
        "Integrity Evidence Vault": "সততা প্রমাণ ভল্ট",
        "Neighborhood Live Issue Map": "এলাকার লাইভ সমস্যা মানচিত্র",
        "High Urgency Neighborhood Alerts": "এলাকার উচ্চ জরুরি সতর্কতা",
        "Start Report": "রিপোর্ট শুরু করুন",
        "Open Vault": "ভল্ট খুলুন",
        "System Analytics": "সিস্টেম অ্যানালিটিক্স",
        "Field Officer Operations": "মাঠ কর্মকর্তার পরিচালনা",
        "Total Assigned": "মোট বরাদ্দ",
        "In Progress": "চলমান",
        "Critical Urgency": "অত্যন্ত জরুরি",
        "Resolved": "সমাধান হয়েছে",
        "Search tickets, addresses...": "টিকিট, ঠিকানা খুঁজুন...",
        "Status:": "অবস্থা:",
        "Sort:": "সাজান:",
        "Report Issue": "সমস্যা রিপোর্ট করুন",
        "Submit Report": "রিপোর্ট জমা দিন",
        "Cancel": "বাতিল",
        "Close": "বন্ধ করুন",
        "Description": "বিবরণ",
        "Category": "বিভাগ",
        "Department": "দপ্তর",
        "Assigned Officer": "দায়িত্বপ্রাপ্ত কর্মকর্তা",
        "Report Count / Upvotes": "রিপোর্ট / সমর্থন",
        "Search": "খুঁজুন",
        "Refresh": "রিফ্রেশ",
        "Loading...": "লোড হচ্ছে...",
        "No issues found": "কোনো সমস্যা পাওয়া যায়নি",
        "Target threshold: > 90%": "লক্ষ্য সীমা: > ৯০%",
        "Based on verified sign-offs": "যাচাইকৃত অনুমোদনের ভিত্তিতে",
    },
};

export function translateText(language: Language, text: string): string {
    if (language === "en") return text;
    const normalizedText = text.trim();
    const translated = phraseTranslations[language][normalizedText];
    if (translated) {
        return text.replace(normalizedText, translated);
    }

    const dictionaryEntry = Object.entries(translations.en).find(([, value]) => value === normalizedText);
    if (dictionaryEntry) {
        return text.replace(normalizedText, translate(language, dictionaryEntry[0] as TranslationKey));
    }
    return text;
}

const originalTextNodes = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Record<string, string>>();

export function localizeDocument(language: Language): void {
    const root = document.querySelector("main") ?? document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
        const textNode = node as Text;
        const original = originalTextNodes.get(textNode) ?? textNode.nodeValue ?? "";
        originalTextNodes.set(textNode, original);
        textNode.nodeValue = translateText(language, original);
    }

    root.querySelectorAll<HTMLElement>("input, textarea, select, [aria-label], [title]").forEach((element) => {
        const attributes = originalAttributes.get(element) ?? {};
        for (const attribute of ["placeholder", "aria-label", "title"]) {
            const value = element.getAttribute(attribute);
            if (value !== null && attributes[attribute] === undefined) attributes[attribute] = value;
            if (attributes[attribute] !== undefined) element.setAttribute(attribute, translateText(language, attributes[attribute]));
        }
        originalAttributes.set(element, attributes);
    });
}
