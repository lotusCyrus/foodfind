"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Check, Play, Pause, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface Recipe {
  id: number
  title: string
  description: string
  image: string
  cookTime: string
  difficulty: string
  cuisine: string
  rating: number
  servings: number
  ingredients: string[]
  instructions: string[]
  tags: string[]
  calories: number
}

interface CookingModeProps {
  recipe: Recipe
}

export function CookingMode({ recipe }: CookingModeProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedIngredients, setCompletedIngredients] = useState<boolean[]>(
    new Array(recipe.ingredients.length).fill(false),
  )
  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  // Timer functionality
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false)
            // Could add notification sound here
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning, timer])

  const toggleIngredient = (index: number) => {
    const newCompleted = [...completedIngredients]
    newCompleted[index] = !newCompleted[index]
    setCompletedIngredients(newCompleted)
  }

  const nextStep = () => {
    if (currentStep < recipe.instructions.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const startTimer = (minutes: number) => {
    setTimer(minutes * 60)
    setIsTimerRunning(true)
  }

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning)
  }

  const resetTimer = () => {
    setTimer(0)
    setIsTimerRunning(false)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = ((currentStep + 1) / recipe.instructions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href={`/recipe/${recipe.id}`}
              className="flex items-center gap-2 text-violet-600 hover:text-violet-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Exit Cooking Mode</span>
            </Link>
            <div className="text-center">
              <h1 className="font-semibold text-gray-900">{recipe.title}</h1>
              <div className="text-sm text-gray-600">
                Step {currentStep + 1} of {recipe.instructions.length}
              </div>
            </div>
            <div className="w-32">
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ingredients Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h2>
                <div className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <div
                      key={index}
                      className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                        completedIngredients[index] ? "bg-green-50 text-green-800" : "hover:bg-gray-50"
                      }`}
                      onClick={() => toggleIngredient(index)}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 ${
                          completedIngredients[index]
                            ? "bg-green-600 border-green-600"
                            : "border-gray-300 hover:border-violet-400"
                        }`}
                      >
                        {completedIngredients[index] && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className={completedIngredients[index] ? "line-through" : ""}>{ingredient}</span>
                    </div>
                  ))}
                </div>

                {/* Timer Section */}
                <div className="mt-8 pt-6 border-t">
                  <h3 className="font-semibold text-gray-900 mb-4">Timer</h3>
                  <div className="text-center">
                    <div className="text-3xl font-mono font-bold text-violet-600 mb-4">{formatTime(timer)}</div>
                    <div className="flex gap-2 mb-4">
                      <Button size="sm" variant="outline" onClick={() => startTimer(5)}>
                        5m
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => startTimer(10)}>
                        10m
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => startTimer(15)}>
                        15m
                      </Button>
                    </div>
                    <div className="flex gap-2 justify-center">
                      <Button size="sm" onClick={toggleTimer} disabled={timer === 0}>
                        {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <Button size="sm" variant="outline" onClick={resetTimer}>
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Cooking Area */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* Recipe Image */}
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={recipe.image || "/placeholder.svg"}
                  alt={recipe.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Current Step */}
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge className="bg-violet-600 text-white">Step {currentStep + 1}</Badge>
                    <Badge variant="outline">{recipe.difficulty}</Badge>
                  </div>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-xl leading-relaxed text-gray-800">{recipe.instructions[currentStep]}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 bg-transparent"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous Step
                </Button>

                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Progress</div>
                  <div className="text-lg font-semibold text-violet-600">{Math.round(progress)}% Complete</div>
                </div>

                {currentStep === recipe.instructions.length - 1 ? (
                  <Link href={`/recipe/${recipe.id}`}>
                    <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Finish Cooking
                    </Button>
                  </Link>
                ) : (
                  <Button onClick={nextStep} className="bg-violet-600 hover:bg-violet-700 flex items-center gap-2">
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
