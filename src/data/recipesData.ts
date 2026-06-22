/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Recipe } from '../types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'licuado-banana',
    title: 'Licuado de Banana Divertido',
    description: 'Un licuado fresco, dulce y lleno de energía que puedes hacer súper fácil con tus manos.',
    category: 'desayuno_merienda',
    prepTime: '10 min',
    difficulty: 'fácil',
    difficultyIcon: '🧸',
    emoji: '🥤',
    ingredients: [
      { id: 'b1', name: 'Banana madura', quantity: '1 unidad', emoji: '🍌' },
      { id: 'b2', name: 'Leche fresca', quantity: '1 vaso grande', emoji: '🥛' },
      { id: 'b3', name: 'Azúcar o Miel', quantity: '1 cucharada chica', emoji: '🍯' },
      { id: 'b4', name: 'Hielo (opcional)', quantity: '2 cubitos pequeños', emoji: '🧊' }
    ],
    steps: [
      {
        id: 's-b1',
        stepNumber: 1,
        instruction: 'Pela la banana despacito con tus manos y sácale las tiritas.',
        emoji: '🍌'
      },
      {
        id: 's-b2',
        stepNumber: 2,
        instruction: 'Corta la banana en rueditas pequeñas usando tus dedos o un cuchillo de plástico.',
        emoji: '🔪'
      },
      {
        id: 's-b3',
        stepNumber: 3,
        instruction: 'Pon todos los trozos de banana adentro de la jarra de la licuadora con cuidado.',
        emoji: '🥣'
      },
      {
        id: 's-b4',
        stepNumber: 4,
        instruction: 'Vuelca el vaso de leche adentro de la licuadora sin salpicar.',
        emoji: '🥛'
      },
      {
        id: 's-b5',
        stepNumber: 5,
        instruction: 'Agrega una cucharada pequeña de azúcar o de miel dulce.',
        emoji: '🍯'
      },
      {
        id: 's-b6',
        stepNumber: 6,
        instruction: 'Pídele ayuda a un adulto para poner la tapa, enchufar la licuadora y apretar el botón de licuar.',
        emoji: '🔴'
      },
      {
        id: 's-b7',
        stepNumber: 7,
        instruction: '¡Listo! Sirve en tu vaso favorito y tómalo con pajita o sorbete.',
        emoji: '🥤'
      }
    ],
    teacherNotes: 'Ideal para practicar la coordinación ojo-mano al pelar y cortar con utensilios seguros.'
  },
  {
    id: 'trufas-dulce-leche',
    title: 'Trufas Dulces de Galletitas',
    description: 'Como plastilina para comer. Mezcla, amasa y haz divertidas bolitas dulces con tus manos.',
    category: 'postre',
    prepTime: '15 min',
    difficulty: 'divertido',
    difficultyIcon: '🎨',
    emoji: '🧁',
    ingredients: [
      { id: 't1', name: 'Galletitas de vainilla simples', quantity: '1 paquete mediano', emoji: '🍪' },
      { id: 't2', name: 'Dulce de leche cremoso', quantity: '3 cucharadas grandes', emoji: '🍯' },
      { id: 't3', name: 'Coco rallado o chispas de colores', quantity: '3 cucharadas', emoji: '🥥' }
    ],
    steps: [
      {
        id: 's-t1',
        stepNumber: 1,
        instruction: 'Pon las galletitas adentro de una bolsa limpia y aplástalas fuerte con tus manos hasta que parezcan arena.',
        emoji: '👝'
      },
      {
        id: 's-t2',
        stepNumber: 2,
        instruction: 'Vuelca las galletitas molidas adentro de un bols o plato hondo grande.',
        emoji: 'Bowl'
      },
      {
        id: 's-t3',
        stepNumber: 3,
        instruction: 'Agrega el dulce de leche con cuidado. ¡Está bien si te manchas los dedos!',
        emoji: '🥄'
      },
      {
        id: 's-t4',
        stepNumber: 4,
        instruction: 'Mezcla todo con una cuchara o con tus manos limpias hasta que se arme una masa suave.',
        emoji: '🪵'
      },
      {
        id: 's-t5',
        stepNumber: 5,
        instruction: 'Toma pedacitos de masa y gíralos entre tus manos para hacer bolitas bien redondas.',
        emoji: '👐'
      },
      {
        id: 's-t6',
        stepNumber: 6,
        instruction: 'Pasa las bolitas por un plato hondo lleno de coco rallado o chispitas de colores para vestirlas.',
        emoji: '🌈'
      },
      {
        id: 's-t7',
        stepNumber: 7,
        instruction: 'Ponlas en un platito y déjalas descansar en la heladera un ratito para que estén más ricas.',
        emoji: '❄️'
      }
    ],
    teacherNotes: 'Esta receta fomenta el desarrollo de la motricidad fina y la estimulación táctil. ¡Muy divertida!'
  },
  {
    id: 'sandwich-divertido',
    title: 'Sándwich con Carita Feliz',
    description: 'Arma tu propio almuerzo o merienda saludable. ¡Puedes crear caras y personajes divertidos!',
    category: 'saludable',
    prepTime: '8 min',
    difficulty: 'fácil',
    difficultyIcon: '🧸',
    emoji: '🥪',
    ingredients: [
      { id: 'sw1', name: 'Pan de molde (lactal)', quantity: '2 rebanadas', emoji: '🍞' },
      { id: 'sw2', name: 'Queso en fetas', quantity: '1 feta', emoji: '🧀' },
      { id: 'sw3', name: 'Jamón cocido en fetas', quantity: '1 feta', emoji: '🥩' },
      { id: 'sw4', name: 'Rodajas de tomate fresco', quantity: '2 unidades', emoji: '🍅' },
      { id: 'sw5', name: 'Aceitunas cortadas o choclo', quantity: 'Un poquito', emoji: '🫒' }
    ],
    steps: [
      {
        id: 's-sw1',
        stepNumber: 1,
        instruction: 'Coloca las dos rebanadas de pan una al lado de la otra sobre un plato limpio.',
        emoji: '🍽️'
      },
      {
        id: 's-sw2',
        stepNumber: 2,
        instruction: 'Coloca la feta de queso sobre uno de los panes cuidando que quede centrada.',
        emoji: '🧀'
      },
      {
        id: 's-sw3',
        stepNumber: 3,
        instruction: 'Pon la feta de jamón doblada encima de la feta de queso.',
        emoji: '🥩'
      },
      {
        id: 's-sw4',
        stepNumber: 4,
        instruction: 'Usa las rodajas de tomate como ojos y las aceitunas como nariz para armar una carita simpática sobre el sándwich.',
        emoji: '🍅'
      },
      {
        id: 's-sw5',
        stepNumber: 5,
        instruction: 'Tapa tu creación con la otra rebanada de pan (¡puedes dejar la carita visible si más te gusta!).',
        emoji: '🍞'
      },
      {
        id: 's-sw6',
        stepNumber: 6,
        instruction: '¡Listo! Come despacio y acompaña tu sándwich con un vasito de agua fresca.',
        emoji: '🥪'
      }
    ],
    teacherNotes: 'Fomenta la creatividad en combinación de alimentos y estimula el reconocimiento espacial/formas.'
  },
  {
    id: 'ensalada-frutas',
    title: 'Ensalada de Súper Frutas',
    description: 'Llena de colores tu pancita. Lava, trocea y mezcla frutas sabrosas llenas de vitaminas.',
    category: 'saludable',
    prepTime: '20 min',
    difficulty: 'medio',
    difficultyIcon: '⭐',
    emoji: '🥣',
    ingredients: [
      { id: 'ef1', name: 'Banana madura', quantity: '1 unidad', emoji: '🍌' },
      { id: 'ef2', name: 'Manzana dulce', quantity: '1 de tu color favorito', emoji: '🍎' },
      { id: 'ef3', name: 'Naranja jugosa', quantity: '1 unidad grande', emoji: '🍊' },
      { id: 'ef4', name: 'Frutillas frescas', quantity: '4 unidades chicas', emoji: '🍓' },
      { id: 'ef5', name: 'Exprimido de naranja', quantity: '1 vasito', emoji: '🥤' }
    ],
    steps: [
      {
        id: 's-ef1',
        stepNumber: 1,
        instruction: 'Lava muy bien todas las frutas bajo el agua fría de la canilla.',
        emoji: '💧'
      },
      {
        id: 's-ef2',
        stepNumber: 2,
        instruction: 'Usa tus manos para pelar la banana. Deja la cáscara en el tacho de basura.',
        emoji: '🍌'
      },
      {
        id: 's-ef3',
        stepNumber: 3,
        instruction: 'Pídele ayuda a un adulto para pelar la naranja e higienizar la manzana.',
        emoji: '🍊'
      },
      {
        id: 's-ef4',
        stepNumber: 4,
        instruction: 'Corta las frutas en cuadraditos pequeños con mucha paciencia usando un cuchillo de plástico.',
        emoji: '🔪'
      },
      {
        id: 's-ef5',
        stepNumber: 5,
        instruction: 'Coloca todos los trocitos coloridos adentro de un bols o ensaladera grande.',
        emoji: 'Bowl'
      },
      {
        id: 's-ef6',
        stepNumber: 6,
        instruction: 'Vuelca el jugo de naranja por encima de la ensalada para que esté muy húmeda y rica.',
        emoji: '🥤'
      },
      {
        id: 's-ef7',
        stepNumber: 7,
        instruction: 'Usa una cuchara grande para mezclar todo suavemente sin aplastar.',
        emoji: '🥄'
      },
      {
        id: 's-ef8',
        stepNumber: 8,
        instruction: '¡Listo! Sirve una porción fresquita en un plato de postre y ¡a disfrutar!',
        emoji: '🍨'
      }
    ],
    teacherNotes: 'Receta para grupos. Se pueden asignar diferentes tareas a cada alumno: lavar, pelar o mezclar.'
  },
  {
    id: 'pizzetas-pan',
    title: 'Pizzetas Rápidas al Horno',
    description: 'Arma tus propias minipizzas crocantes. Pide ayuda para encender el fuego y comer caliente.',
    category: 'almuerzo_cena',
    prepTime: '15 min',
    difficulty: 'medio',
    difficultyIcon: '⭐',
    emoji: '🍕',
    ingredients: [
      { id: 'p1', name: 'Pan lactal o de campo', quantity: '4 tajadas', emoji: '🍞' },
      { id: 'p2', name: 'Salsa de tomate suave', quantity: '4 cucharadas', emoji: '🥫' },
      { id: 'p3', name: 'Queso muzzarella o cremoso', quantity: '4 fetas gruesas', emoji: '🧀' },
      { id: 'p4', name: 'Aceitunas sin carozo', quantity: '4 unidades', emoji: '🫒' },
      { id: 'p5', name: 'Orégano aromático', quantity: 'Un pellizquito', emoji: '🌿' }
    ],
    steps: [
      {
        id: 's-p1',
        stepNumber: 1,
        instruction: 'Acomoda las tajadas de pan ordenadamente en una bandeja limpia para horno.',
        emoji: '🥖'
      },
      {
        id: 's-p2',
        stepNumber: 2,
        instruction: 'Agrega una cucharada de salsa de tomate arriba de cada pan y espárcela con cuidado.',
        emoji: '🥫'
      },
      {
        id: 's-p3',
        stepNumber: 3,
        instruction: 'Coloca una feta generosa de queso sobre cada pancito cubriendo el tomate.',
        emoji: '🧀'
      },
      {
        id: 's-p4',
        stepNumber: 4,
        instruction: 'Pon una aceituna sin centro en el medio del queso como si fuera un sol.',
        emoji: '🫒'
      },
      {
        id: 's-p5',
        stepNumber: 5,
        instruction: 'Espolvorea un poquito de orégano frotándolo entre tus dedos.',
        emoji: '🌿'
      },
      {
        id: 's-p6',
        stepNumber: 6,
        instruction: 'PÍDELE A UN ADULTO que ponga la bandeja en el horno caliente durante unos minutos hasta derretir el queso.',
        emoji: '🔥'
      },
      {
        id: 's-p7',
        stepNumber: 7,
        instruction: 'Con ayuda del adulto sacas tus pizzetas, dejas enfriar un poquito y ¡las comes calientitas!',
        emoji: '🍕'
      }
    ],
    teacherNotes: 'Trabajo coordinado. Ideal para asimilar instrucciones espaciales ("arriba", "en el centro", "por encima"). Contiene llamadas explícitas a pedir ayuda ante fuentes de calor.'
  }
];

