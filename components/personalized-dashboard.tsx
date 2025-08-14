"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RecipeCard } from "@/components/recipe-card"
import { recipes } from "@/lib/recipes"
import { Heart, Star, TrendingUp, ChefHat, BookOpen } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useFavorites } from "@/contexts/favorites-context"

export function PersonalizedDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const { user } = useAuth()
  const { favorites, recentRecipes } = useFavorites()

  const favoriteRecipes = recipes.filter((recipe) => favorites.includes(recipe.id))
  const recentRecipesList = recipes.filter((recipe) => recentRecipes.includes(recipe.id))

  const getUserFavoriteCuisine = () => {
    if (favoriteRecipes.length === 0) return "Mediterranean"
    const cuisineCounts = favoriteRecipes.reduce(
      (acc, recipe) => {
        acc[recipe.cuisine] = (acc[recipe.cuisine] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )
    return Object.keys(cuisineCounts).reduce((a, b) => (cuisineCounts[a] > cuisineCounts[b] ? a : b))
  }

  const favoriteCuisine = getUserFavoriteCuisine()
  const recommendedRecipes = recipes.filter((recipe) => recipe.cuisine === favoriteCuisine).slice(0, 4)

  const achievements = [
    { name: "First Recipe", description: "Cooked your first recipe", earned: recentRecipes.length > 0 },
    { name: "Recipe Explorer", description: "Viewed 5 different recipes", earned: recentRecipes.length >= 5 },
    { name: "Favorite Collector", description: "Saved 3 recipes to favorites", earned: favorites.length >= 3 },
    { name: "Cuisine Explorer", description: "Tried 3 different cuisines", earned: favoriteRecipes.length >= 3 },
  ]

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Welcome back, {user?.name || "Chef"}!</h1>
        <p className="text-lg text-gray-600">Ready to cook something delicious today?</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <ChefHat className="w-8 h-8 text-violet-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{recentRecipes.length}</div>
            <div className="text-sm text-gray-600">Recipes Viewed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{favorites.length}</div>
            <div className="text-sm text-gray-600">Favorites</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{achievements.filter((a) => a.earned).length}</div>
            <div className="text-sm text-gray-600">Achievements</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{favoriteCuisine}</div>
            <div className="text-sm text-gray-600">Favorite Cuisine</div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab("overview")}
          className={`pb-2 px-1 font-medium transition-colors ${
            activeTab === "overview"
              ? "text-violet-600 border-b-2 border-violet-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`pb-2 px-1 font-medium transition-colors ${
            activeTab === "favorites"
              ? "text-violet-600 border-b-2 border-violet-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Favorites
        </button>
        <button
          onClick={() => setActiveTab("achievements")}
          className={`pb-2 px-1 font-medium transition-colors ${
            activeTab === "achievements"
              ? "text-violet-600 border-b-2 border-violet-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Achievements
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Link href="/categories">
                  <Button className="bg-violet-600 hover:bg-violet-700">Browse Recipes</Button>
                </Link>
                <Link href="/categories/difficulty/easy">
                  <Button variant="outline">Quick & Easy</Button>
                </Link>
                <Link href="/categories/tags/healthy">
                  <Button variant="outline">Healthy Options</Button>
                </Link>
                <Link href={`/categories/cuisine/${favoriteCuisine.toLowerCase()}`}>
                  <Button variant="outline">Your Favorite: {favoriteCuisine}</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recommended for You */}
          {recommendedRecipes.length > 0 && (
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Recommended for You</h2>
              <p className="text-gray-600 mb-6">Based on your love for {favoriteCuisine} cuisine</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendedRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )}

          {/* Recently Viewed */}
          {recentRecipesList.length > 0 && (
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Continue Where You Left Off</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {recentRecipesList.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {recentRecipesList.length === 0 && favoriteRecipes.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Cooking Journey</h3>
                <p className="text-gray-600 mb-6">Explore our recipe collection and discover your new favorites!</p>
                <Link href="/categories">
                  <Button className="bg-violet-600 hover:bg-violet-700">Browse Recipes</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {activeTab === "favorites" && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif font-bold text-gray-900">Your Favorite Recipes</h2>
            <Badge className="bg-violet-100 text-violet-700">{favoriteRecipes.length} recipes</Badge>
          </div>
          {favoriteRecipes.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorites yet</h3>
                <p className="text-gray-600 mb-6">Start exploring recipes and save your favorites!</p>
                <Link href="/categories">
                  <Button className="bg-violet-600 hover:bg-violet-700">Browse Recipes</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {activeTab === "achievements" && (
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Your Cooking Journey</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className={achievement.earned ? "border-green-200 bg-green-50" : "border-gray-200"}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.earned ? "bg-green-600 text-white" : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      <Star className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{achievement.name}</h3>
                      <p className="text-gray-600 text-sm">{achievement.description}</p>
                      {achievement.earned && <Badge className="mt-2 bg-green-100 text-green-800">Earned</Badge>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
