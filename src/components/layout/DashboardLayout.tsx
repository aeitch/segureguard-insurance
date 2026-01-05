import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  FileText, 
  Shield, 
  Code2, 
  BarChart3, 
  Settings,
  Bell,
  Search,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User,
  CreditCard,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { toast } from 'sonner';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const notifications = [
  {
    id: 1,
    type: 'claim',
    title: 'High-value claim submitted',
    description: 'Claim CLM-2024-001 ($125,000) requires review',
    time: '2 min ago',
    read: false,
  },
  {
    id: 2,
    type: 'alert',
    title: 'Fraud detection alert',
    description: 'Suspicious pattern detected in claim CLM-2024-089',
    time: '15 min ago',
    read: false,
  },
  {
    id: 3,
    type: 'system',
    title: 'API rate limit warning',
    description: 'Claims API approaching 80% of rate limit',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 4,
    type: 'policy',
    title: 'Policy renewal due',
    description: 'POL-2024-156 expires in 7 days',
    time: '2 hours ago',
    read: true,
  },
  {
    id: 5,
    type: 'claim',
    title: 'Claim approved',
    description: 'CLM-2024-078 has been approved and processed',
    time: '3 hours ago',
    read: true,
  },
];

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/claims', label: 'Claims', icon: FileText },
  { path: '/policies', label: 'Policies', icon: Shield },
  { path: '/api-docs', label: 'API Docs', icon: Code2 },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-sidebar-foreground">SecureGuard</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed(!collapsed)}
              className="h-8 w-8 p-0 text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                    isActive 
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20" 
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Bottom actions */}
          <div className="border-t border-sidebar-border p-3 space-y-1">
            <Link
              to="/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            >
              <Settings className="h-5 w-5 shrink-0" />
              {!collapsed && <span>Settings</span>}
            </Link>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
              <LogOut className="h-5 w-5 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className={cn(
        "flex-1 transition-all duration-300",
        collapsed ? "ml-16" : "ml-64"
      )}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 backdrop-blur px-6">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search claims, policies, customers..."
                className="pl-10 bg-muted/50 border-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                    {notifications.filter(n => !n.read).length}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 bg-popover border border-border" align="end" sideOffset={8}>
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h4 className="font-semibold text-foreground">Notifications</h4>
                  <Badge variant="secondary" className="text-xs">
                    {notifications.filter(n => !n.read).length} new
                  </Badge>
                </div>
                <ScrollArea className="h-[320px]">
                  <div className="divide-y divide-border">
                    {notifications.map((notification) => {
                      const IconComponent = 
                        notification.type === 'alert' ? AlertTriangle :
                        notification.type === 'claim' ? FileText :
                        notification.type === 'system' ? AlertCircle :
                        Shield;
                      
                      const iconColor = 
                        notification.type === 'alert' ? 'text-destructive' :
                        notification.type === 'claim' ? 'text-primary' :
                        notification.type === 'system' ? 'text-warning' :
                        'text-muted-foreground';

                      return (
                        <button
                          key={notification.id}
                          onClick={() => toast.info(`Opening: ${notification.title}`)}
                          className={cn(
                            "w-full flex items-start gap-3 p-4 text-left hover:bg-muted/50 transition-colors",
                            !notification.read && "bg-primary/5"
                          )}
                        >
                          <div className={cn("mt-0.5 shrink-0", iconColor)}>
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className={cn(
                                "text-sm truncate",
                                !notification.read ? "font-semibold text-foreground" : "font-medium text-muted-foreground"
                              )}>
                                {notification.title}
                              </p>
                              {!notification.read && (
                                <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {notification.description}
                            </p>
                            <p className="text-xs text-muted-foreground/70 mt-1">
                              {notification.time}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </ScrollArea>
                <div className="p-3 border-t border-border">
                  <Button 
                    variant="ghost" 
                    className="w-full text-sm"
                    onClick={() => toast.info('View all notifications coming soon')}
                  >
                    View all notifications
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="text-right">
                    <p className="text-sm font-medium">Sarah Mitchell</p>
                    <p className="text-xs text-muted-foreground">Claims Manager</p>
                  </div>
                  <div className="h-9 w-9 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-sm">
                    SM
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" sideOffset={8}>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Sarah Mitchell</p>
                    <p className="text-xs text-muted-foreground">sarah.mitchell@secureguard.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => toast.info('Profile settings coming soon')}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info('Billing portal coming soon')}>
                    <CreditCard className="mr-2 h-4 w-4" />
                    <span>Billing</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => toast.info('Notifications settings coming soon')}>
                    <Bell className="mr-2 h-4 w-4" />
                    <span>Notifications</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info('Help center coming soon')}>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    <span>Help & Support</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => toast.success('Signed out successfully')}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
