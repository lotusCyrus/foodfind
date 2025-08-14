import { notFound } from "next/navigation"
import { recipes } from "@/lib/recipes"
import { CookingMode } from "@/components/cooking-mode"

interface CookingPageProps {
  params: {
    id: string
  }
}

export default function CookingPage({ params }: CookingPageProps) {
  const recipe = recipes.find((r) => r.id === Number.parseInt(params.id))

  if (!recipe) {
    notFound()
  }

  return <CookingMode recipe={recipe} />
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id.toString(),
  }))
}

export function generateMetadata({ params }: CookingPageProps) {
  const recipe = recipes.find((r) => r.id === Number.parseInt(params.id))

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    }
  }

  return {
    title: `Cooking ${recipe.title} - Recipe App`,
    description: `Step-by-step cooking guide for ${recipe.title}`,
  }
}
