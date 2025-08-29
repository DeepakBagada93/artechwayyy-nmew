import { HeadlineGenerator } from "@/components/admin/HeadlineGenerator";
import { ContentCurator } from "@/components/admin/ContentCurator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Rocket } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <Rocket className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold font-headline text-foreground">
              Admin Dashboard
            </h1>
          </Link>
          <Button variant="outline" asChild>
            <Link href="/">View Site</Link>
          </Button>
        </div>
      </header>
      <main className="container py-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          <ContentCurator />
          <HeadlineGenerator />
        </div>
      </main>
    </div>
  );
}
