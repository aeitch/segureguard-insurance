import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  period?: string;
  icon: LucideIcon;
  iconColor?: string;
}

export function StatCard({ title, value, change, changeType, period, icon: Icon, iconColor = 'text-primary' }: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
      
      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-foreground">{value}</p>
          
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <span className={cn(
                "text-sm font-medium",
                changeType === 'increase' ? 'text-success' : 'text-destructive'
              )}>
                {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
              </span>
              {period && (
                <span className="text-xs text-muted-foreground">{period}</span>
              )}
            </div>
          )}
        </div>
        
        <div className={cn("rounded-lg p-3 bg-primary/10", iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
