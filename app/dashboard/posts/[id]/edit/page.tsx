import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/server"
import { BlogPostForm } from "@/components/blog-post-form"

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Fetch the post with its tags
  const { data: post, error: postError } = await supabase
    .from("blog_posts")
    .select(
      `
      *,
      blog_post_tags (tag_id)
    `,
    )
    .eq("id", id)
    .single()

  if (postError || !post) {
    notFound()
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
          <h1 className="text-2xl font-bold">Edit Post</h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <BlogPostForm post={post} categories={categories || []} tags={tags || []} authors={authors || []} isEditing />
        </main>
      </div>
    </div>
  )
}
