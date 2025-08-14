import { LoginForm } from "@/components/login-form"
import { ChefHat } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <ChefHat className="h-8 w-8 text-violet-600" />
            <h1 className="text-2xl font-serif font-black text-gray-900">Recipe Finder</h1>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
          <p className="text-gray-600">Sign in to access your personalized recipe collection</p>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link href="/signup" className="text-violet-600 hover:text-violet-500 font-medium">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  )
}
