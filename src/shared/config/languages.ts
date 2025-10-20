export const MeowFactLanguages = ['rus', 'eng', 'ger'] as const
export type TypeMeowFactLanguage = (typeof MeowFactLanguages)[number]
