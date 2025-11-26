import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { SocialFeed } from "@/components/feed/social-feed"

export default async function FeedPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/")
  }

  return <SocialFeed user={user} />
}
