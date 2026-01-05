import { cn } from '@/lib/utils';
import { Claim } from '@/types';
import { Badge } from '@/components/ui/badge';
import { FileText, Clock, User, AlertTriangle, CheckCircle, XCircle, DollarSign, Loader2 } from 'lucide-react';

interface ClaimCardProps {
  claim: Claim;
  onClick?: () => void;
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-warning/10 text-warning border-warning/20', icon: Clock },
  in_review: { label: 'In Review', color: 'bg-info/10 text-info border-info/20', icon: Loader2 },
  approved: { label: 'Approved', color: 'bg-success/10 text-success border-success/20', icon: CheckCircle },
  denied: { label: 'Denied', color: 'bg-destructive/10 text-destructive border-destructive/20', icon: XCircle },
  paid: { label: 'Paid', color: 'bg-accent/10 text-accent border-accent/20', icon: DollarSign },
};

const priorityConfig = {
  low: 'bg-muted text-muted-foreground',
  medium: 'bg-info/10 text-info',
  high: 'bg-warning/10 text-warning',
  critical: 'bg-destructive/10 text-destructive',
};

const typeConfig = {
  auto: { label: 'Auto', color: 'bg-primary/10 text-primary' },
  property: { label: 'Property', color: 'bg-accent/10 text-accent' },
  health: { label: 'Health', color: 'bg-info/10 text-info' },
  life: { label: 'Life', color: 'bg-muted text-muted-foreground' },
};

export function ClaimCard({ claim, onClick }: ClaimCardProps) {
  const status = statusConfig[claim.status];
  const StatusIcon = status.icon;
  const priority = priorityConfig[claim.priority];
  const type = typeConfig[claim.type];

  return (
    <div 
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-300",
        "hover:border-primary/50 hover:shadow-lg cursor-pointer"
      )}
    >
      {/* Priority indicator */}
      <div className={cn("absolute left-0 top-0 h-full w-1 rounded-l-xl", priority)} />

      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-foreground">
                {claim.claimNumber}
              </span>
              <Badge variant="outline" className={cn("text-xs", type.color)}>
                {type.label}
              </Badge>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              <span className="text-sm">{claim.customerName}</span>
            </div>
          </div>
          
          <Badge variant="outline" className={cn("flex items-center gap-1.5", status.color)}>
            <StatusIcon className="h-3.5 w-3.5" />
            {status.label}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {claim.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <FileText className="h-3.5 w-3.5" />
              {claim.documents.length} docs
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {new Date(claim.filedDate).toLocaleDateString()}
            </div>
          </div>
          
          <span className="text-lg font-bold text-foreground">
            ${claim.amount.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
    </div>
  );
}
