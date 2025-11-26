"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarInitials } from "@/components/ui/avatar"
import { Home, Users, MessageCircle, Bell, Search, Plus, Heart, Share, LogOut, Settings } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface SocialFeedProps {
  user: SupabaseUser
}

export function SocialFeed({ user }: SocialFeedProps) {
  const [postContent, setPostContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    setIsLoading(true)
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const getInitials = (email: string) => {
    return email.substring(0, 2).toUpperCase()
  }

  const getUserName = () => {
    if (user.user_metadata?.full_name) {
      return user.user_metadata.full_name
    }
    return user.email?.split("@")[0] || "User"
  }

  const mockPosts = [
    {
      id: 1,
      author: "John Doe",
      content: "Just had an amazing day at the beach! 🏖️ The weather was perfect and the sunset was incredible.",
      time: "2 hours ago",
      likes: 24,
      comments: 5,
    },
    {
      id: 2,
      author: "Sarah Wilson",
      content:
        "Excited to announce that I just got promoted! Hard work really pays off. Thank you to everyone who supported me along the way! 🎉",
      time: "4 hours ago",
      likes: 67,
      comments: 12,
    },
    {
      id: 3,
      author: "Mike Johnson",
      content:
        "Check out this amazing recipe I tried today. The flavors were incredible and it was surprisingly easy to make!",
      time: "6 hours ago",
      likes: 15,
      comments: 8,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Facebook-style Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-blue-600">facebook</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Search Facebook" className="pl-10 w-64 bg-gray-100 border-none" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="p-2">
              <Home className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Users className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <MessageCircle className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="sm" className="p-2">
              <Bell className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback>
                <AvatarInitials>{getInitials(user.email || "")}</AvatarInitials>
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">{getUserName()}</span>
            <Button variant="ghost" size="sm" onClick={handleSignOut} disabled={isLoading}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar>
                    <AvatarFallback>
                      <AvatarInitials>{getInitials(user.email || "")}</AvatarInitials>
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{getUserName()}</span>
                </div>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-5 h-5 mr-3" />
                    Friends
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <MessageCircle className="w-5 h-5 mr-3" />
                    Messages
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Settings className="w-5 h-5 mr-3" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar>
                    <AvatarFallback>
                      <AvatarInitials>{getInitials(user.email || "")}</AvatarInitials>
                    </AvatarFallback>
                  </Avatar>
                  <Textarea
                    placeholder={`What's on your mind, ${getUserName().split(" ")[0]}?`}
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="flex-1 border-none bg-gray-100 resize-none"
                    rows={3}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-4">
                    <Button variant="ghost" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Photo/Video
                    </Button>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">Post</Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts */}
            {mockPosts.map((post) => (
              <Card key={post.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarFallback>
                        <AvatarInitials>{post.author.substring(0, 2).toUpperCase()}</AvatarInitials>
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{post.author}</p>
                      <p className="text-sm text-gray-500">{post.time}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="mb-4">{post.content}</p>
                  <div className="flex items-center justify-between pt-3 border-t">
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4 mr-2" />
                      Like ({post.likes})
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Comment ({post.comments})
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Suggested Friends</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Alice Smith", "Bob Johnson", "Carol Davis"].map((name) => (
                  <div key={name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>
                          <AvatarInitials>{name.substring(0, 2).toUpperCase()}</AvatarInitials>
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{name}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      Add
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold">Trending</h3>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600">#Technology</p>
                <p className="text-sm text-gray-600">#Travel</p>
                <p className="text-sm text-gray-600">#Photography</p>
                <p className="text-sm text-gray-600">#Food</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
