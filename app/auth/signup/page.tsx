import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { SignupPage } from "@/components/auth/signup-page"

export default async function SignupRoute() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/feed")
  }

  return <SignupPage />
}
