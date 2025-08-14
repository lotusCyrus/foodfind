import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { recipes } from "@/lib/recipes"
import { RibbonIcon as Rice, UtensilsCrossed, Coffee, Apple, Soup, PopcornIcon as Snack, Droplets } from "lucide-react"

const nigerianCategories = [
  {
    name: "Rice Dishes",
    icon: Rice,
    description: "Jollof, fried rice, coconut rice and more",
    items: recipes
      .filter((r) => r.tags.includes("rice dishes"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("rice dishes")).length,
    slug: "rice-dishes",
  },
  {
    name: "Heavy Meals",
    icon: UtensilsCrossed,
    description: "Pounded yam, fufu, amala with soups",
    items: recipes
      .filter((r) => r.tags.includes("heavy meals"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("heavy meals")).length,
    slug: "heavy-meals",
  },
  {
    name: "Light Meals",
    icon: Coffee,
    description: "Bread & akara, yam & egg, moi moi",
    items: recipes
      .filter((r) => r.tags.includes("light meals"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("light meals")).length,
    slug: "light-meals",
  },
  {
    name: "Snacks",
    icon: Snack,
    description: "Puff puff, chin chin, meat pie, suya",
    items: recipes
      .filter((r) => r.tags.includes("snacks"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("snacks")).length,
    slug: "snacks",
  },
  {
    name: "Soups",
    icon: Soup,
    description: "Egusi, pepper soup, bitter leaf, afang",
    items: recipes
      .filter((r) => r.tags.includes("soups"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("soups")).length,
    slug: "soups",
  },
  {
    name: "Drinks",
    icon: Droplets,
    description: "Zobo, kunu, chapman, tiger nut drink",
    items: recipes
      .filter((r) => r.tags.includes("drinks"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("drinks")).length,
    slug: "drinks",
  },
  {
    name: "Fruits & Veggies",
    icon: Apple,
    description: "Fresh fruits, vegetable dishes, juices",
    items: recipes
      .filter((r) => r.tags.includes("fruits & veggies"))
      .map((recipe) => ({
        name: recipe.title,
        count: 1,
        slug: recipe.id.toString(),
      })),
    totalCount: recipes.filter((r) => r.tags.includes("fruits & veggies")).length,
    slug: "fruits-veggies",
  },
]

export function CategoryGrid() {
  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Nigerian Recipe Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {nigerianCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link key={category.slug} href={`/categories/nigerian/${category.slug}`}>
                <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-gray-100 h-full">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center mx-auto group-hover:bg-violet-200 transition-colors">
                      <IconComponent className="h-6 w-6 text-violet-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                      <Badge variant="secondary" className="bg-violet-100 text-violet-700">
                        {category.totalCount} recipe{category.totalCount !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
