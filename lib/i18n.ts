export interface Language {
  code: string
  name: string
  nativeName: string
  flag: string
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳" },
]

export type TranslationKey =
  | "common.welcome"
  | "common.loading"
  | "common.error"
  | "common.retry"
  | "common.save"
  | "common.cancel"
  | "common.continue"
  | "common.back"
  | "nav.home"
  | "nav.student"
  | "nav.teacher"
  | "nav.settings"
  | "student.dashboard"
  | "student.progress"
  | "student.achievements"
  | "student.lessons"
  | "student.grade"
  | "student.score"
  | "student.stars"
  | "student.badges"
  | "teacher.dashboard"
  | "teacher.students"
  | "teacher.analytics"
  | "teacher.reports"
  | "teacher.classOverview"
  | "games.circuit.title"
  | "games.circuit.description"
  | "games.plantGrowth.title"
  | "games.plantGrowth.description"
  | "games.waterCycle.title"
  | "games.waterCycle.description"
  | "games.fractions.title"
  | "games.fractions.description"
  | "sync.online"
  | "sync.offline"
  | "sync.syncing"
  | "sync.lastSync"
  | "settings.language"
  | "settings.audio"
  | "settings.notifications"

export const translations: Record<string, Record<TranslationKey, string>> = {
  en: {
    "common.welcome": "Welcome",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.retry": "Retry",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.continue": "Continue",
    "common.back": "Back",
    "nav.home": "Home",
    "nav.student": "Student",
    "nav.teacher": "Teacher",
    "nav.settings": "Settings",
    "student.dashboard": "Student Dashboard",
    "student.progress": "Progress",
    "student.achievements": "Achievements",
    "student.lessons": "Lessons",
    "student.grade": "Grade",
    "student.score": "Score",
    "student.stars": "Stars",
    "student.badges": "Badges",
    "teacher.dashboard": "Teacher Dashboard",
    "teacher.students": "Students",
    "teacher.analytics": "Analytics",
    "teacher.reports": "Reports",
    "teacher.classOverview": "Class Overview",
    "games.circuit.title": "Circuit Builder",
    "games.circuit.description": "Learn about electricity by building circuits",
    "games.plantGrowth.title": "Plant Growth",
    "games.plantGrowth.description": "Discover how plants grow and what they need",
    "games.waterCycle.title": "Water Cycle",
    "games.waterCycle.description": "Explore how water moves through our environment",
    "games.fractions.title": "Fraction Fun",
    "games.fractions.description": "Master fractions through interactive puzzles",
    "sync.online": "Online",
    "sync.offline": "Offline",
    "sync.syncing": "Syncing...",
    "sync.lastSync": "Last sync",
    "settings.language": "Language",
    "settings.audio": "Audio",
    "settings.notifications": "Notifications",
  },
  hi: {
    "common.welcome": "स्वागत",
    "common.loading": "लोड हो रहा है...",
    "common.error": "त्रुटि",
    "common.retry": "पुनः प्रयास",
    "common.save": "सेव करें",
    "common.cancel": "रद्द करें",
    "common.continue": "जारी रखें",
    "common.back": "वापस",
    "nav.home": "होम",
    "nav.student": "छात्र",
    "nav.teacher": "शिक्षक",
    "nav.settings": "सेटिंग्स",
    "student.dashboard": "छात्र डैशबोर्ड",
    "student.progress": "प्रगति",
    "student.achievements": "उपलब्धियां",
    "student.lessons": "पाठ",
    "student.grade": "कक्षा",
    "student.score": "स्कोर",
    "student.stars": "सितारे",
    "student.badges": "बैज",
    "teacher.dashboard": "शिक्षक डैशबोर्ड",
    "teacher.students": "छात्र",
    "teacher.analytics": "विश्लेषण",
    "teacher.reports": "रिपोर्ट",
    "teacher.classOverview": "कक्षा अवलोकन",
    "games.circuit.title": "सर्किट बिल्डर",
    "games.circuit.description": "सर्किट बनाकर बिजली के बारे में सीखें",
    "games.plantGrowth.title": "पौधे की वृद्धि",
    "games.plantGrowth.description": "जानें कि पौधे कैसे बढ़ते हैं और उन्हें क्या चाहिए",
    "games.waterCycle.title": "जल चक्र",
    "games.waterCycle.description": "देखें कि पानी हमारे वातावरण में कैसे घूमता है",
    "games.fractions.title": "भिन्न मज़ा",
    "games.fractions.description": "इंटरैक्टिव पहेलियों के माध्यम से भिन्न में महारत हासिल करें",
    "sync.online": "ऑनलाइन",
    "sync.offline": "ऑफलाइन",
    "sync.syncing": "सिंक हो रहा है...",
    "sync.lastSync": "अंतिम सिंक",
    "settings.language": "भाषा",
    "settings.audio": "ऑडियो",
    "settings.notifications": "सूचनाएं",
  },
  // Additional languages would be added here
}

export class I18nManager {
  private currentLanguage = "en"
  private fallbackLanguage = "en"

  constructor() {
    this.loadLanguageFromStorage()
  }

  private loadLanguageFromStorage() {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("rural-stem-language")
      if (saved && this.isLanguageSupported(saved)) {
        this.currentLanguage = saved
      } else {
        // Detect browser language
        const browserLang = navigator.language.split("-")[0]
        if (this.isLanguageSupported(browserLang)) {
          this.currentLanguage = browserLang
        }
      }
    }
  }

  private isLanguageSupported(lang: string): boolean {
    return SUPPORTED_LANGUAGES.some((l) => l.code === lang)
  }

  setLanguage(languageCode: string) {
    if (this.isLanguageSupported(languageCode)) {
      this.currentLanguage = languageCode
      if (typeof window !== "undefined") {
        localStorage.setItem("rural-stem-language", languageCode)
        // Trigger language change event
        window.dispatchEvent(
          new CustomEvent("languageChanged", {
            detail: { language: languageCode },
          }),
        )
      }
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguage
  }

  translate(key: TranslationKey): string {
    const currentTranslations = translations[this.currentLanguage]
    const fallbackTranslations = translations[this.fallbackLanguage]

    return currentTranslations?.[key] || fallbackTranslations?.[key] || key
  }

  getLanguageInfo(code: string): Language | undefined {
    return SUPPORTED_LANGUAGES.find((lang) => lang.code === code)
  }

  getAllLanguages(): Language[] {
    return SUPPORTED_LANGUAGES
  }
}

export const i18n = new I18nManager()
