"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useAuth } from "./auth-context"

interface FavoritesContextType {
  favorites: number[]
  recentRecipes: number[]
  addToFavorites: (recipeId: number) => void
  removeFromFavorites: (recipeId: number) => void
  isFavorite: (recipeId: number) => boolean
  addToRecent: (recipeId: number) => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState<number[]>([])
  const [recentRecipes, setRecentRecipes] = useState<number[]>([])

  // Load user-specific data when user changes
  useEffect(() => {
    if (user) {
      const userFavorites = localStorage.getItem(`favorites_${user.id}`)
      const userRecent = localStorage.getItem(`recent_${user.id}`)

      if (userFavorites) {
        try {
          setFavorites(JSON.parse(userFavorites))
        } catch (error) {
          console.error("Error parsing favorites:", error)
          setFavorites([])
        }
      } else {
        setFavorites([])
      }

      if (userRecent) {
        try {
          setRecentRecipes(JSON.parse(userRecent))
        } catch (error) {
          console.error("Error parsing recent recipes:", error)
          setRecentRecipes([])
        }
      } else {
        setRecentRecipes([])
      }
    } else {
      // Clear data when user logs out
      setFavorites([])
      setRecentRecipes([])
    }
  }, [user])

  const addToFavorites = (recipeId: number) => {
    if (!user) return

    const newFavorites = [...favorites, recipeId]
    setFavorites(newFavorites)
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(newFavorites))
  }

  const removeFromFavorites = (recipeId: number) => {
    if (!user) return

    const newFavorites = favorites.filter((id) => id !== recipeId)
    setFavorites(newFavorites)
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(newFavorites))
  }

  const isFavorite = (recipeId: number) => {
    return favorites.includes(recipeId)
  }

  const addToRecent = (recipeId: number) => {
    if (!user) return

    // Remove if already exists, then add to beginning
    const filtered = recentRecipes.filter((id) => id !== recipeId)
    const newRecent = [recipeId, ...filtered].slice(0, 10) // Keep only last 10
    setRecentRecipes(newRecent)
    localStorage.setItem(`recent_${user.id}`, JSON.stringify(newRecent))
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        recentRecipes,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        addToRecent,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
