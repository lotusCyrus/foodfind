import { notFound } from "next/navigation"
import { recipes } from "@/lib/recipes"
import { RecipeDetail } from "@/components/recipe-detail"

interface RecipePageProps {
  params: {
    id: string
  }
}

export default function RecipePage({ params }: RecipePageProps) {
  const recipe = recipes.find((r) => r.id === Number.parseInt(params.id))

  if (!recipe) {
    notFound()
  }

  return <RecipeDetail recipe={recipe} />
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id.toString(),
  }))
}

export function generateMetadata({ params }: RecipePageProps) {
  const recipe = recipes.find((r) => r.id === Number.parseInt(params.id))

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    }
  }

  return {
    title: `${recipe.title} - Recipe App`,
    description: recipe.description,
  }
}
