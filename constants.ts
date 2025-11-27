import { Category, Product, SteelGrade } from './types';

export const PRODUCTS: Product[] = [
  // Pipes
  {
    id: 'p1',
    name: '1" Round Pipe (Mirror Finish)',
    description: 'High polish decorative pipe for railings.',
    price: 120,
    unit: 'ft',
    category: Category.PIPES,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=1',
    deliveryTimeMins: 12,
    weightPerUnit: 0.8
  },
  {
    id: 'p2',
    name: '2" Square Tube (Matt)',
    description: 'Structural square tube for furniture frames.',
    price: 240,
    unit: 'ft',
    category: Category.PIPES,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=2',
    deliveryTimeMins: 15,
    weightPerUnit: 1.5
  },
  {
    id: 'p3',
    name: '1.5" Round Pipe (Economy)',
    description: 'Standard pipe for indoor use.',
    price: 85,
    unit: 'ft',
    category: Category.PIPES,
    grade: SteelGrade.SS202,
    image: 'https://picsum.photos/200/200?random=3',
    deliveryTimeMins: 10,
    weightPerUnit: 0.9
  },
  
  // Sheets
  {
    id: 's1',
    name: '4x8\' SS Sheet 1mm',
    description: 'Standard cold rolled sheet.',
    price: 3200,
    unit: 'sheet',
    category: Category.SHEETS,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=4',
    deliveryTimeMins: 25,
    weightPerUnit: 24
  },
  {
    id: 's2',
    name: 'SS Chequered Plate 3mm',
    description: 'Anti-slip flooring plate.',
    price: 5500,
    unit: 'sheet',
    category: Category.SHEETS,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=5',
    deliveryTimeMins: 30,
    weightPerUnit: 45
  },

  // Fittings
  {
    id: 'f1',
    name: '90° Elbow 1"',
    description: 'Seamless weld elbow.',
    price: 45,
    unit: 'pc',
    category: Category.FITTINGS,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=6',
    deliveryTimeMins: 8,
    weightPerUnit: 0.1
  },
  {
    id: 'f2',
    name: 'Base Plate Cover 2"',
    description: 'Decorative cover for railing base.',
    price: 25,
    unit: 'pc',
    category: Category.FITTINGS,
    grade: SteelGrade.SS202,
    image: 'https://picsum.photos/200/200?random=7',
    deliveryTimeMins: 8,
    weightPerUnit: 0.05
  },
  {
    id: 'f3',
    name: 'Glass Holder D-Bracket',
    description: 'For glass railing systems.',
    price: 150,
    unit: 'pc',
    category: Category.FITTINGS,
    grade: SteelGrade.SS316,
    image: 'https://picsum.photos/200/200?random=8',
    deliveryTimeMins: 12,
    weightPerUnit: 0.3
  },
  
  // Rods
  {
    id: 'r1',
    name: '10mm Round Bar',
    description: 'Solid bright bar for machining.',
    price: 180,
    unit: 'kg',
    category: Category.RODS,
    grade: SteelGrade.SS304,
    image: 'https://picsum.photos/200/200?random=9',
    deliveryTimeMins: 20,
    weightPerUnit: 1
  },

  // Marine
  {
    id: 'm1',
    name: 'Marine Grade 1.5" Pipe',
    description: 'High corrosion resistance for coastal areas.',
    price: 280,
    unit: 'ft',
    category: Category.PIPES,
    grade: SteelGrade.SS316,
    image: 'https://picsum.photos/200/200?random=10',
    deliveryTimeMins: 18,
    weightPerUnit: 1.1
  }
];

export const CATEGORIES = Object.values(Category);