import type { ReactNode } from 'react';
import { ShieldCheck } from 'lucide-react';

export function AuthLayout({
  children,
  title,
  description,
}: {
  children: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 font-body">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <ShieldCheck className="h-14 w-14 text-primary" />
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight font-headline text-foreground">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