const LOCAL_STORAGE_KEY = 'recetario_visual_recetas_v1';
const FAVORITES_STORAGE_KEY = 'recetario_visual_favoritos_v1';
const USER_NOTES_STORAGE_KEY = 'recetario_custom_notes_v1';

export function getRecipes(): Recipe[] {
  try {
    const rawCustom = localStorage.getItem(LOCAL_STORAGE_KEY);
    const customRecipes: Recipe[] = rawCustom ? JSON.parse(rawCustom) : [];
    
    // Merge initial and custom recipes
    const combined = [...INITIAL_RECIPES, ...customRecipes];
    
    // Load favorites from local storage
    const rawFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const favorites: string[] = rawFavorites ? JSON.parse(rawFavorites) : [];
    
    // Load personalized notes
    const rawNotes = localStorage.getItem(USER_NOTES_STORAGE_KEY);
    const userNotes: Record<string, string> = rawNotes ? JSON.parse(rawNotes) : {};
    
    return combined.map(recipe => ({
      ...recipe,
      isFavorite: favorites.includes(recipe.id),
      // Apply saved custom commentary/remark override if exists
      teacherNotes: userNotes[recipe.id] !== undefined ? userNotes[recipe.id] : recipe.teacherNotes
    }));
  } catch (error) {
    console.error('Error loading recipes from localStorage', error);
    return INITIAL_RECIPES;
  }
}

