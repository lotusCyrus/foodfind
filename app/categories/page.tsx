import { Header } from "@/components/header"
import { CategoryGrid } from "@/components/category-grid"

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Browse Nigerian Recipes</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore authentic Nigerian cuisine organized by meal types and categories
          </p>
        </div>
        <CategoryGrid />
      </main>
    </div>
  )
}
