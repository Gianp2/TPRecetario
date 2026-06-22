/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Ingredient {
  id: string;
  name: string;
  quantity: string;
  emoji: string;
}

export interface RecipeStep {
  id: string;
  stepNumber: number;
  instruction: string;
  emoji: string;
  estimatedTime?: string;
}

export type RecipeCategory = 'todos' | 'desayuno_merienda' | 'postre' | 'almuerzo_cena' | 'saludable';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: Exclude<RecipeCategory, 'todos'>;
  prepTime: string;
  difficulty: 'fácil' | 'medio' | 'divertido'; // custom child-friendly difficulties
  difficultyIcon: string;
  emoji: string;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  teacherNotes?: string; // custom instructions appended for students
  isCustom?: boolean; // if added by teacher/family
  isFavorite?: boolean;
}
