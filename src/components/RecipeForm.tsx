/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Recipe, Ingredient, RecipeStep, RecipeCategory } from '../types';
import { Plus, Trash, ArrowLeft, Save, Sparkles, Check } from 'lucide-react';

interface RecipeFormProps {
  onSave: (recipe: Recipe) => void;
  onCancel: () => void;
}

const COMMON_ING_EMOJIS = ['🍌', '🍎', '🍊', '🍓', '🍋', '🍇', '🍉', '🥑', '🍅', '🥕', '🧀', '🥩', '🥚', '🥛', '🍞', '🧈', '🍪', '🍯', '🍫', '🧂', '🥢', '🥄', '🥣', '🥫', '🥥', '💧', '🌿', '🫒', '🌽', '🍕', '🥞'];
const COMMON_STEP_EMOJIS = ['💧', '🔪', '🥣', '🍳', '🥄', '🥛', '🍌', '🥖', '🔥', '❄️', '🥯', '🧺', '🔴', '🌈', '🎨', '🧸', '🍽️', '🧼', '⏳', '👋', '👐', '👝', '🧁', '🍕', '🍞'];

export default function RecipeForm({ onSave, onCancel }: RecipeFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Exclude<RecipeCategory, 'todos'>>('desayuno_merienda');
  const [prepTime, setPrepTime] = useState('10 min');
  const [difficulty, setDifficulty] = useState<'fácil' | 'medio' | 'divertido'>('fácil');
  const [recipeEmoji, setRecipeEmoji] = useState('🧁');
  const [teacherNotes, setTeacherNotes] = useState('');

  // Ingredients and Steps state
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: '1', name: '', quantity: '', emoji: '🍎' }
  ]);
  const [steps, setSteps] = useState<RecipeStep[]>([
    { id: '1', stepNumber: 1, instruction: '', emoji: '🥣' }
  ]);

  const [savingDone, setSavingDone] = useState(false);

  // Ingredient Handlers
  const handleAddIngredient = () => {
    const newId = (ingredients.length + 1).toString() + Math.random().toString(36).substring(2, 5);
    setIngredients([...ingredients, { id: newId, name: '', quantity: '', emoji: '🍎' }]);
  };

  const handleRemoveIngredient = (index: number) => {
    if (ingredients.length === 1) return;
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleIngredientChange = (index: number, field: keyof Ingredient, value: string) => {
    const updated = [...ingredients];
    updated[index] = { ...updated[index], [field]: value };
    setIngredients(updated);
  };

  // Step Handlers
  const handleAddStep = () => {
    const newId = (steps.length + 1).toString() + Math.random().toString(36).substring(2, 5);
    setSteps([...steps, { id: newId, stepNumber: steps.length + 1, instruction: '', emoji: '🥣' }]);
  };

  const handleRemoveStep = (index: number) => {
    if (steps.length === 1) return;
    const filtered = steps.filter((_, i) => i !== index);
    // Recalculate step numbers
    const reassigned = filtered.map((step, idx) => ({
      ...step,
      stepNumber: idx + 1
    }));
    setSteps(reassigned);
  };

  const handleStepChange = (index: number, value: string) => {
    const updated = [...steps];
    updated[index] = { ...updated[index], instruction: value };
    setSteps(updated);
  };

  const handleStepEmojiChange = (index: number, emoji: string) => {
    const updated = [...steps];
    updated[index] = { ...updated[index], emoji: emoji };
    setSteps(updated);
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!title.trim()) {
      alert('Por favor, introduce un nombre para la receta.');
      return;
    }

    const filteredIngredients = ingredients.filter(ing => ing.name.trim() !== '');
    if (filteredIngredients.length === 0) {
      alert('Por favor, agrega al menos un ingrediente.');
      return;
    }

    const filteredSteps = steps.filter(st => st.instruction.trim() !== '');
    if (filteredSteps.length === 0) {
      alert('Por favor, agrega al menos un paso.');
      return;
    }

    const newRecipe: Recipe = {
      id: 'custom-' + Date.now(),
      title: title.trim(),
      description: description.trim() || 'Receta personalizada creada con amor para la escuela.',
      category,
      prepTime: prepTime.trim() || '15 min',
      difficulty,
      difficultyIcon: difficulty === 'fácil' ? '🧸' : difficulty === 'medio' ? '⭐' : '🎨',
      emoji: recipeEmoji,
      ingredients: filteredIngredients,
      steps: filteredSteps.map((s, idx) => ({ ...s, stepNumber: idx + 1 })),
      teacherNotes: teacherNotes.trim(),
      isCustom: true,
      isFavorite: false
    };

    setSavingDone(true);
    setTimeout(() => {
      onSave(newRecipe);
    }, 800);
  };

  return (
    <div id="recipe-form-container" className="max-w-2xl mx-auto bg-[#F9F7F2] rounded-2xl p-6 border-4 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] mb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          onClick={onCancel}
          id="btn-back-form"
          type="button"
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-[#2D3436] text-[#2D3436] font-black uppercase tracking-tight shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] transition-all touch-manipulation cursor-pointer text-sm"
        >
          <ArrowLeft className="w-5 h-5 text-[#2D3436] stroke-[3]" />
          Volver atrás
        </button>
        <span className="text-xl font-black text-[#2D3436] font-display flex items-center gap-2 bg-[#FFD93D] px-4 py-2 border-2 border-[#2D3436] rounded-xl shadow-[3px_3px_0px_#2D3436] uppercase tracking-tight text-xs sm:text-sm">
          <Sparkles className="w-5 h-5 text-[#2D3436] fill-[#2D3436]" />
          Nueva Receta Visual
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-[#FFF9E6] rounded-2xl p-5 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] space-y-5">
          <h3 className="text-lg font-black text-[#2D3436] border-b-4 border-[#2D3436] pb-2 uppercase tracking-tight">✏️ Datos Básicos</h3>
          
          <div>
            <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Nombre de la Receta (Fácil de entender)</label>
            <input
              type="text"
              required
              placeholder="Ej. Sándwich de Carita Feliz 🥪"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-bold text-[#2D3436] bg-white"
            />
          </div>

          <div>
            <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Descripción corta</label>
            <textarea
              placeholder="Una explicación cortita e ilusionante para los alumnos..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-bold text-[#2D3436] bg-white h-20 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Categoría de comida</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-bold text-[#2D3436] bg-white"
              >
                <option value="desayuno_merienda">☕ Desayuno o Merienda</option>
                <option value="saludable">🍏 Comida Saludable</option>
                <option value="postre">🧁 Postres y Dulces</option>
                <option value="almuerzo_cena">🍕 Almuerzo o Cena</option>
              </select>
            </div>

            <div>
              <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Dificultad (Visual)</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-bold text-[#2D3436] bg-white"
              >
                <option value="fácil">🧸 Súper Fácil (no usa calor o cuchillos)</option>
                <option value="medio">⭐ Nivel Medio (cortes suaves o batido)</option>
                <option value="divertido">🎨 Muy Divertido (amasar o decorar)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Tiempo de preparación</label>
              <input
                type="text"
                placeholder="Ej: 15 min"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-bold text-[#2D3436] bg-white"
              />
            </div>

            <div>
              <label className="block text-md font-black text-[#2D3436] uppercase tracking-tight mb-1.5">Dibujo principal (Emoji)</label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  maxLength={4}
                  value={recipeEmoji}
                  onChange={(e) => setRecipeEmoji(e.target.value)}
                  className="w-20 px-3 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] font-black text-[#2D3436] bg-white text-center text-2xl shrink-0"
                />
                <div className="flex flex-wrap gap-1 max-h-16 overflow-y-auto border-2 border-[#2D3436] p-1.5 rounded-xl bg-white w-full">
                  {['🥪', '🥤', '🧁', '🍎', '🍌', '🍕', '🥗', '🍓', '🍪', '🥨', '🥛'].map(e => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => setRecipeEmoji(e)}
                      className={`text-xl hover:scale-125 transition p-1 rounded-md cursor-pointer ${recipeEmoji === e ? 'bg-[#FFD93D] border border-[#2D3436]' : ''}`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients Editor */}
        <div className="bg-white rounded-2xl p-5 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] space-y-4">
          <div className="flex justify-between items-center border-b-4 border-[#2D3436] pb-3 gap-2">
            <h3 className="text-lg font-black text-[#2D3436] uppercase tracking-tight">🍏 Ingredientes</h3>
            <button
              type="button"
              onClick={handleAddIngredient}
              className="flex items-center gap-1.5 text-xs font-black bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer uppercase tracking-tight"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Agregar Comida
            </button>
          </div>

          <p className="text-sm font-bold text-slate-500">Completa el nombre, cantidad e ícono para cada ingrediente que el estudiante deba buscar.</p>

          <div className="space-y-3">
            {ingredients.map((ing, index) => (
              <div key={ing.id} className="flex flex-wrap sm:flex-nowrap gap-2 items-center bg-[#F9F7F2] p-3 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_rgba(0,0,0,0.05)]">
                {/* Emoji Selector */}
                <select
                  value={ing.emoji}
                  onChange={(e) => handleIngredientChange(index, 'emoji', e.target.value)}
                  className="border-2 border-[#2D3436] px-2 py-2 rounded-lg text-lg bg-white w-16 text-center cursor-pointer font-bold focus:ring-2 focus:ring-[#FFD93D] focus:outline-none"
                >
                  {COMMON_ING_EMOJIS.map(em => (
                    <option key={em} value={em}>{em}</option>
                  ))}
                </select>

                <input
                  type="text"
                  required
                  placeholder="¿Qué ingrediente es? (Ej. Leche)"
                  value={ing.name}
                  onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                  className="flex-1 min-w-40 px-3 py-2 border-2 border-[#2D3436] rounded-lg text-sm bg-white font-bold text-[#2D3436] focus:ring-2 focus:ring-[#FFD93D] focus:outline-none"
                />

                <input
                  type="text"
                  required
                  placeholder="Cantidad (Ej. 1 vaso)"
                  value={ing.quantity}
                  onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                  className="w-full sm:w-32 px-3 py-2 border-2 border-[#2D3436] rounded-lg text-sm bg-white font-bold text-[#2D3436] focus:ring-2 focus:ring-[#FFD93D] focus:outline-none"
                />

                <button
                  type="button"
                  disabled={ingredients.length === 1}
                  onClick={() => handleRemoveIngredient(index)}
                  className="bg-red-100 hover:bg-red-200 text-[#2D3436] border-2 border-[#2D3436] disabled:opacity-30 p-2 rounded-lg transition shrink-0 cursor-pointer shadow-[1px_1px_0px_#2D3436]"
                >
                  <Trash className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Steps Editor */}
        <div className="bg-white rounded-2xl p-5 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] space-y-4">
          <div className="flex justify-between items-center border-b-4 border-[#2D3436] pb-3 gap-2">
            <h3 className="text-lg font-black text-[#2D3436] uppercase tracking-tight">🧭 Pasos de Preparación</h3>
            <button
              type="button"
              onClick={handleAddStep}
              className="flex items-center gap-1.5 text-xs font-black bg-[#4CC9F0] text-white border-2 border-[#2D3436] px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer uppercase tracking-tight"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Agregar Paso
            </button>
          </div>

          <p className="text-sm font-bold text-slate-500">Usa frases cortas, directas y claras. Elige un dibujo o emoji representativo.</p>

          <div className="space-y-4">
            {steps.map((st, index) => (
              <div key={st.id} className="relative bg-[#FFF9E6] p-4 rounded-xl border-2 border-[#2D3436] flex flex-col gap-3 shadow-[2px_2px_0px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center justify-center font-black text-xs text-white bg-[#2D3436] w-7 h-7 rounded-sm shadow-[1.5px_1.5px_0px_rgba(0,0,0,0.15)]">
                    {index + 1}
                  </span>
                  
                  <button
                    type="button"
                    disabled={steps.length === 1}
                    onClick={() => handleRemoveStep(index)}
                    className="text-red-600 bg-red-50 hover:bg-red-100 border border-[#2D3436] text-xs font-black uppercase flex items-center gap-1 px-2.5 py-1 rounded-lg disabled:opacity-30 cursor-pointer"
                  >
                    <Trash className="w-3.5 h-3.5" /> Quitar paso
                  </button>
                </div>

                <div className="flex gap-3 items-start flex-wrap sm:flex-nowrap">
                  {/* Step Action Emoji Selector */}
                  <div className="flex flex-col items-center shrink-0">
                    <span className="text-xs font-black text-[#2D3436] mb-1 uppercase tracking-tight">Dibujo</span>
                    <select
                      value={st.emoji}
                      onChange={(e) => handleStepEmojiChange(index, e.target.value)}
                      className="border-2 border-[#2D3436] p-2 rounded-xl text-xl bg-white w-16 text-center cursor-pointer font-bold focus:ring-2 focus:ring-[#FFD93D] focus:outline-none"
                    >
                      {COMMON_STEP_EMOJIS.map(em => (
                        <option key={em} value={em}>{em}</option>
                      ))}
                    </select>
                  </div>

                  {/* Instruction Input */}
                  <div className="flex-1 min-w-40 w-full">
                    <span className="text-xs font-black text-[#2D3436] mb-1 block uppercase tracking-tight">¿Qué debe hacer el alumno en este paso?</span>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Mezcla suavemente con un tenedor."
                      value={st.instruction}
                      onChange={(e) => handleStepChange(index, e.target.value)}
                      className="w-full px-4 py-2.5 border-2 border-[#2D3436] rounded-xl focus:ring-2 focus:ring-[#FFD93D] focus:outline-none text-sm font-bold text-[#2D3436] bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teacher Notes / Comments */}
        <div className="bg-white rounded-2xl p-5 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] space-y-2">
          <h3 className="text-md font-black text-[#2D3436] uppercase tracking-tight">💬 Consejo o Alerta de Seguridad Especial</h3>
          <p className="text-sm font-bold text-slate-500">Ej: "¡Cuidado al pelar el plátano!" o "Pide ayuda a un adulto para enchufar la licuadora".</p>
          <textarea
            placeholder="Escribe consejos especiales o alertas de seguridad para tus alumnos..."
            value={teacherNotes}
            onChange={(e) => setTeacherNotes(e.target.value)}
            className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:ring-2 focus:ring-[#FFD93D] focus:outline-none text-sm font-bold text-[#2D3436] bg-white h-24 resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-end pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3.5 rounded-xl border-2 border-[#2D3436] text-[#2D3436] bg-white font-black uppercase tracking-tight shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] active:translate-y-1 active:shadow-none transition-all cursor-pointer text-sm"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={savingDone}
            className={`px-8 py-3.5 rounded-xl text-white font-black uppercase tracking-tight border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] transition-all flex items-center gap-2 cursor-pointer text-sm ${
              savingDone 
                ? 'bg-emerald-400 text-[#2D3436] shadow-none translate-y-1' 
                : 'bg-[#FF8B13] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] active:translate-y-1 active:shadow-none'
            }`}
          >
            {savingDone ? (
              <>
                <Check className="w-5 h-5 stroke-[3]" /> ¡Guardado!
              </>
            ) : (
              <>
                <Save className="w-5 h-5 stroke-[2.5]" /> Guardar Receta
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
