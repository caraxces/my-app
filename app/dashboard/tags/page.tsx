import { redirect } from "next/navigation"
import { createClient } from "@/lib/server"
import { TagsManager } from "@/components/tags-manager"

export default async function TagsPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: tags, error: tagsError } = await supabase.from("blog_tags").select("*").order("name")

  if (tagsError) {
    console.error("Error fetching tags:", tagsError)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-2xl font-bold">Tags</h1>
          </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <TagsManager tags={tags || []} />
        </main>
      </div>
    </div>
  )
}