export function saveCustomRecipe(newRecipe: Recipe): void {
  try {
    const rawCustom = localStorage.getItem(LOCAL_STORAGE_KEY);
    const customRecipes: Recipe[] = rawCustom ? JSON.parse(rawCustom) : [];
    customRecipes.push(newRecipe);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customRecipes));
  } catch (error) {
    console.error('Error saving custom recipe', error);
  }
}

export function deleteCustomRecipe(id: string): void {
  try {
    const rawCustom = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!rawCustom) return;
    const customRecipes: Recipe[] = JSON.parse(rawCustom);
    const filtered = customRecipes.filter(r => r.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting custom recipe', error);
  }
}

export function toggleFavoriteInStorage(id: string): boolean {
  try {
    const rawFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    let favorites: string[] = rawFavorites ? JSON.parse(rawFavorites) : [];
    let isFav = false;
    
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
      isFav = false;
    } else {
      favorites.push(id);
      isFav = true;
    }
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    return isFav;
  } catch (error) {
    console.error('Error toggling favorite', error);
    return false;
  }
}

export function savePersonalizedNote(recipeId: string, noteText: string): void {
  try {
    const rawNotes = localStorage.getItem(USER_NOTES_STORAGE_KEY);
    const userNotes: Record<string, string> = rawNotes ? JSON.parse(rawNotes) : {};
    userNotes[recipeId] = noteText;
    localStorage.setItem(USER_NOTES_STORAGE_KEY, JSON.stringify(userNotes));
  } catch (error) {
    console.error('Error saving personalized comment', error);
  }
}
