import { SignupForm } from "@/components/signup-form"
import { ChefHat } from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <ChefHat className="h-8 w-8 text-violet-600" />
            <h1 className="text-2xl font-serif font-black text-gray-900">Recipe Finder</h1>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Join Recipe Finder</h2>
          <p className="text-gray-600">Create your account to save favorites and track your cooking journey</p>
        </div>

        <SignupForm />

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-violet-600 hover:text-violet-500 font-medium">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  )
}
