import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { LoginPage } from "@/components/auth/login-page"

export default async function HomePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/feed")
  }

  return <LoginPage />
}
