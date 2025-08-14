import { Header } from "@/components/header"
import { PersonalizedDashboard } from "@/components/personalized-dashboard"
import { ProtectedRoute } from "@/components/protected-route"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50">
        <Header />
        <PersonalizedDashboard />
      </div>
    </ProtectedRoute>
  )
}
