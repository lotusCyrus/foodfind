import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { RecipeGrid } from "@/components/recipe-grid"
import { recipes } from "@/lib/recipes"

interface CategoryPageProps {
  params: {
    type: string
    category: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { type, category } = params
  const categoryName = category.replace(/-/g, " ")

  let filteredRecipes = []
  let displayName = ""

  if (type === "cuisine") {
    filteredRecipes = recipes.filter((r) => r.cuisine.toLowerCase() === categoryName.toLowerCase())
    displayName = categoryName
  } else if (type === "difficulty") {
    filteredRecipes = recipes.filter((r) => r.difficulty.toLowerCase() === categoryName.toLowerCase())
    displayName = `${categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} Recipes`
  } else if (type === "tags") {
    filteredRecipes = recipes.filter((r) => r.tags.some((tag) => tag.toLowerCase().replace(/\s+/g, "-") === category))
    displayName = categoryName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  if (filteredRecipes.length === 0) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Categories
          </Link>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{displayName}</h1>
          <p className="text-lg text-gray-600">
            Found {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? "s" : ""}
          </p>
        </div>
        <RecipeGrid recipes={filteredRecipes} />
      </main>
    </div>
  )
}

export function generateStaticParams() {
  const params = []

  // Generate cuisine category params
  const cuisines = Array.from(new Set(recipes.map((r) => r.cuisine)))
  cuisines.forEach((cuisine) => {
    params.push({
      type: "cuisine",
      category: cuisine.toLowerCase().replace(/\s+/g, "-"),
    })
  })

  // Generate difficulty category params
  const difficulties = Array.from(new Set(recipes.map((r) => r.difficulty)))
  difficulties.forEach((difficulty) => {
    params.push({
      type: "difficulty",
      category: difficulty.toLowerCase(),
    })
  })

  // Generate tag category params
  const tags = Array.from(new Set(recipes.flatMap((r) => r.tags)))
  tags.forEach((tag) => {
    params.push({
      type: "tags",
      category: tag.toLowerCase().replace(/\s+/g, "-"),
    })
  })

  return params
}
