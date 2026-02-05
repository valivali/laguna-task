import "./styles/App.scss"
import { Toaster } from "react-hot-toast"
import { Routes, Route } from "react-router-dom"

import ErrorBoundary from "@/components/general/ErrorBoundary"
import { ProtectedRoute } from "@/components/general/ProtectedRoute"
import { Home } from "./pages/home/Home"
import { SignIn } from "./pages/SignIn"
import { SignUp } from "./pages/SignUp"
import { Dashboard } from "./pages/dashboard/Dashboard"

function App() {
  return (
    <ErrorBoundary>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in/*" element={<SignIn />} />
        <Route path="/sign-up/*" element={<SignUp />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ErrorBoundary>
  )
}

export default App
