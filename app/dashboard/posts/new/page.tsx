import { redirect } from "next/navigation"
import { createClient } from "@/lib/server"
import { BlogPostForm } from "@/components/blog-post-form"

export default async function NewPostPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch categories, tags, and authors for the form
  const [{ data: categories }, { data: tags }, { data: authors }] = await Promise.all([
    supabase.from("blog_categories").select("*").order("name"),
    supabase.from("blog_tags").select("*").order("name"),
    supabase.from("blog_authors").select("*").order("name"),
  ])

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-2xl font-bold">Create New Post</h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <BlogPostForm categories={categories || []} tags={tags || []} authors={authors || []} />
        </main>
      </div>
    </div>
  )
}
