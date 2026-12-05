export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  categories?: string[];
  image: string;
  date: string;
  href: string;
  slug?: string;
  content?: string;
  tags?: string[];
  authorName?: string;
  areaName?: string;
};

// Geographic labels used only to group published articles by state.
export const stateList = [
  "उत्तर प्रदेश", "उत्तराखंड", "दिल्ली", "पंजाब", "झारखंड", "बिहार",
  "छत्तीसगढ़", "गुजरात", "हरियाणा", "हिमाचल प्रदेश", "मध्य प्रदेश",
  "राजस्थान", "महाराष्ट्र", "पश्चिम बंगाल", "तमिलनाडु",
];
