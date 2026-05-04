// src/data/flashcards.ts
export interface Flashcard {
  label: string;
  imageSrc: string; // data URL or external URL
  audioText: string;
  lang?: string; // e.g., 'zh-TW', 'en-US'
}

// Simple SVGs as data URLs (URL-encoded)
const svgToDataUrl = (svg: string) =>
  `data:image/svg+xml;base64,${btoa(svg)}`;

const makeCircle = (color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><circle cx="64" cy="64" r="50" fill="${color}" /></svg>`;

// Example flashcards
export const flashcards: Flashcard[] = [
  {
    label: '貓',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <circle cx="64" cy="44" r="20" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="50" cy="38" r="6" fill="#000"/>
        <circle cx="78" cy="38" r="6" fill="#000"/>
        <path d="M54 50 q4 -8 12 0" stroke="#000" stroke-width="2" fill="none"/>
      </svg>`
    ),
    audioText: '貓咪',
    lang: 'zh-TW',
  },
  {
    label: '狗',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <ellipse cx="64" cy="50" rx="40" ry="30" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="50" cy="40" r="6" fill="#000"/>
        <circle cx="78" cy="40" r="6" fill="#000"/>
        <path d="M54 60 q4 -8 12 0" stroke="#000" stroke-width="2" fill="none"/>
      </svg>`
    ),
    audioText: '小狗',
    lang: 'zh-TW',
  },
  {
    label: '球',
    imageSrc: svgToDataUrl(makeCircle('#ff0')),
    audioText: '球球',
    lang: 'zh-TW',
  },
  {
    label: '蘋果',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <circle cx="64" cy="64" r="40" fill="#f00" stroke="#000" stroke-width="2"/>
        <rect x="60" y="10" width="8" height="20" fill="#080"/>
      </svg>`
    ),
    audioText: '蘋果',
    lang: 'zh-TW',
  },
  {
    label: '香蕉',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <path d="C20,80 Q40,10 80,50 T140,90" stroke="#ff0" stroke-width="12" fill="none"/>
      </svg>`
    ),
    audioText: '香蕉',
    lang: 'zh-TW',
  },
  {
    label: 'Cat',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <circle cx="64" cy="44" r="20" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="50" cy="38" r="6" fill="#000"/>
        <circle cx="78" cy="38" r="6" fill="#000"/>
        <path d="M54 50 q4 -8 12 0" stroke="#000" stroke-width="2" fill="none"/>
      </svg>`
    ),
    audioText: 'kitty',
    lang: 'en-US',
  },
  {
    label: 'Dog',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <ellipse cx="64" cy="50" rx="40" ry="30" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="50" cy="40" r="6" fill="#000"/>
        <circle cx="78" cy="40" r="6" fill="#000"/>
        <path d="M54 60 q4 -8 12 0" stroke="#000" stroke-width="2" fill="none"/>
      </svg>`
    ),
    audioText: 'puppy',
    lang: 'en-US',
  },
  {
    label: 'Ball',
    imageSrc: svgToDataUrl(makeCircle('#ff0')),
    audioText: 'ball',
    lang: 'en-US',
  },
  {
    label: 'Apple',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <circle cx="64" cy="64" r="40" fill="#f00" stroke="#000" stroke-width="2"/>
        <rect x="60" y="10" width="8" height="20" fill="#080"/>
      </svg>`
    ),
    audioText: 'apple',
    lang: 'en-US',
  },
  {
    label: 'Banana',
    imageSrc: svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
        <path d="C20,80 Q40,10 80,50 T140,90" stroke="#ff0" stroke-width="12" fill="none"/>
      </svg>`
    ),
    audioText: 'banana',
    lang: 'en-US',
  },
];