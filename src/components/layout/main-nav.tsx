'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Book, GraduationCap, Lightbulb, Users } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: GraduationCap },
  { href: '/students', label: 'Students', icon: Users },
  { href: '/courses', label: 'Courses', icon: Book },
  { href: '/reports', label: 'Reports', icon: BarChart2 },
  { href: '/learning-plan', label: 'AI Learning Plan', icon: Lightbulb },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href}
            tooltip={link.label}
          >
            <Link href={link.href}>
              <link.icon />
              <span>{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
