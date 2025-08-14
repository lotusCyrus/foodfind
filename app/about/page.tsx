import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChefHat, Heart, Search, Users, Clock, Star } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <ChefHat className="w-16 h-16 text-violet-600 mx-auto mb-6" />
          <h1 className="text-5xl font-serif font-bold text-gray-900 mb-6">About Recipe Finder</h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            We believe that great cooking starts with great recipes. Our mission is to make discovering, organizing, and
            cooking delicious meals easier and more enjoyable for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/categories">
              <Button size="lg" className="bg-violet-600 hover:bg-violet-700">
                Explore Recipes
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" variant="outline">
                Start Cooking
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Why Choose Recipe Finder?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We've built the ultimate recipe discovery platform with features designed to make your cooking journey
            seamless and enjoyable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <Search className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Search</h3>
              <p className="text-gray-600">
                Find recipes by ingredients, cuisine, difficulty, or dietary preferences with our intelligent search
                system.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <Heart className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Curated Collection</h3>
              <p className="text-gray-600">
                Every recipe is carefully selected and tested to ensure delicious results every time you cook.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <Clock className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cooking Mode</h3>
              <p className="text-gray-600">
                Step-by-step cooking instructions with timers and voice guidance to help you cook like a pro.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <Users className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Driven</h3>
              <p className="text-gray-600">
                Join a community of food lovers sharing tips, reviews, and their own recipe variations.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <Star className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Favorites</h3>
              <p className="text-gray-600">
                Save your favorite recipes and create personalized collections for easy access anytime.
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-100 hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <ChefHat className="w-12 h-12 text-violet-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Tips</h3>
              <p className="text-gray-600">
                Learn from professional chefs with cooking tips, techniques, and ingredient substitutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Our Story</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="mb-6">
                Recipe Finder was born from a simple frustration: spending hours searching for the perfect recipe, only
                to find incomplete instructions or missing ingredients. We knew there had to be a better way.
              </p>
              <p className="mb-6">
                Our team of food enthusiasts and developers came together to create a platform that puts the joy back
                into cooking. We've carefully curated thousands of recipes, tested each one, and organized them in a way
                that makes sense for home cooks.
              </p>
              <p>
                Today, Recipe Finder helps thousands of people discover new flavors, master cooking techniques, and
                create memorable meals for their families and friends. We're just getting started on this delicious
                journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-violet-600 mb-2">1000+</div>
            <div className="text-gray-600">Tested Recipes</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-violet-600 mb-2">50+</div>
            <div className="text-gray-600">Cuisines</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-violet-600 mb-2">10K+</div>
            <div className="text-gray-600">Happy Cooks</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-violet-600 mb-2">4.9</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-violet-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">Ready to Start Cooking?</h2>
          <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
            Join thousands of home cooks who have discovered their new favorite recipes with Recipe Finder. Your next
            great meal is just a click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/categories">
              <Button size="lg" variant="secondary" className="bg-white text-violet-600 hover:bg-gray-50">
                Browse Recipes
              </Button>
            </Link>
            <Link href="/">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-violet-600 bg-transparent"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
