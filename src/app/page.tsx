import { BrainCircuit, BookOpen, CheckSquare } from 'lucide-react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { CurriculumForm } from '@/components/CurriculumForm';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Weave Your Personalized Learning Path
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Enter any topic, and our AI will craft a step-by-step curriculum just for you. Master new skills at your own pace.
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                  <CurriculumForm />
                </div>
              </div>
              <img
                src="https://picsum.photos/600/600"
                width="600"
                height="600"
                alt="Abstract representation of a learning path"
                data-ai-hint="abstract path"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section className="w-full bg-secondary py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A structured, AI-powered journey from novice to expert.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12">
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">1. AI Curriculum</h3>
                <p className="text-sm text-muted-foreground">
                  Our GenAI creates a logical, sequential learning path based on your chosen topic.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">2. Content Modules</h3>
                <p className="text-sm text-muted-foreground">
                  Each step is a digestible module with focused learning materials.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckSquare className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">3. Checkpoint Assessments</h3>
                <p className="text-sm text-muted-foreground">
                  Pass assessments to test your knowledge and unlock the next module.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Path Weaver. All rights reserved.</p>
        <nav className="flex gap-4 sm:ml-auto sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
