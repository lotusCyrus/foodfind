import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-violet-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Recipe Not Found</h2>
        <p className="text-gray-600 mb-8">The recipe you're looking for doesn't exist.</p>
        <Link href="/">
          <Button className="bg-violet-600 hover:bg-violet-700">Back to Recipes</Button>
        </Link>
      </div>
    </div>
  )
}
