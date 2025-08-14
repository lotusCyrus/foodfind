import { Search, Clock, Star, Utensils } from "lucide-react"

export function WhyChooseSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-violet-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-serif text-gray-900 mb-4">Why Choose FoodFind?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes FoodFind the perfect companion for your Nigerian cooking journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-violet-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Search className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Smart Ingredient Search</h3>
                <p className="text-gray-600">
                  Search with multiple ingredients you have at home. Just separate them with commas like "rice, chicken,
                  tomatoes" and find perfect recipes.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-violet-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Quick & Easy</h3>
                <p className="text-gray-600">
                  Find recipes based on your available time. From quick snacks to elaborate meals, we have options for
                  every schedule.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-violet-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Rated & Reviewed</h3>
                <p className="text-gray-600">
                  All recipes are rated by our community. Find the most loved dishes and discover new favorites with
                  confidence.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-violet-600 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Utensils className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Step-by-Step Cooking</h3>
                <p className="text-gray-600">
                  Interactive cooking mode with timers, ingredient checklists, and clear instructions to guide you
                  through every recipe.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center">
              <div className="bg-gradient-to-br from-violet-600 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Utensils className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">50+ Authentic Recipes</h3>
              <p className="text-gray-600 mb-6">
                From Jollof Rice to Pounded Yam, explore a comprehensive collection of traditional Nigerian dishes with
                detailed ingredients and instructions.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-violet-50 p-3 rounded-lg">
                  <div className="font-semibold text-violet-600">Rice Dishes</div>
                  <div className="text-gray-600">8 recipes</div>
                </div>
                <div className="bg-violet-50 p-3 rounded-lg">
                  <div className="font-semibold text-violet-600">Soups</div>
                  <div className="text-gray-600">12 recipes</div>
                </div>
                <div className="bg-violet-50 p-3 rounded-lg">
                  <div className="font-semibold text-violet-600">Heavy Meals</div>
                  <div className="text-gray-600">10 recipes</div>
                </div>
                <div className="bg-violet-50 p-3 rounded-lg">
                  <div className="font-semibold text-violet-600">Snacks</div>
                  <div className="text-gray-600">8 recipes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
