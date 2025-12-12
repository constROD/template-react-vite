import { useLayoutsContext } from '@/contexts/layouts';

export function Footer() {
  const layoutsContext = useLayoutsContext();
  const currentYear = new Date().getFullYear();

  if (layoutsContext.hideFooter) return null;

  return (
    <footer className="border-t border-border bg-background py-6">
      <div className="font-mono container mx-auto text-center text-sm text-muted-foreground">
        <span className="text-muted-foreground/50">{'// '}</span>
        &copy; {currentYear} Template React Vite by bossROD. All rights reserved.
      </div>
    </footer>
  );
}
