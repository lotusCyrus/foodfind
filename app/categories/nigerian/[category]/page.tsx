import { Header } from "@/components/header"
import { RecipeGrid } from "@/components/recipe-grid"
import { recipes } from "@/lib/recipes"
import { notFound } from "next/navigation"

const categoryMap: Record<string, string> = {
  "rice-dishes": "rice dishes",
  "heavy-meals": "heavy meals",
  "light-meals": "light meals",
  snacks: "snacks",
  soups: "soups",
  drinks: "drinks",
  "fruits-veggies": "fruits & veggies",
}

const categoryTitles: Record<string, string> = {
  "rice-dishes": "Rice Dishes",
  "heavy-meals": "Heavy Meals",
  "light-meals": "Light Meals",
  snacks: "Snacks",
  soups: "Soups",
  drinks: "Drinks",
  "fruits-veggies": "Fruits & Veggies",
}

export default function NigerianCategoryPage({
  params,
}: {
  params: { category: string }
}) {
  const categoryTag = categoryMap[params.category]
  const categoryTitle = categoryTitles[params.category]

  if (!categoryTag || !categoryTitle) {
    notFound()
  }

  const filteredRecipes = recipes.filter((recipe) => recipe.tags.includes(categoryTag))

  if (filteredRecipes.length === 0) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{categoryTitle}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover authentic Nigerian {categoryTitle.toLowerCase()} recipes
          </p>
        </div>
        <RecipeGrid recipes={filteredRecipes} />
      </main>
    </div>
  )
}
