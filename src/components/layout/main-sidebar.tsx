"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Book, GraduationCap, Home, MessageSquare, PlusCircle, Search, Settings, User as UserIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '../ui/badge';
import { mockUsers } from '@/lib/mock-data';

interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    badge?: number;
}

const navItems: NavItem[] = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/search', label: 'Search Resources', icon: Search },
    { href: '/my-resources', label: 'My Resources', icon: Book },
    { href: '/messages', label: 'Messages', icon: MessageSquare, badge: 3 },
    { href: '/list-resource', label: 'List a Resource', icon: PlusCircle },
];

const currentUser = mockUsers[0]; // Mock current user

export function MainSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar>
            <SidebarHeader>
                <Link href="/" className="flex items-center gap-2">
                    <GraduationCap className="w-8 h-8 text-primary" />
                    <h1 className="font-headline text-2xl font-bold text-primary group-data-[collapsible=icon]:hidden">
                        CampusConnect
                    </h1>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.label}>
                             <Link href={item.href} passHref legacyBehavior>
                                <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label}>
                                    <item.icon />
                                    <span>{item.label}</span>
                                    {item.badge && <Badge variant="default" className="ml-auto bg-primary text-primary-foreground group-data-[collapsible=icon]:hidden">{item.badge}</Badge>}
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-sidebar-accent transition-colors duration-200 w-full">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col text-left group-data-[collapsible=icon]:hidden">
                                <span className="text-sm font-medium text-sidebar-foreground">{currentUser.name}</span>
                                <span className="text-xs text-sidebar-foreground/70">j.doe@campus.edu</span>
                            </div>
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="right" align="start" className="w-56">
                        <DropdownMenuItem asChild>
                            <Link href="/profile">
                                <UserIcon className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="mr-2 h-4 w-4" />
                            <span>Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <span>Log out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
