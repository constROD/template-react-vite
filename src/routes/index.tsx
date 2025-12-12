import { Button } from '@/components/ui/button';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Zap } from 'lucide-react';

export const Route = createFileRoute('/')({
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="container mx-auto flex flex-col gap-16 py-20">
      <section className="flex flex-col items-center gap-8 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Template React Vite
          </h1>
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-muted-foreground/60">{'// '}</span>
            Modern. Minimalist. Type-Safe.
          </p>
        </div>

        <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
          A production-ready template with TanStack Router, TypeScript, Tailwind CSS, and shadcn/ui.
          Built for developers who value clarity.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="h-12 px-8">
            <Link to="/sample">
              <span className="font-mono mr-2 text-primary-foreground">$</span>
              Start Building
              <span className="ml-2 animate-pulse">_</span>
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-mono h-12 px-8">
            <a
              href="https://github.com/constROD/template-react-vite"
              target="_blank"
              rel="noreferrer"
            >
              git clone
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
        {/* Panel Card */}
        <div className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/50">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <h3 className="mb-2 text-xl font-semibold text-foreground">Lightning Fast</h3>
          <p className="text-muted-foreground">
            Powered by Vite and optimized for performance. Experience instant HMR and rapid builds.
          </p>
        </div>

        {/* Code Block Card */}
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="font-mono ml-2 text-xs text-muted-foreground">sample-page.tsx</span>
          </div>
          <div className="flex h-full flex-col justify-between p-6">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Sample Integration</h3>
              <p className="mb-6 text-muted-foreground">
                Demonstrates TanStack React Query for efficient data fetching and server actions.
              </p>
            </div>
            <Button
              asChild
              variant="secondary"
              className="font-mono w-full justify-between text-xs"
            >
              <Link to="/sample">
                <span>View Sample</span>
                <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
