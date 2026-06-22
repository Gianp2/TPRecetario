/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  getRecipes, 
  saveCustomRecipe, 
  deleteCustomRecipe, 
  toggleFavoriteInStorage, 
  savePersonalizedNote 
} from './data/recipesData';
import { Recipe, RecipeCategory } from './types';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import RecipeForm from './components/RecipeForm';
import { stopSpeaking } from './utils/speech';
import { 
  BookOpen, Plus, Star, Search, Filter, 
  Heart, Sparkles, AlertCircle, HelpCircle, GraduationCap
} from 'lucide-react';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  
  // Navigation states
  const [currentRecipeId, setCurrentRecipeId] = useState<string | null>(null);
  const [showCreator, setShowCreator] = useState(false);

  // Load recipes initially
  useEffect(() => {
    setRecipes(getRecipes());
  }, []);

  // Sync back state changes
  const reloadRecipes = () => {
    setRecipes(getRecipes());
  };

  // Toggle Favorite
  const handleToggleFavorite = (recipeId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card click
    toggleFavoriteInStorage(recipeId);
    reloadRecipes();
  };

  // Save Custom Recipe
  const handleSaveRecipe = (newRecipe: Recipe) => {
    saveCustomRecipe(newRecipe);
    reloadRecipes();
    setShowCreator(false);
    // Auto focus the newly created recipe
    setCurrentRecipeId(newRecipe.id);
  };

  // Delete Custom Recipe
  const handleDeleteRecipe = (recipeId: string) => {
    deleteCustomRecipe(recipeId);
    reloadRecipes();
    setCurrentRecipeId(null);
  };

  // Update personalized note
  const handleUpdateNote = (recipeId: string, text: string) => {
    savePersonalizedNote(recipeId, text);
    reloadRecipes();
  };

  // Filter recipes based on categories, search query, and favorites toggle
  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'todos' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          recipe.ingredients.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFavorite = !onlyFavorites || recipe.isFavorite;

    return matchesCategory && matchesSearch && matchesFavorite;
  });

  const selectedRecipe = recipes.find(r => r.id === currentRecipeId);

  // Category list selector choices with theme palette
  const categoriesConfig: { value: RecipeCategory; label: string; emoji: string; activeColor: string }[] = [
    { value: 'todos', label: 'Ver Todo', emoji: '🍽️', activeColor: 'bg-white text-[#2D3436]' },
    { value: 'desayuno_merienda', label: 'Meriendas', emoji: '☕', activeColor: 'bg-[#FFD93D] text-[#2D3436]' },
    { value: 'saludable', label: 'Saludable', emoji: '🍏', activeColor: 'bg-[#E8F9FD] text-[#2D3436]' },
    { value: 'postre', label: 'Dulces', emoji: '🧁', activeColor: 'bg-[#FFE5B4] text-[#2D3436]' },
    { value: 'almuerzo_cena', label: 'Almuerzo/Cena', emoji: '🍕', activeColor: 'bg-[#4CC9F0] text-white' }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D3436] font-sans antialiased pb-20 selection:bg-[#FFD93D]">
      
      {/* Decorative Brand Header (no-print guarantees cleanliness during printing) */}
      <header className="no-print bg-white border-b-4 border-[#2D3436] py-5 px-4 sticky top-0 z-30 shadow-[0px_4px_0px_rgba(45,52,54,0.1)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-4">
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setCurrentRecipeId(null); setShowCreator(false); }}>
            <div className="p-3 bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] rounded-xl shadow-[3px_3px_0px_#2D3436] flex-shrink-0 animate-bounce">
              <BookOpen className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black font-display tracking-tight text-[#2D3436] uppercase leading-none">
                  Recetario Visual
                </span>
                <span className="text-xl">🧁</span>
              </div>
              <p className="text-xs font-black text-[#FF8B13] uppercase tracking-wide flex items-center gap-1 mt-0.5">
                <GraduationCap className="w-4 h-4 inline-block text-[#FF8B13]" />
                Escuela Especial N°2031
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setShowCreator(true);
                setCurrentRecipeId(null);
              }}
              id="header-btn-create"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D3436] text-white border-2 border-[#2D3436] font-black uppercase tracking-tight shadow-[4px_4px_0px_#FFD93D] hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FFD93D] active:translate-y-1 active:shadow-none transition-all text-sm select-none touch-manipulation cursor-pointer"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
              <span>Crear Nueva Receta</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Body Stage Container */}
      <main className="max-w-7xl mx-auto px-4 mt-8">
        
        {/* VIEW 1: CREATOR FORM MODAL / PANEL */}
        {showCreator && (
          <div className="no-print animate-fade-in">
            <RecipeForm 
              onSave={handleSaveRecipe}
              onCancel={() => setShowCreator(false)}
            />
          </div>
        )}

        {/* VIEW 2: ACTIVE RECIPE DETAILED INSTRUCTION WIZARD */}
        {selectedRecipe && !showCreator && (
          <div className="animate-fade-in">
            <RecipeDetail
              recipe={selectedRecipe}
              onBack={() => {
                setCurrentRecipeId(null);
                reloadRecipes();
              }}
              onUpdateNote={handleUpdateNote}
              onDeleteRecipe={handleDeleteRecipe}
            />
          </div>
        )}

        {/* VIEW 3: INGREDIENTS DIRECTORY MAIN GRID / FEED */}
        {!selectedRecipe && !showCreator && (
          <div className="no-print space-y-8">
            
            {/* Direct Accessible Instructions Box */}
            <div className="bg-[#FFD93D] rounded-2xl p-6 text-[#2D3436] border-4 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-tight leading-none flex items-center justify-center md:justify-start gap-2">
                  <Sparkles className="w-6 h-6 text-[#2D3436] fill-[#2D3436]" />
                  ¿Qué cocinamos hoy? 🍳
                </h2>
                <p className="text-md font-bold text-[#2D3436] max-w-xl">
                  Selecciona una de las deliciosas recetas visuales de abajo para comenzar paso a paso con sonidos e imágenes accesibles.
                </p>
              </div>
              
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => {
                    setShowCreator(true);
                  }}
                  id="welcome-btn-create-redirect"
                  className="px-5 py-3 rounded-xl bg-white text-[#2D3436] border-2 border-[#2D3436] font-black uppercase shadow-[3px_3px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none transition-all text-xs touch-manipulation cursor-pointer"
                >
                  📝 Subir mi Receta
                </button>
                <a
                  href="#recipe-directory"
                  className="px-5 py-3 rounded-xl bg-[#2D3436] text-white border-2 border-[#2D3436] font-black uppercase text-xs text-center shadow-[3px_3px_0px_#FFD93D] hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  👇 Ver de abajo
                </a>
              </div>
            </div>

            {/* Interaction Tools Panel: Search, Category Tabs, Favorites Toggle */}
            <div id="recipe-directory" className="bg-[#F9F7F2] border-4 border-[#2D3436] rounded-2xl p-5 md:p-6 shadow-[6px_6px_0px_#2D3436] space-y-6">
              
              {/* Search Bar + Favorite Filter Button Row */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch">
                
                <div className="flex-1 relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-[#2D3436] stroke-[2.5]" />
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar por nombre o ingrediente... (ej: banana, pan, galletitas)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 border-2 border-[#2D3436] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#FFD93D] text-md text-[#2D3436] placeholder-slate-400 font-bold bg-white shadow-inner"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs font-black text-red-500 hover:text-red-700 uppercase"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                <button
                  onClick={() => setOnlyFavorites(!onlyFavorites)}
                  id="btn-filter-favorites"
                  className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#2D3436] font-black uppercase transition-all whitespace-nowrap text-sm select-none touch-manipulation cursor-pointer shadow-[3px_3px_0px_#2D3436] hover:translate-y-0.5 hover:shadow-none bg-white ${
                    onlyFavorites 
                      ? 'bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436]' 
                      : 'text-[#2D3436]'
                  }`}
                >
                  <Star className={`w-5 h-5 stroke-[2.5] ${onlyFavorites ? 'fill-[#FF8B13] text-[#2D3436]' : 'text-slate-400'}`} />
                  {onlyFavorites ? 'Mostrando Favoritos ⭐' : 'Ver Favoritos'}
                </button>

              </div>

              {/* Responsive Category Selector Tabs */}
              <div className="space-y-2">
                <span className="text-xs font-black text-[#2D3436] uppercase tracking-wider block pl-1">
                  🍰 Categorías de Comida:
                </span>
                
                <div className="flex flex-wrap gap-2.5">
                  {categoriesConfig.map(cat => {
                    const isActive = selectedCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => {
                          setSelectedCategory(cat.value);
                        }}
                        id={`category-tab-${cat.value}`}
                        type="button"
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#2D3436] font-black uppercase text-xs sm:text-sm select-none touch-manipulation cursor-pointer transition-all ${
                          isActive 
                            ? `${cat.activeColor} shadow-[3px_3px_0px_#2D3436] scale-103` 
                            : 'bg-white text-[#2D3436] hover:bg-slate-50/80 shadow-[1px_1px_0px_#2D3436]'
                        }`}
                      >
                        <span className="text-lg leading-none">{cat.emoji}</span>
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Results Grid Row */}
            {filteredRecipes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                {filteredRecipes.map(recipe => (
                  <div key={recipe.id} className="animate-fade-in">
                    <RecipeCard
                      recipe={recipe}
                      onClick={() => {
                        setCurrentRecipeId(recipe.id);
                        stopSpeaking();
                      }}
                      onToggleFavorite={(e) => handleToggleFavorite(recipe.id, e)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border-4 border-[#2D3436] shadow-[4px_4px_0px_#2D3436] rounded-2xl p-12 text-center max-w-lg mx-auto">
                <span className="text-5xl">🤔</span>
                <h3 className="text-xl font-black uppercase tracking-tight mt-4 text-[#2D3436]">No encontramos esas recetas</h3>
                <p className="text-slate-500 font-bold text-sm mt-2">
                  Prueba cambiando la palabra clave o desmarcando la opción de "Mostrar Favoritos".
                </p>
                
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('todos');
                    setOnlyFavorites(false);
                  }}
                  id="btn-reset-filters"
                  className="mt-6 px-6 py-3 rounded-xl bg-[#2D3436] text-white border-2 border-[#2D3436] font-black uppercase text-xs hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer shadow-[3px_3px_0px_#FFD93D]"
                >
                  Mostrar Todas las Recetas
                </button>
              </div>
            )}

            {/* School Support footer card */}
            <div className="bg-[#FFE5B4] border-4 border-[#2D3436] rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 max-w-4xl mx-auto mt-12 text-center sm:text-left shadow-[4px_4px_0px_#2D3436]">
              <span className="text-4xl filter drop-shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">❤️</span>
              <div>
                <h4 className="font-extrabold uppercase text-[#2D3436] font-display">Inclusión Educativa</h4>
                <p className="text-xs font-bold text-[#2D3436] mt-1 leading-normal max-w-2xl">
                  Este recetario interactivo y adaptable está pensado para potenciar la autonomía del alumnado de la Escuela Especial N°2031. Cada recurso, color y tamaño de tipografía fue cuidado para ofrecer un entorno de aprendizaje seguro y libre de distracciones.
                </p>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
