"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"

export function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      })

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          setError("Invalid email or password")
        } else {
          setError("Something went wrong. Please try again.")
        }
        return
      }

      if (data.user) {
        // هنا يمكنك تغيير الرابط إلى أي صفحة تريدها
        const redirectUrl = "https://example.com" // ضع هنا الرابط الذي تريد التوجيه إليه
        window.location.href = redirectUrl
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Facebook-style Header */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">facebook</h1>
          <p className="text-2xl text-gray-700">Connect with friends and the world around you on Facebook.</p>
        </div>

        {/* Login Form */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 text-lg border-gray-300"
              />

              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="h-12 text-lg border-gray-300"
              />

              <Button
                type="submit"
                className="w-full h-12 text-lg font-semibold bg-blue-600 hover:bg-blue-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  "Log In"
                )}
              </Button>

              <div className="text-center">
                <Link href="/auth/forgot-password" className="text-blue-600 hover:underline">
                  Forgotten password?
                </Link>
              </div>

              <hr className="my-6" />

              <div className="text-center">
                <Link href="/auth/signup">
                  <Button
                    type="button"
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3"
                    disabled={isLoading}
                  >
                    Create New Account
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-gray-600">
          <p>
            <strong>Create a Page</strong> for a celebrity, brand or business.
          </p>
        </div>
      </div>
    </div>
  )
}
