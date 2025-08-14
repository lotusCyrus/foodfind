import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, ChefHat, Star, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { Recipe } from "@/lib/recipes"

interface RecipeCardProps {
  recipe: Recipe
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Link href={`/recipe/${recipe.id}`}>
      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-gray-100">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={recipe.image || "/placeholder.svg"}
            alt={recipe.title}
            width={400}
            height={300}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <Badge className={getDifficultyColor(recipe.difficulty)}>{recipe.difficulty}</Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge className="bg-white/90 text-gray-800 flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {recipe.rating}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.cookTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <ChefHat className="h-4 w-4" />
              <span>{recipe.cuisine}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{recipe.servings}</span>
            </div>
          </div>

          <h3 className="font-serif font-bold text-lg text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">
            {recipe.title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-3">{recipe.description}</p>

          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">{recipe.calories} cal</span>
            <div className="flex gap-1">
              {recipe.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
