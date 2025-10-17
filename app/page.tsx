import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">trucmt Blog Admin</h1>
        <p className="text-xl text-muted-foreground">
          Powerful and fast blog management system built with Next.js and Supabase
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Button asChild size="lg">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/auth/login">Login</Link>
          </Button>
        </div>
        <div className="pt-8 text-sm text-muted-foreground">
          <p>© 2025 trucmt. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
