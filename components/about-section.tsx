import { ChefHat, Users, Globe, Heart } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-serif text-gray-900 mb-4">What is FoodFind?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            FoodFind is your gateway to authentic Nigerian cuisine. We help you discover traditional recipes, explore
            local ingredients, and connect with the rich culinary heritage of Nigeria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-violet-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChefHat className="h-8 w-8 text-violet-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Authentic Recipes</h3>
            <p className="text-gray-600">
              Traditional Nigerian dishes with detailed instructions and local ingredients.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-violet-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-violet-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
            <p className="text-gray-600">Recipes shared and loved by the Nigerian community worldwide.</p>
          </div>

          <div className="text-center">
            <div className="bg-violet-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-violet-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Cultural Heritage</h3>
            <p className="text-gray-600">Preserving and sharing Nigeria's rich culinary traditions.</p>
          </div>

          <div className="text-center">
            <div className="bg-violet-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-violet-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Made with Love</h3>
            <p className="text-gray-600">Every recipe is crafted with care and attention to authentic flavors.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
