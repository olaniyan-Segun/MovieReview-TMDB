// languageUtils.js

// A map of language codes to full names
const languageMap = {
    en: "English",
    es: "Spanish",
    fr: "French",
    de: "German",
    it: "Italian",
    ja: "Japanese",
    ko: "Korean",
    zh: "Chinese",
    hi: "Hindi",
    ar: "Arabic",
    ru: "Russian",
    pt: "Portuguese",
    // Add more language mappings as needed
};

/**
 * Converts a language abbreviation to its full name.
 * @param {string} abbreviation - The language abbreviation (e.g., 'en').
 * @returns {string} - The full name of the language (e.g., 'English').
 */
export function getLanguageName(abbreviation) {
    return languageMap[abbreviation] || "Unknown Language";
}
