"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, Info } from "lucide-react"

interface SearchFiltersProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  activeFilter: string
  setActiveFilter: (filter: string) => void
}

export function SearchFilters({ searchTerm, setSearchTerm, activeFilter, setActiveFilter }: SearchFiltersProps) {
  const filters = [
    { id: "all", label: "All Recipes" },
    { id: "quick", label: "Quick & Easy" },
    { id: "healthy", label: "Healthy" },
    { id: "comfort", label: "Comfort Food" },
    { id: "dessert", label: "Desserts" },
  ]

  return (
    <div className="mb-8">
      <div className="bg-violet-50 border border-violet-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-violet-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-violet-900 mb-1">Smart Ingredient Search</h3>
            <p className="text-violet-700 text-sm">
              Search with multiple ingredients you have at home! Just separate them with commas like:
              <span className="font-mono bg-white px-2 py-1 rounded ml-1 mr-1">"rice, chicken, tomatoes"</span>
              or try recipe names like "jollof rice" or cuisine types.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Try: rice, chicken, tomatoes or jollof rice..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-gray-200 focus:border-violet-600 focus:ring-violet-600"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-gray-500" />
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.id)}
              className={
                activeFilter === filter.id
                  ? "bg-violet-600 hover:bg-violet-500 text-white"
                  : "border-gray-200 text-gray-600 hover:border-violet-600 hover:text-violet-600"
              }
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
