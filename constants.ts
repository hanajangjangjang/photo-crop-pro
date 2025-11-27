import { Translations, Preset } from './types';

export const SUPPORTED_LANGUAGES: { code: any; label: string; flag: string }[] = [
  { code: 'zh-TW', label: '繁體中文', flag: '🇹🇼' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
];

export const PHOTO_PRESETS: Preset[] = [
  {
    id: '1inch',
    nameKey: 'oneInch',
    widthMm: 28,
    heightMm: 35,
    aspectRatio: 28 / 35,
  },
  {
    id: '2inch-head',
    nameKey: 'twoInchHead',
    widthMm: 35,
    heightMm: 45,
    aspectRatio: 35 / 45,
  },
  {
    id: '2inch-half',
    nameKey: 'twoInchHalf',
    widthMm: 42,
    heightMm: 47,
    aspectRatio: 42 / 47,
  },
];

export const TRANSLATIONS: Translations = {
  'zh-TW': {
    title: '證件照產生器',
    subtitle: '專業排版・高畫質',
    selectLanguage: '選擇語言',
    presets: {
      oneInch: '1 吋 (駕照 / 身心障礙手冊)',
      twoInchHead: '2 吋大頭 (身分證 / 護照 / 台胞證)',
      twoInchHalf: '2 吋半身 (健保卡 / 履歷)',
    },
    instructions: {
      step1: '1. 上傳一張符合規格的大頭照，注意解析度要足夠！',
      step2: '2. 裁切照片，比例已鎖定完整圈選即可',
      step3: '3. 電腦右鍵點擊圖片下載檔案、手機請長按圖片儲存',
    },
    actions: {
      upload: '上傳照片',
      changeImage: '更換照片',
      downloadSingle: '下載單張照片',
      downloadSheet: '下載 4x6 沖印排版',
      generating: '排版產生中...',
      cutLines: '加入淺色裁切線',
    },
    footer: 'ID Photo Pro © 2024',
  },
  'en': {
    title: 'ID Photo Pro',
    subtitle: 'Professional Layout & High Quality',
    selectLanguage: 'Language',
    presets: {
      oneInch: '1 Inch (License / ID)',
      twoInchHead: '2 Inch Head (Passport / ID)',
      twoInchHalf: '2 Inch Half (Resume / Insurance)',
    },
    instructions: {
      step1: '1. Upload a compliant ID photo with sufficient resolution!',
      step2: '2. Crop the photo; the aspect ratio is locked.',
      step3: '3. Right-click to download on PC, or long-press to save on mobile.',
    },
    actions: {
      upload: 'Upload Photo',
      changeImage: 'Change Photo',
      downloadSingle: 'Download Single',
      downloadSheet: 'Download 4x6 Sheet',
      generating: 'Processing...',
      cutLines: 'Add faint cut lines',
    },
    footer: 'ID Photo Pro © 2024',
  },
  'ja': {
    title: '証明写真 PRO',
    subtitle: 'プロ仕様・高画質',
    selectLanguage: '言語',
    presets: {
      oneInch: '1インチ (運転免許証)',
      twoInchHead: '2インチ 顔写真 (パスポート)',
      twoInchHalf: '2インチ 半身 (履歴書)',
    },
    instructions: {
      step1: '1. 規格に合った高解像度の写真をアップロードしてください！',
      step2: '2. 写真をトリミングします。比率は固定されています。',
      step3: '3. PCは右クリックで保存、スマホは長押しで保存してください。',
    },
    actions: {
      upload: '写真をアップロード',
      changeImage: '写真を変更',
      downloadSingle: '単枚保存',
      downloadSheet: '4x6 印刷用シート',
      generating: '処理中...',
      cutLines: '切り取り線を追加',
    },
    footer: 'ID Photo Pro © 2024',
  },
  'ko': {
    title: '증명사진 프로',
    subtitle: '전문가용 레이아웃 및 고화질',
    selectLanguage: '언어',
    presets: {
      oneInch: '1인치 (운전면허증)',
      twoInchHead: '2인치 증명사진 (여권)',
      twoInchHalf: '2인치 반명함 (이력서)',
    },
    instructions: {
      step1: '1. 규격에 맞는 고해상도 사진을 업로드하세요!',
      step2: '2. 사진을 자르세요. 비율은 고정되어 있습니다.',
      step3: '3. PC는 우클릭하여 저장, 모바일은 길게 눌러 저장하세요.',
    },
    actions: {
      upload: '사진 업로드',
      changeImage: '사진 변경',
      downloadSingle: '단일 이미지 다운로드',
      downloadSheet: '4x6 인쇄용 시트',
      generating: '처리중...',
      cutLines: '자르는 선 추가',
    },
    footer: 'ID Photo Pro © 2024',
  },
};