export type Language = 'zh-TW' | 'en' | 'ja' | 'ko';

export interface Preset {
  id: string;
  nameKey: keyof Translation['presets'];
  widthMm: number;
  heightMm: number;
  aspectRatio: number;
}

export interface Translation {
  title: string;
  subtitle: string;
  selectLanguage: string;
  presets: {
    oneInch: string;
    twoInchHead: string;
    twoInchHalf: string;
  };
  instructions: {
    step1: string;
    step2: string;
    step3: string;
  };
  actions: {
    upload: string;
    changeImage: string;
    downloadSingle: string;
    downloadSheet: string;
    generating: string;
    cutLines: string;
  };
  footer: string;
}

export type Translations = Record<Language, Translation>;
