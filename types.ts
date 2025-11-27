export enum SteelGrade {
  SS304 = '304 (Standard)',
  SS202 = '202 (Economy)',
  SS316 = '316 (Marine)',
}

export enum Category {
  PIPES = 'Pipes & Tubes',
  SHEETS = 'Sheets & Plates',
  FITTINGS = 'Fittings',
  RODS = 'Solid Rods',
  PROFILES = 'Angles & Channels',
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // Price per unit
  unit: string; // 'ft', 'kg', 'pc'
  category: Category;
  grade: SteelGrade;
  image: string;
  deliveryTimeMins: number;
  weightPerUnit: number; // in kg roughly
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}