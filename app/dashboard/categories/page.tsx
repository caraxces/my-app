import { redirect } from "next/navigation"
import { createClient } from "@/lib/server"
import { CategoriesManager } from "@/components/categories-manager"

export default async function CategoriesPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: categories, error: categoriesError } = await supabase.from("blog_categories").select("*").order("name")

  if (categoriesError) {
    console.error("Error fetching categories:", categoriesError)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-2xl font-bold">Categories</h1>
          </div>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <CategoriesManager categories={categories || []} />
        </main>
      </div>
    </div>
  )
}
