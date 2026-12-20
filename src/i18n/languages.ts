export type SupportedLanguageCode =
  | 'en'
  | 'hi'
  | 'es'
  | 'zh'
  | 'bn'
  | 'fr'
  | 'pt'
  | 'id'
  | 'ar'
  | 'ur'
  | 'ru'
  | 'ja'
  | 'de';

export interface LanguageMeta {
  code: SupportedLanguageCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  ogLocale: string;
}

export const DEFAULT_LANGUAGE: SupportedLanguageCode = 'en';
export const LANGUAGE_STORAGE_KEY = 'uf-language';

export const I18N_NAMESPACES = [
  'common',
  'navigation',
  'homepage',
  'earth',
  'planets',
  'solar-system',
  'species',
  'deep-space',
  'black-holes',
  'missions',
  'evolution',
  'facts',
  'about',
  'contact',
  'admin',
] as const;

export type I18nNamespace = (typeof I18N_NAMESPACES)[number];

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
    hreflang: 'en',
    ogLocale: 'en_US',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortLabel: 'हिं',
    dir: 'ltr',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortLabel: 'ES',
    dir: 'ltr',
    hreflang: 'es',
    ogLocale: 'es_ES',
  },
  {
    code: 'zh',
    nativeName: '简体中文',
    englishName: 'Simplified Chinese',
    shortLabel: '中文',
    dir: 'ltr',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
  },
  {
    code: 'bn',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    shortLabel: 'বাং',
    dir: 'ltr',
    hreflang: 'bn',
    ogLocale: 'bn_BD',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    shortLabel: 'FR',
    dir: 'ltr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
  },
  {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    shortLabel: 'PT',
    dir: 'ltr',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    shortLabel: 'ID',
    dir: 'ltr',
    hreflang: 'id',
    ogLocale: 'id_ID',
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Modern Standard Arabic',
    shortLabel: 'عربي',
    dir: 'rtl',
    hreflang: 'ar',
    ogLocale: 'ar_AR',
  },
  {
    code: 'ur',
    nativeName: 'اُردُو',
    englishName: 'Urdu',
    shortLabel: 'اردو',
    dir: 'rtl',
    hreflang: 'ur',
    ogLocale: 'ur_PK',
  },
  {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    shortLabel: 'RU',
    dir: 'ltr',
    hreflang: 'ru',
    ogLocale: 'ru_RU',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    shortLabel: '日本',
    dir: 'ltr',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortLabel: 'DE',
    dir: 'ltr',
    hreflang: 'de',
    ogLocale: 'de_DE',
  },
] as const;

export const SUPPORTED_LANGUAGE_CODES: SupportedLanguageCode[] = SUPPORTED_LANGUAGES.map((l) => l.code);

const LANGUAGE_META_MAP: Record<SupportedLanguageCode, LanguageMeta> = SUPPORTED_LANGUAGES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<SupportedLanguageCode, LanguageMeta>,
);

const ALIAS_MAP: Record<string, SupportedLanguageCode> = {
  en: 'en',
  'en-us': 'en',
  'en-gb': 'en',
  'en-in': 'en',
  hi: 'hi',
  'hi-in': 'hi',
  es: 'es',
  'es-es': 'es',
  'es-419': 'es',
  'es-mx': 'es',
  zh: 'zh',
  'zh-cn': 'zh',
  'zh-hans': 'zh',
  'zh-sg': 'zh',
  bn: 'bn',
  'bn-in': 'bn',
  'bn-bd': 'bn',
  fr: 'fr',
  'fr-fr': 'fr',
  'fr-ca': 'fr',
  pt: 'pt',
  'pt-br': 'pt',
  'pt-pt': 'pt',
  id: 'id',
  in: 'id',
  'id-id': 'id',
  ar: 'ar',
  'ar-sa': 'ar',
  'ar-eg': 'ar',
  'ar-ae': 'ar',
  ur: 'ur',
  'ur-pk': 'ur',
  'ur-in': 'ur',
  ru: 'ru',
  'ru-ru': 'ru',
  ja: 'ja',
  'ja-jp': 'ja',
  de: 'de',
  'de-de': 'de',
  'de-at': 'de',
  'de-ch': 'de',
};

export function normalizeLanguageCode(raw?: string | null): SupportedLanguageCode {
  if (!raw) return DEFAULT_LANGUAGE;
  const cleaned = raw.trim().toLowerCase().replace(/_/g, '-');
  if (ALIAS_MAP[cleaned]) return ALIAS_MAP[cleaned];
  const base = cleaned.split('-')[0];
  if (ALIAS_MAP[base]) return ALIAS_MAP[base];
  return DEFAULT_LANGUAGE;
}

export function getLanguageMeta(raw?: string | null): LanguageMeta {
  return LANGUAGE_META_MAP[normalizeLanguageCode(raw)];
}

export function isRtlLanguage(raw?: string | null): boolean {
  return getLanguageMeta(raw).dir === 'rtl';
}
