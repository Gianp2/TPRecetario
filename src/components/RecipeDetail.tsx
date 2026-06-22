/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Recipe, Ingredient, RecipeStep } from '../types';
import { speak, stopSpeaking } from '../utils/speech';
import { 
  ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, 
  Volume2, VolumeX, Printer, Check, ListChecks, HelpCircle,
  FileSpreadsheet, ClipboardEdit, AlertCircle, Sparkles, Trash
} from 'lucide-react';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
  onUpdateNote: (recipeId: string, updatedNote: string) => void;
  onDeleteRecipe?: (recipeId: string) => void;
}

export default function RecipeDetail({ recipe, onBack, onUpdateNote, onDeleteRecipe }: RecipeDetailProps) {
  const [viewMode, setViewMode] = useState<'pasos' | 'lista'>('pasos');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [speakingStepId, setSpeakingStepId] = useState<string | null>(null);
  
  // Checklist states for ingredients
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  // Teacher notes input edit state
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(recipe.teacherNotes || '');

  // Reset indices and spoken text on recipe changes
  useEffect(() => {
    setCurrentStepIndex(0);
    setCheckedIngredients({});
    setNoteText(recipe.teacherNotes || '');
    setIsEditingNote(false);
    stopSpeaking();
    setSpeakingStepId(null);
  }, [recipe]);

  const handleToggleIngredient = (id: string) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSpeakInstruction = (stepId: string, text: string) => {
    if (speakingStepId === stepId) {
      stopSpeaking();
      setSpeakingStepId(null);
    } else {
      setSpeakingStepId(stepId);
      speak(text, () => {
        setSpeakingStepId(null);
      });
    }
  };

  const handleSaveNote = () => {
    onUpdateNote(recipe.id, noteText);
    setIsEditingNote(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const currentStep = recipe.steps[currentStepIndex];
  const allIngredientsChecked = recipe.ingredients.every(ig => checkedIngredients[ig.id]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Interactive print-only view structure (hidden from layout normally, visible on print) */}
      <div className="hidden print-only p-8 text-black bg-white" id="special-print-layout">
        <div className="border-4 border-black rounded-3xl p-6 mb-6">
          <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-4">
            <div>
              <h1 className="text-4xl font-extrabold font-display leading-tight">{recipe.title}</h1>
              <p className="text-lg italic mt-1 text-slate-700">{recipe.description}</p>
            </div>
            <span className="text-6xl">{recipe.emoji}</span>
          </div>

          <div className="grid grid-cols-2 gap-x-6 text-sm mb-6 pb-4 border-b-2 border-dashed border-black">
            <div>
              <strong className="text-lg">⏳ Tiempo: </strong> 
              <span className="text-lg">{recipe.prepTime}</span>
            </div>
            <div>
              <strong className="text-lg">🧸 Dificultad: </strong> 
              <span className="text-lg capitalize">{recipe.difficulty}</span>
            </div>
          </div>

          {recipe.teacherNotes && (
            <div className="bg-yellow-50 border-4 border-yellow-400 p-4 rounded-2xl mb-8">
              <h3 className="text-xl font-bold flex items-center gap-2 text-yellow-900">
                ⚠️ NOTA ESPECIAL DE COMPRENSIÓN:
              </h3>
              <p className="text-md mt-1 font-medium text-amber-950 font-sans">{recipe.teacherNotes}</p>
            </div>
          )}

          {/* Print Ingredients Block */}
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold border-b-2 border-black pb-2 mb-4">🍏 INGREDIENTES PARA BUSCAR:</h2>
            <div className="grid grid-cols-2 gap-4">
              {recipe.ingredients.map(ing => (
                <div key={ing.id} className="flex items-center gap-3 border-2 border-black/20 p-3 rounded-xl bg-slate-50">
                  <span className="text-3xl font-display">{ing.emoji}</span>
                  <div>
                    <div className="font-bold text-md">{ing.name}</div>
                    <div className="text-xs text-slate-600 font-bold">Cantidad: {ing.quantity}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Print Steps Block */}
          <div>
            <h2 className="text-2xl font-extrabold border-b-2 border-black pb-2 mb-4">🧭 PASOS EN ORDEN (SECUENCIA):</h2>
            <div className="space-y-6">
              {recipe.steps.map((st, index) => (
                <div key={st.id} className="flex gap-4 items-start border-2 border-black p-4 rounded-xl page-break-inside-avoid">
                  <span className="print-step-number flex-shrink-0">{index + 1}</span>
                  <div className="flex gap-3 items-center">
                    <span className="text-4xl">{st.emoji}</span>
                    <p className="text-lg font-bold leading-relaxed">{st.instruction}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center text-xs text-slate-400 border-t pt-4">
            Recetario de Cocina Visual - Escuela Especial N°2031
          </div>
        </div>
      </div>

      {/* Primary interactive view */}
      <div className="no-print space-y-8 pb-10">
        
        {/* Navigation Headings bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F9F7F2] p-5 rounded-2xl border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436]">
          <button
            onClick={onBack}
            id="btn-back-to-list"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-[#2D3436] text-[#2D3436] font-black uppercase tracking-tight shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] active:translate-y-1 active:shadow-none transition-all touch-manipulation cursor-pointer text-sm"
          >
            <ArrowLeft className="w-5 h-5 text-[#2D3436] stroke-[3]" />
            Ver otras recetas
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              id="btn-print-recipe"
              title="Abrir vista para imprimir"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] font-black uppercase tracking-tight shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] active:translate-y-1 active:shadow-none transition-all touch-manipulation cursor-pointer text-sm"
            >
              <Printer className="w-5 h-5 text-[#2D3436] stroke-[3]" />
              Imprimir Receta 🖨️
            </button>

            {recipe.isCustom && onDeleteRecipe && (
              <button
                onClick={() => {
                  if (confirm('¿Seguro quieres borrar esta receta personalizada?')) {
                    onDeleteRecipe(recipe.id);
                  }
                }}
                id="btn-delete-custom-recipe"
                title="Eliminar receta"
                className="p-3 rounded-xl bg-red-100 text-[#2D3436] border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] active:translate-y-1 active:shadow-none transition-all"
              >
                <Trash className="w-5 h-5 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>

        {/* Hero Card containing basic recipe attributes */}
        <div className="bg-[#FFF9E6] rounded-2xl p-6 sm:p-8 border-4 border-[#2D3436] flex flex-col md:flex-row gap-6 items-center md:items-start shadow-[6px_6px_0px_#2D3436]">
          <div className="text-7xl sm:text-8xl select-none filter drop-shadow-[4px_4px_0px_rgba(45,52,54,0.15)] p-4 bg-white rounded-2xl border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] flex-shrink-0 leading-none">
            {recipe.emoji}
          </div>
          
          <div className="space-y-4 flex-1 text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              <span className="capitalize text-xs font-black px-3 py-1.5 bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] rounded-lg shadow-[2px_2px_0px_#2D3436]">
                {recipe.category.replace('_', ' ')}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-black px-3 py-1.5 bg-white border-2 border-[#2D3436] rounded-lg shadow-[2px_2px_0px_#2D3436] text-[#2D3436]">
                <span>{recipe.difficultyIcon}</span>
                <span className="capitalize">Dificultad {recipe.difficulty}</span>
              </span>
              <span className="text-xs font-black px-3 py-1.5 bg-[#4CC9F0] text-white border-2 border-[#2D3436] rounded-lg shadow-[2px_2px_0px_#2D3436]">
                ⏳ Listo en {recipe.prepTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-[#2D3436] uppercase leading-none">
              {recipe.title}
            </h1>
            
            <p className="text-md text-[#2D3436] font-bold max-w-2xl leading-relaxed">
              {recipe.description}
            </p>
          </div>
        </div>

        {/* Teacher and Parent Notes Module */}
        <div className="bg-[#FFE5B4] border-4 border-[#2D3436] rounded-2xl p-5 shadow-[4px_4px_0px_#2D3436]">
          <div className="flex justify-between items-center mb-3">
            <h4 id="teacher-notes-heading" className="text-lg font-black text-[#2D3436] uppercase tracking-tight flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#2D3436] stroke-[3] flex-shrink-0" />
              Notas de Profesores y Familiares:
            </h4>
            
            <button
              onClick={() => setIsEditingNote(!isEditingNote)}
              id="btn-edit-teacher-note"
              className="px-4 py-1.5 text-xs font-black bg-white text-[#2D3436] border-2 border-[#2D3436] hover:bg-amber-50 rounded-lg shadow-[2px_2px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              {isEditingNote ? 'CANCELAR' : '✏️ CAMBIAR NOTA'}
            </button>
          </div>

          {isEditingNote ? (
            <div className="space-y-3 mt-1.5">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Escribe consejos especiales o alertas de seguridad para tus alumnos..."
                className="w-full px-4 py-3 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF8B13] bg-white text-md font-bold text-[#2D3436]"
                rows={3}
              />
              <div className="flex justify-end">
                <button
                  onClick={handleSaveNote}
                  id="btn-save-teacher-note"
                  className="flex items-center gap-1 bg-[#FF8B13] text-white font-black px-5 py-2 rounded-xl text-xs border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" /> GUARDAR CAMBIO
                </button>
              </div>
            </div>
          ) : (
            <p className="text-md font-sans text-[#2D3436] leading-relaxed font-bold italic pl-7 bg-white/70 rounded-xl py-3 pr-4 border-2 border-dashed border-[#2D3436]">
              {recipe.teacherNotes ? recipe.teacherNotes : "No hay instrucciones adicionales todavía. ¡Toca el botón 'Cambiar Nota' para agregar consejos específicos para tu alumno!"}
            </p>
          )}
        </div>

        {/* STEP 1: Ingredients Checklist Module */}
        <div className="bg-white rounded-2xl p-6 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 border-b-4 border-[#2D3436] pb-4">
            <div>
              <h2 className="text-2xl font-black font-display text-[#2D3436] uppercase tracking-tight flex items-center gap-2">
                <ListChecks className="w-6 h-6 text-[#FF8B13] stroke-[3]" />
                Paso 1: Busquemos los Ingredientes 🧺
              </h2>
              <p className="text-sm font-bold text-slate-500">Toca cada dibujo para marcar los ingredientes que ya tienes en la mesa.</p>
            </div>
            
            {allIngredientsChecked && (
              <span className="self-center flex items-center gap-1.5 font-black text-xs bg-[#F1FFED] text-[#2D3436] border-2 border-[#2D3436] px-4 py-2 rounded-xl shadow-[4px_4px_0px_#2D3436] animate-bounce">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 stroke-[3]" />
                TENEMOS TODO! 🥳
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {recipe.ingredients.map(ing => {
              const isChecked = !!checkedIngredients[ing.id];
              return (
                <div
                  key={ing.id}
                  onClick={() => handleToggleIngredient(ing.id)}
                  className={`cursor-pointer overflow-hidden rounded-xl border-4 transition-all duration-200 p-4 flex items-center justify-between gap-3 relative select-none ${
                    isChecked 
                      ? 'bg-[#F1FFED] border-[#2D3436] text-[#2D3436] shadow-[2px_2px_0px_#2D3436] translate-y-0.5' 
                      : 'bg-[#F9F7F2] hover:bg-white border-[#2D3436] text-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#2D3436]'
                  }`}
                  id={`ingredient-card-${ing.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-4xl filter drop-shadow-[2px_2px_0px_rgba(45,52,54,0.1)] flex-shrink-0 select-none">
                      {ing.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className={`font-black text-md leading-tight uppercase ${isChecked ? 'line-through text-slate-500 font-bold' : ''}`}>
                        {ing.name}
                      </p>
                      <p className={`text-xs ${isChecked ? 'text-slate-500' : 'text-slate-600'} font-black mt-1`}>
                        {ing.quantity}
                      </p>
                    </div>
                  </div>

                  <div className={`p-1.5 rounded-lg border-2 border-[#2D3436] flex-shrink-0 transition-colors ${
                    isChecked ? 'bg-emerald-400 text-[#2D3436]' : 'bg-white text-transparent'
                  }`}>
                    <Check className="w-4 h-4 stroke-[4]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 2: Cooking Steps Section (Interactive Wizard VS Full List) */}
        <div id="section-cooking-steps" className="bg-white rounded-2xl p-6 border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436]">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 border-b-4 border-[#2D3436] pb-4">
            <div>
              <h2 className="text-2xl font-black font-display text-[#2D3436] uppercase tracking-tight flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#FFD93D] fill-[#FFD93D] stroke-[2.5]" />
                Paso 2: ¡A Cocinar! 👨‍🍳
              </h2>
              <p className="text-sm font-bold text-slate-500">Sigue los pasos y escucha cómo prepararlo tocando el altavoz.</p>
            </div>

            {/* View Mode Swapper */}
            <div className="flex self-stretch sm:self-auto bg-[#F9F7F2] p-1.5 rounded-xl border-2 border-[#2D3436]">
              <button
                onClick={() => setViewMode('pasos')}
                id="btn-mode-steps"
                className={`flex-1 sm:flex-initial text-xs font-black px-4 py-2 rounded-lg transition-all touch-manipulation uppercase ${
                  viewMode === 'pasos' ? 'bg-[#FFD93D] border-2 border-[#2D3436] text-[#2D3436] shadow-[2px_2px_0px_#2D3436]' : 'text-slate-600 hover:text-[#2D3436]'
                }`}
              >
                Paso a Paso
              </button>
              <button
                onClick={() => setViewMode('lista')}
                id="btn-mode-list"
                className={`flex-1 sm:flex-initial text-xs font-black px-4 py-2 rounded-lg transition-all touch-manipulation uppercase ${
                  viewMode === 'lista' ? 'bg-[#FFD93D] border-2 border-[#2D3436] text-[#2D3436] shadow-[2px_2px_0px_#2D3436]' : 'text-slate-600 hover:text-[#2D3436]'
                }`}
              >
                Lista completa
              </button>
            </div>
          </div>

          {!allIngredientsChecked && (
            <div className="bg-[#E8F9FD] border-2 border-[#2D3436] rounded-xl p-4 flex gap-3 items-center mb-6">
              <span className="text-3xl">💡</span>
              <p className="text-sm text-[#2D3436] font-bold leading-normal">
                Consejo: Para estar seguro de tener los ingredientes listos, ¡te sugerimos marcarlos arriba antes de empezar!
              </p>
            </div>
          )}

          {viewMode === 'pasos' ? (
            /* PASO A PASO Wizard view (Single card sequential layout) */
            <div className="space-y-6">
              <div 
                id={`wizard-step-box-${currentStep.id}`}
                className="bg-[#FFF9E6] border-4 border-[#2D3436] rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-6 relative shadow-[4px_4px_0px_#2D3436] min-h-60"
              >
                {/* Step sequential progress number */}
                <div className="absolute top-4 left-4 flex items-center justify-center font-black text-lg text-white bg-[#2D3436] border-2 border-[#2D3436] w-10 h-10 rounded-full shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
                  {currentStep.stepNumber}
                </div>

                <div className="text-8xl select-none filter drop-shadow-[4px_4px_0px_rgba(0,0,0,0.1)] py-4 min-w-32 text-center md:text-left flex-shrink-0 pb-0 shadow-[4px_4px_0px_rgba(0,0,0,0)]">
                  {currentStep.emoji}
                </div>

                <div className="space-y-4 flex-1 text-center md:text-left pt-6 md:pt-0">
                  <h3 className="text-2xl sm:text-3xl font-black text-[#2D3436] leading-snug uppercase">
                    {currentStep.instruction}
                  </h3>
                  
                  {/* Audioguide interactive controller */}
                  <div className="inline-flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleSpeakInstruction(currentStep.id, currentStep.instruction)}
                      id={`btn-listen-step-${currentStep.id}`}
                      className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-black border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] transition-all text-md select-none touch-manipulation cursor-pointer ${
                        speakingStepId === currentStep.id
                          ? 'bg-rose-500 text-white animate-pulse shadow-none'
                          : 'bg-[#FF8B13] text-white'
                      }`}
                    >
                      {speakingStepId === currentStep.id ? (
                        <>
                          <VolumeX className="w-6 h-6 shrink-0 text-white" />
                          <span>PAUSAR VOZ</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-6 h-6 shrink-0 text-white" />
                          <span>ESCUCHAR PASO {currentStep.stepNumber} 🔊</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Progress Indicator dots / stars */}
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {recipe.steps.map((st, index) => (
                  <button
                    key={st.id}
                    onClick={() => {
                      setCurrentStepIndex(index);
                      stopSpeaking();
                      setSpeakingStepId(null);
                    }}
                    id={`dot-progress-${index}`}
                    title={`Ir al paso ${index + 1}`}
                    className={`h-10 w-10 rounded-xl flex items-center justify-center font-black text-sm select-none transition-all border-2 border-[#2D3436] cursor-pointer ${
                      index === currentStepIndex
                        ? 'bg-[#FFD93D] text-[#2D3436] scale-110 shadow-[3px_3px_0px_#2D3436]'
                        : index < currentStepIndex
                        ? 'bg-[#F1FFED] text-[#2D3436] shadow-[1px_1px_0px_#2D3436]'
                        : 'bg-[#F9F7F2] text-slate-500 shadow-[2px_2px_0px_#2D3436]'
                    }`}
                  >
                    {st.stepNumber}
                  </button>
                ))}
              </div>

              {/* Huge forward and backward wizard navigation */}
              <div className="flex justify-between items-center gap-4 pt-6 border-t-4 border-[#2D3436]">
                <button
                  disabled={currentStepIndex === 0}
                  onClick={() => {
                    setCurrentStepIndex(prev => prev - 1);
                    stopSpeaking();
                    setSpeakingStepId(null);
                  }}
                  id="btn-wizard-prev"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white border-2 border-[#2D3436] text-[#2D3436] font-black uppercase shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] disabled:opacity-40 disabled:cursor-not-allowed select-none text-md touch-manipulation cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6 shrink-0 stroke-[3]" />
                  Atrás
                </button>

                {currentStepIndex === recipe.steps.length - 1 ? (
                  <button
                    onClick={() => {
                      onBack();
                      speak("¡Felicitaciones! Has terminado de cocinar. ¡A comer!");
                    }}
                    id="btn-wizard-finish"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FFD93D] text-[#2D3436] font-black uppercase border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] transition-all select-none text-md touch-manipulation cursor-pointer text-center"
                  >
                    <span>¡TERMINÉ! 🎉</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setCurrentStepIndex(prev => prev + 1);
                      stopSpeaking();
                      setSpeakingStepId(null);
                    }}
                    id="btn-wizard-next"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#4CC9F0] text-white font-black uppercase border-2 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#2D3436] transition-all select-none text-md touch-manipulation cursor-pointer"
                  >
                    Siguiente
                    <ChevronRight className="w-6 h-6 shrink-0 stroke-[3]" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* ALL STEPS CHRONOLOGICAL LIST VIEW (Traditional style) */
            <div className="space-y-4">
              {recipe.steps.map((st, index) => {
                const isActive = index === currentStepIndex;
                const isSpoken = speakingStepId === st.id;
                return (
                  <div
                    key={st.id}
                    id={`list-step-row-${st.id}`}
                    className={`p-4 rounded-xl border-4 border-[#2D3436] flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#FFF9E6] shadow-[4px_4px_0px_#2D3436]' 
                        : 'bg-[#F9F7F2] hover:bg-white shadow-[2px_2px_0px_#2D3436]'
                    }`}
                  >
                    <div className="flex gap-4 items-start">
                      <span className="flex items-center justify-center font-black text-md text-white bg-[#2D3436] border-2 border-[#2D3436] w-9 h-9 rounded-full shadow-[2px_2px_0px_rgba(0,0,0,0.15)] flex-shrink-0 mt-1">
                        {st.stepNumber}
                      </span>
                      
                      <div className="flex items-center gap-3">
                        <span className="text-4xl select-none flex-shrink-0 filter drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">{st.emoji}</span>
                        <p className="font-extrabold text-md text-[#2D3436] leading-snug uppercase">
                          {st.instruction}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSpeakInstruction(st.id, st.instruction)}
                      id={`btn-list-speak-${st.id}`}
                      className={`text-xs font-black uppercase px-4 py-2 border-2 border-[#2D3436] rounded-xl flex items-center gap-1.5 transition whitespace-nowrap self-end md:self-auto touch-manipulation shadow-[2px_2px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none bg-white ${
                        isSpoken
                          ? 'bg-rose-500 text-white animate-pulse border-2 border-[#2D3436] shadow-none'
                          : 'text-[#2D3436] cursor-pointer'
                      }`}
                    >
                      {isSpoken ? (
                        <>
                          <VolumeX className="w-4 h-4 text-white" /> PAUSAR
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-slate-800" /> ESCUCHAR 🔊
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
