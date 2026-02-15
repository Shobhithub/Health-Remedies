
export interface Remedy {
  title: string;
  description: string;
  instructions: string[];
}

export interface Ailment {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  symptoms: string[];
  causes: string[];
  remedies: Remedy[];
  imageUrl: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export enum AppRoute {
  HOME = 'home',
  AILMENT_LIST = 'list',
  AILMENT_DETAIL = 'detail',
  AI_ASSISTANT = 'assistant',
  ABOUT = 'about'
}
