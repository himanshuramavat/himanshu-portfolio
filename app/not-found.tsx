import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/10 dark:bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-primary/5 dark:bg-primary/15 rounded-full blur-3xl" />
      </div>

      <div className="text-center max-w-md">
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-4">
          Error 404
        </p>
        <h1 className="text-7xl sm:text-9xl font-bold text-foreground mb-4 tracking-tight">
          4<span className="text-primary">0</span>4
        </h1>
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
          Page Not Found
        </h2>
        <p className="text-muted-foreground mb-8 text-sm">
          Looks like this page wandered off. Maybe a typo, or it never existed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Home size={16} />
            Back home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border text-foreground text-sm font-medium hover:bg-accent transition-colors"
          >
            <ArrowLeft size={16} />
            Report broken link
          </Link>
        </div>
      </div>
    </section>
  )
}
