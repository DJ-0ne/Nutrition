
export enum SubscriptionTier {
  FREE = 'FREE',
  PRO_LITE = 'PRO_LITE',
  PREMIUM = 'PREMIUM'
}

export interface UserProfile {
  id: string;
  name: string;
  tier: SubscriptionTier;
}

export interface AnthropometricData {
  heightCm: number;
  weightKg: number;
  age: number;
  sex: 'male' | 'female';
  waistCm?: number;
  date: string;
  conditions: string[];
  conditionsOnly?: string;
}

export interface Nutrients {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber?: number;
  iron?: number;
  calcium?: number;
  sodium?: number;
}

export interface FoodItem {
  id: string;
  englishName: string;
  swahiliName: string;
  localNames?: string[];
  category: string;
  nutrientsPer100g: Nutrients;
  commonPortions: PortionOption[];
}

export interface PortionOption {
  id: string;
  name: string;
  gramEquivalent: number;
  description: string;
}

export interface FoodLog {
  id: string;
  foodId: string;
  foodName: string;
  portionId: string;
  portionName: string;
  grams: number;
  date: string;
  mealType: 'breakfast' | 'mid_morning' | 'lunch' | 'afternoon_snack' | 'dinner' | 'bedtime_snack';
  nutrients: Nutrients;
  finished?: boolean;
}

export interface BMIInterpretation {
  score: number;
  category: string;
  color: string;
}

export interface FFQItem {
  id: string;
  name: string;
  category: string;
}

export interface FFQSection {
  id: string;
  title: string;
  items: FFQItem[];
}

export type FrequencyOption =
  | 'never'
  | '1-3_per_month'
  | '1_per_week'
  | '2-4_per_week'
  | '1_per_day'
  | '2-3_per_day'
  | '4+_per_day';

export const FREQUENCY_OPTIONS: { value: FrequencyOption; label: string; code: number }[] = [
  { value: 'never', label: 'Never or <1/month', code: 1 },
  { value: '1-3_per_month', label: '1-3 per month', code: 2 },
  { value: '1_per_week', label: '1 per week', code: 3 },
  { value: '2-4_per_week', label: '2-4 per week', code: 4 },
  { value: '1_per_day', label: '1 per day', code: 5 },
  { value: '2-3_per_day', label: '2-3 per day', code: 6 },
  { value: '4+_per_day', label: '4+ per day', code: 7 },
];
