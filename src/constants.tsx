
import React from 'react';
// Import PortionOption from types.ts
import { PortionOption } from './types';

export const ICONS = {
  Dashboard: () => (
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-blue-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    </div>
  ),
  ModuleA: () => ( // Profile / Anthropometry
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-purple-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    </div>
  ),
  ModuleD: () => ( // Diet Log / Utensils
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-orange-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    </div>
  ),
  Recall: () => ( // 24h Recall / Time
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  ),
  History: () => ( // 90-Day History / Calendar
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-emerald-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
  ),
  Settings: () => ( // Plan / Credit Card / Star
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-amber-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    </div>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  ModuleFrequency: () => ( // Frequency / Chart
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    </div>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  )
};

export const KENYAN_PORTIONS: PortionOption[] = [
  { id: 'p1', name: 'Cup (Standard)', gramEquivalent: 250, description: 'One standard tea cup' },
  { id: 'p2', name: 'Tablespoon', gramEquivalent: 15, description: 'Standard serving spoon' },
  { id: 'p3', name: 'Small Ugali Piece', gramEquivalent: 150, description: 'Hand-sized wedge' },
  { id: 'p4', name: 'Medium Ugali Piece', gramEquivalent: 300, description: 'Average adult serving' },
  { id: 'p5', name: 'Large Ugali Piece', gramEquivalent: 500, description: 'Heavy meal serving' },
  { id: 'p6', name: 'Chapati (Medium)', gramEquivalent: 80, description: 'Standard pan-sized' },
  { id: 'p7', name: 'Ladle (Sukuma)', gramEquivalent: 100, description: 'One full scoop of cooked greens' },
  { id: 'p8', name: 'Piece of Chicken', gramEquivalent: 120, description: 'Thigh or drumstick' },
  { id: 'p9', name: 'Slice of Bread', gramEquivalent: 30, description: 'Standard commercial slice' }
];

export const COMMON_CONDITIONS = [
  'None / Not Applicable',
  'Diabetes Type 1',
  'Diabetes Type 2',
  'Hypertension (High Blood Pressure)',
  'High Cholesterol',
  'Heart Disease',
  'Kidney Disease',
  'Liver Disease',
  'Gout',
  'Lactose Intolerance',
  'Gluten Sensitivity / Celiac',
  'Gastritis / Acid Reflux',
  'Anaemia',
  'Pregnancy',
  'Breastfeeding'
];

export const MEAL_TYPES = [
  { value: 'breakfast', label: 'Morning Breakfast' },
  { value: 'mid_morning', label: 'Mid-Morning Snack' },
  { value: 'lunch', label: 'Mid-Day Lunch' },
  { value: 'afternoon_snack', label: 'Afternoon / Casual Snack' },
  { value: 'dinner', label: 'Evening Dinner' },
  { value: 'bedtime_snack', label: 'Bedtime Snack' }
];
