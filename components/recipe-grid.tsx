"use client"

import { useMemo } from "react"
import { RecipeCard } from "@/components/recipe-card"
import { recipes as allRecipes } from "@/lib/recipes"

interface RecipeGridProps {
  searchTerm?: string
  activeFilter?: string
  recipes?: typeof allRecipes
}

export function RecipeGrid({ searchTerm = "", activeFilter = "all", recipes }: RecipeGridProps) {
  const filteredRecipes = useMemo(() => {
    let filtered = recipes || allRecipes

    // Apply search filter
    if (searchTerm) {
      const searchTerms = searchTerm
        .split(",")
        .map((term) => term.trim().toLowerCase())
        .filter((term) => term.length > 0)

      filtered = filtered.filter((recipe) => {
        // For each search term, check if it matches any part of the recipe
        return searchTerms.some(
          (term) =>
            recipe.title.toLowerCase().includes(term) ||
            recipe.description.toLowerCase().includes(term) ||
            recipe.cuisine.toLowerCase().includes(term) ||
            recipe.tags.some((tag) => tag.toLowerCase().includes(term)) ||
            recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(term)),
        )
      })
    }

    // Apply category filter
    if (activeFilter !== "all") {
      filtered = filtered.filter((recipe) => {
        switch (activeFilter) {
          case "quick":
            return recipe.tags.includes("quick") || Number.parseInt(recipe.cookTime) <= 30
          case "healthy":
            return recipe.tags.includes("healthy") || recipe.calories < 350
          case "comfort":
            return recipe.tags.includes("comfort")
          case "dessert":
            return recipe.tags.includes("dessert")
          default:
            return true
        }
      })
    }

    return filtered
  }, [searchTerm, activeFilter, recipes])

  return (
    <div>
      {!recipes && (
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif font-bold text-gray-900">
            {activeFilter === "all"
              ? "All Recipes"
              : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Recipes`}
          </h2>
          <span className="text-gray-500">
            {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? "s" : ""} found
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No recipes found matching your criteria.</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  )
}
