import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">Path Weaver</span>
        </Link>
        <nav className="flex flex-1 items-center justify-end space-x-4">
          <Link
            href="/path/Quantum%20Computing"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Example Path
          </Link>
        </nav>
      </div>
    </header>
  );
}
