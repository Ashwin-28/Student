import type { ReactNode } from 'react';
import { AppHeader } from '@/components/layout/app-header';
import { MainNav } from '@/components/layout/main-nav';
import { Sidebar, SidebarContent, SidebarHeader, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-3">
            <Link href="/dashboard" className="flex items-center gap-2 group/logo" aria-label="Academia Home">
                <div className="p-1.5 bg-primary rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold text-white transition-all duration-300 group-data-[collapsible=icon]:-translate-x-12 group-data-[collapsible=icon]:opacity-0">
                    Academia
                </h1>
            </Link>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
      </Sidebar>
      <div className="flex flex-col flex-1">
        <AppHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
