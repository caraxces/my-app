import { redirect } from "next/navigation"
import { createClient } from "@/lib/server"
import { BlogPostsTable } from "@/components/blog-posts-table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch blog posts with author and category information
  const { data: posts, error: postsError } = await supabase
    .from("blog_posts")
    .select(
      `
      *,
      blog_authors (name, email),
      blog_categories (name, slug)
    `,
    )
    .order("created_at", { ascending: false })

  if (postsError) {
    console.error("Error fetching posts:", postsError)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-2xl font-bold">Blog Posts</h1>
            <Button asChild>
              <Link href="/dashboard/posts/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Post
              </Link>
            </Button>
          </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <BlogPostsTable posts={posts || []} />
        </main>
      </div>
    </div>
  )
}
