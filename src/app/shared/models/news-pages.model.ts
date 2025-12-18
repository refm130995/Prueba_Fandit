export type SectionsLayout = 'grid' | 'split';
export type SectionSlot = 'left' | 'right';

export interface NewsSection {
  title: string | null;
  body: string;
  isHtml: boolean;
  slot?: SectionSlot;
}

export interface NewsPage {
  key: string;
  menuLabel: string;
  accentColor?: string;
  title: string;
  imageUrl: string;
  sections: NewsSection[];
  sectionsLayout?: SectionsLayout;
}

export interface NewsIntro {
  title: string;
  body: string;
  imageUrl: string;
  nextLabel?: string;
}
