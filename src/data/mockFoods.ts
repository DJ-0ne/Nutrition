
import { FoodItem } from '../types';
import { KENYAN_PORTIONS } from '../constants';

export const MOCK_FOODS: FoodItem[] = [
  {
    id: 'f1',
    englishName: 'Maize Meal (Ugali)',
    swahiliName: 'Ugali',
    localNames: ['Sima', 'Posho'],
    category: 'Starchy Staples',
    nutrientsPer100g: {
      calories: 125,
      protein: 2.7,
      fat: 0.6,
      carbs: 26.5,
      fiber: 1.5,
      iron: 0.5,
      calcium: 5,
      sodium: 1
    },
    commonPortions: [KENYAN_PORTIONS[2], KENYAN_PORTIONS[3], KENYAN_PORTIONS[4]]
  },
  {
    id: 'f2',
    englishName: 'Sukuma Wiki (Kale/Collards)',
    swahiliName: 'Sukuma Wiki',
    category: 'Vegetables',
    nutrientsPer100g: {
      calories: 35,
      protein: 2.5,
      fat: 0.4,
      carbs: 6.2,
      fiber: 2.8,
      iron: 1.5,
      calcium: 150,
      sodium: 30
    },
    commonPortions: [KENYAN_PORTIONS[6]]
  },
  {
    id: 'f3',
    englishName: 'Chapati (Wheat)',
    swahiliName: 'Chapati',
    category: 'Starchy Staples',
    nutrientsPer100g: {
      calories: 290,
      protein: 8.0,
      fat: 9.5,
      carbs: 45.0,
      fiber: 3.5,
      iron: 2.0,
      calcium: 25,
      sodium: 150
    },
    commonPortions: [KENYAN_PORTIONS[5]]
  },
  {
    id: 'f4',
    englishName: 'Githeri (Maize and Beans)',
    swahiliName: 'Githeri',
    category: 'Legumes & Grains',
    nutrientsPer100g: {
      calories: 180,
      protein: 7.5,
      fat: 2.5,
      carbs: 32.0,
      fiber: 9.0,
      iron: 2.2,
      calcium: 40,
      sodium: 200
    },
    commonPortions: [KENYAN_PORTIONS[0]]
  },
  {
    id: 'f5',
    englishName: 'Beef Stew',
    swahiliName: 'Mchuzi wa Ngombe',
    category: 'Meats',
    nutrientsPer100g: {
      calories: 210,
      protein: 18.5,
      fat: 14.0,
      carbs: 2.5,
      fiber: 0.5,
      iron: 2.8,
      calcium: 15,
      sodium: 250
    },
    commonPortions: [KENYAN_PORTIONS[0], KENYAN_PORTIONS[7]]
  },
  {
    id: 'f6',
    englishName: 'Mandazi',
    swahiliName: 'Mandazi',
    category: 'Snacks',
    nutrientsPer100g: {
      calories: 320,
      protein: 6.0,
      fat: 12.0,
      carbs: 48.0,
      fiber: 1.5,
      iron: 1.2,
      calcium: 20,
      sodium: 180
    },
    commonPortions: [KENYAN_PORTIONS[5]]
  },
  {
    id: 'f7',
    englishName: 'Milk (Cow)',
    swahiliName: 'Maziwa',
    category: 'Dairy',
    nutrientsPer100g: {
      calories: 62,
      protein: 3.3,
      fat: 3.5,
      carbs: 4.8,
      fiber: 0,
      iron: 0.1,
      calcium: 120,
      sodium: 45
    },
    commonPortions: [KENYAN_PORTIONS[0]]
  }
];
