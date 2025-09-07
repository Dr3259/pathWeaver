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
                    编织您的个性化学习路径
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    输入任何主题，我们的人工智能将为您量身打造一个循序渐进的课程。按照自己的节奏掌握新技能。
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
                alt="学习路径的抽象表示"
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
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">工作原理</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  一个结构化的、由人工智能驱动的从新手到专家的旅程。
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-3 md:gap-12">
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">1. AI 课程</h3>
                <p className="text-sm text-muted-foreground">
                  我们的生成式人工智能会根据您选择的主题创建一个逻辑清晰、循序渐进的学习路径。
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">2. 内容模块</h3>
                <p className="text-sm text-muted-foreground">
                  每一步都是一个易于理解的模块，包含重点学习材料。
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckSquare className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-lg font-bold">3. 检查点评估</h3>
                <p className="text-sm text-muted-foreground">
                  通过评估来检验您的知识并解锁下一个模块。
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} 路径编织者。保留所有权利。</p>
        <nav className="flex gap-4 sm:ml-auto sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            服务条款
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            隐私
          </Link>
        </nav>
      </footer>
    </div>
  );
}
