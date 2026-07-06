export interface ProductItem {
  id: string;
  name: string;
  origin: string;
  price: number;
  image: string;
  alt: string;
  notes: string;
  roast: string;
  sca: string;
  badge: string;
  meta: string[];
}

export interface JourneyStop {
  step: string;
  kicker: string;
  title: string;
  copy: string;
  stat: string;
  meta: string;
  img: string;
  tint: string;
  cta?: boolean;
}

export interface StoryChapter {
  num: string;
  place: string;
  alt: string;
  title: string;
  copy: string;
  stat: string;
  chip: string;
}

export interface FlavorNote {
  label: string;
  deg: number;
  dist: number;
  color: string;
  sub: string;
}

export interface ProcessStep {
  t: string;
  d: string;
}
