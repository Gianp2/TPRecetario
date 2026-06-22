/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Recipe } from '../types';
import { Clock, Star, Brain } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

export default function RecipeCard({ recipe, onClick, onToggleFavorite }: RecipeCardProps) {
  // Select color cards based on category to stimulate recognition and adhere to Bold Typography Neo-brutalist theme
  const getColors = (cat: string) => {
    switch (cat) {
      case 'desayuno_merienda':
        return {
          bg: 'bg-[#FFF9E6] border-[#2D3436] text-[#2D3436]',
          badge: 'bg-[#FFD93D] text-[#2D3436] border-[#2D3436]',
          label: '☕ Merienda'
        };
      case 'postre':
        return {
          bg: 'bg-[#FFF0F5] border-[#2D3436] text-[#2D3436]',
          badge: 'bg-[#FF6B6B] text-white border-[#2D3436]',
          label: '🧁 Dulce'
        };
      case 'almuerzo_cena':
        return {
          bg: 'bg-[#E8F9FD] border-[#2D3436] text-[#2D3436]',
          badge: 'bg-[#4CC9F0] text-white border-[#2D3436]',
          label: '🍕 Almuerzo/Cena'
        };
      case 'saludable':
        return {
          bg: 'bg-[#F1FFED] border-[#2D3436] text-[#2D3436]',
          badge: 'bg-[#A8E6CF] text-[#2D3436] border-[#2D3436]',
          label: '🍏 Saludable'
        };
      default:
        return {
          bg: 'bg-white border-[#2D3436] text-[#2D3436]',
          badge: 'bg-[#2D3436] text-white border-[#2D3436]',
          label: 'Cocina'
        };
    }
  };

  const scheme = getColors(recipe.category);

  return (
    <div
      onClick={onClick}
      id={`recipe-card-${recipe.id}`}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border-4 ${scheme.bg} p-6 transition-all duration-200 shadow-[4px_4px_0px_#2D3436] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_#2D3436] flex flex-col justify-between h-full touch-manipulation`}
    >
      {/* Favorite absolute button */}
      <button
        onClick={onToggleFavorite}
        id={`btn-fav-${recipe.id}`}
        type="button"
        title="Guardar en favoritos"
        className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-white border-2 border-[#2D3436] hover:scale-110 active:scale-90 transition-all shadow-[2px_2px_0px_#2D3436] hover:shadow-none text-slate-400 hover:text-amber-500 hover:border-amber-500 cursor-pointer"
      >
        <Star
          className={`w-6 h-6 transition-all ${
            recipe.isFavorite ? 'fill-yellow-400 text-yellow-600 scale-115' : 'text-slate-400'
          }`}
        />
      </button>

      {/* Main visual info */}
      <div>
        <div className="flex gap-3 items-center mb-4">
          <span className="text-4xl filter drop-shadow-[2px_2px_0px_rgba(45,52,54,0.15)] select-none group-hover:scale-115 transition-transform">{recipe.emoji}</span>
          <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-lg border-2 ${scheme.badge} shadow-[2px_2px_0px_#2D3436]`}>
            {scheme.label}
          </span>
        </div>

        <h3 className="text-2xl font-black font-display tracking-tight leading-none text-[#2D3436] uppercase group-hover:text-black mb-2">
          {recipe.title}
        </h3>

        <p className="text-sm font-bold text-slate-700 leading-relaxed mb-4">
          {recipe.description}
        </p>
      </div>

      {/* Attributes Footer info */}
      <div className="pt-4 border-t-2 border-dashed border-[#2D3436]/30 mt-auto flex flex-wrap gap-y-2 items-center justify-between text-slate-700 font-bold">
        <div className="flex items-center gap-1.5 text-sm">
          <Clock className="w-4 h-4 text-slate-800" />
          <span>{recipe.prepTime}</span>
        </div>

        <div className="flex items-center gap-1.5 bg-white border-2 border-[#2D3436] px-3 py-1 rounded-xl text-xs shadow-[2px_2px_0px_#2D3436]">
          <span className="text-lg leading-none select-none">{recipe.difficultyIcon}</span>
          <span className="capitalize font-black text-[#2D3436]">{recipe.difficulty}</span>
        </div>
      </div>

      {/* Teacher notice indicator */}
      {recipe.teacherNotes && (
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#FFD93D] border-t border-[#2D3436]" title="Contiene notas del docente" />
      )}
    </div>
  );
}
