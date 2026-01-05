import { cn } from '@/lib/utils';
import { Policy } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Shield, Calendar, DollarSign, User } from 'lucide-react';

interface PolicyCardProps {
  policy: Policy;
  onClick?: () => void;
}

const statusConfig = {
  active: { label: 'Active', color: 'bg-success/10 text-success border-success/20' },
  expired: { label: 'Expired', color: 'bg-muted text-muted-foreground border-muted' },
  cancelled: { label: 'Cancelled', color: 'bg-destructive/10 text-destructive border-destructive/20' },
  pending: { label: 'Pending', color: 'bg-warning/10 text-warning border-warning/20' },
};

const typeIcons = {
  auto: '🚗',
  property: '🏠',
  health: '🏥',
  life: '💼',
};

export function PolicyCard({ policy, onClick }: PolicyCardProps) {
  const status = statusConfig[policy.status];

  return (
    <div 
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-300",
        "hover:border-primary/50 hover:shadow-lg cursor-pointer"
      )}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">
              {typeIcons[policy.type]}
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-foreground">
                {policy.policyNumber}
              </p>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <User className="h-3.5 w-3.5" />
                <span className="text-sm">{policy.customerName}</span>
              </div>
            </div>
          </div>
          
          <Badge variant="outline" className={cn(status.color)}>
            {status.label}
          </Badge>
        </div>

        {/* Coverage info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Coverage</p>
            <p className="text-lg font-bold text-foreground">
              ${policy.coverage.toLocaleString()}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Premium</p>
            <p className="text-lg font-semibold text-foreground">
              ${policy.premium.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/yr</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Valid until {new Date(policy.endDate).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Shield className="h-3.5 w-3.5" />
            ${policy.deductible.toLocaleString()} deductible
          </div>
        </div>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
    </div>
  );
}
