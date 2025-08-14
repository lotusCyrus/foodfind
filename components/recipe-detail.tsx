"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Users, Star, Flame, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"
import { useFavorites } from "@/contexts/favorites-context"
import { useEffect } from "react"

interface Recipe {
  id: number
  title: string
  description: string
  image: string
  cookTime: string
  difficulty: string
  cuisine: string
  rating: number
  servings: number
  ingredients: string[]
  instructions: string[]
  tags: string[]
  calories: number
}

interface RecipeDetailProps {
  recipe: Recipe
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  const { user } = useAuth()
  const { isFavorite, addToFavorites, removeFromFavorites, addToRecent } = useFavorites()
  const isRecipeFavorite = isFavorite(recipe.id)

  useEffect(() => {
    if (user) {
      addToRecent(recipe.id)
    }
  }, [recipe.id, user, addToRecent])

  const handleFavoriteToggle = () => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = "/login"
      return
    }

    if (isRecipeFavorite) {
      removeFromFavorites(recipe.id)
    } else {
      addToFavorites(recipe.id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-violet-600 hover:text-violet-700 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Recipes</span>
            </Link>
            <Button className="bg-violet-600 hover:bg-violet-700">Start Cooking</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recipe Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={recipe.image || "/placeholder.svg"}
                alt={recipe.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Recipe Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="bg-violet-100 text-violet-700">
                  {recipe.cuisine}
                </Badge>
                <Badge variant="outline">{recipe.difficulty}</Badge>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{recipe.title}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{recipe.description}</p>
            </div>

            {/* Recipe Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Cook Time</div>
                  <div className="font-semibold">{recipe.cookTime}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Servings</div>
                  <div className="font-semibold">{recipe.servings}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Star className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Rating</div>
                  <div className="font-semibold">{recipe.rating}/5</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Flame className="w-6 h-6 text-violet-600 mx-auto mb-2" />
                  <div className="text-sm text-gray-600">Calories</div>
                  <div className="font-semibold">{recipe.calories}</div>
                </CardContent>
              </Card>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients and Instructions */}
        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          {/* Ingredients */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingredients</h2>
              <ul className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructions</h2>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-1">{instruction}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-12">
          <Link href={`/recipe/${recipe.id}/cook`}>
            <Button size="lg" className="bg-violet-600 hover:bg-violet-700">
              Start Cooking Mode
            </Button>
          </Link>
          <Button
            size="lg"
            variant={isRecipeFavorite ? "default" : "outline"}
            onClick={handleFavoriteToggle}
            className={
              isRecipeFavorite
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "border-red-500 text-red-500 hover:bg-red-50"
            }
          >
            <Heart className={`w-4 h-4 mr-2 ${isRecipeFavorite ? "fill-current" : ""}`} />
            {isRecipeFavorite ? "Remove from Favorites" : "Save to Favorites"}
          </Button>
        </div>
      </main>
    </div>
  )
}
