import { AddSampleForm } from '@/features/sample/_components/add-sample-form';
import { SampleList } from '@/features/sample/_components/sample-list';
import { SampleApiClientProvider } from '@/features/sample/_contexts/sample-api-client';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/sample')({
  component: SamplePage,
});

function SamplePage() {
  return (
    <SampleApiClientProvider>
      <div className="container mx-auto flex flex-col gap-8 py-10">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Sample Integration</h1>
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-muted-foreground/60">{'// '}</span>
            CRUD operations with TanStack Query
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Add Sample - Code Block Card Style */}
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="font-mono ml-2 text-xs text-muted-foreground">
                create-sample.tsx
              </span>
            </div>
            <div className="p-6">
              <div className="mb-6 space-y-1">
                <h2 className="text-lg font-semibold text-foreground">Add New Sample</h2>
                <p className="text-sm text-muted-foreground">
                  Create a new record in the database.
                </p>
              </div>
              <AddSampleForm />
            </div>
          </div>

          {/* Sample List - Panel Style */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="mb-6 space-y-1">
              <h2 className="text-lg font-semibold text-foreground">Current Samples</h2>
              <p className="text-sm text-muted-foreground">Live data fetched from the API.</p>
            </div>
            <SampleList />
          </div>
        </div>
      </div>
    </SampleApiClientProvider>
  );
}
