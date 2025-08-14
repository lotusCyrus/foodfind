import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-violet-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-black text-gray-900 mb-6">
          Discover Authentic
          <span className="text-violet-600 block">Nigerian Cuisine!</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          From traditional Jollof Rice to hearty Egusi soup, explore the rich flavors of Nigeria with authentic recipes
          passed down through generations.
        </p>
        <Button size="lg" className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 text-lg font-medium">
          Start Cooking!
        </Button>
      </div>
    </section>
  )
}
