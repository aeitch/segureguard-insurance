import { cn } from '@/lib/utils';
import { ActivityLog } from '@/types';
import { CheckCircle, XCircle, Clock, FileText, Upload, Settings, Shield, Zap } from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityLog[];
  className?: string;
}

const actionConfig: Record<string, { icon: typeof CheckCircle; color: string }> = {
  CLAIM_UPDATED: { icon: FileText, color: 'text-info' },
  CLAIM_CREATED: { icon: FileText, color: 'text-success' },
  POLICY_VERIFIED: { icon: Shield, color: 'text-accent' },
  DOCUMENT_UPLOADED: { icon: Upload, color: 'text-primary' },
  DAMAGE_ASSESSMENT: { icon: Zap, color: 'text-warning' },
  API_RATE_LIMIT: { icon: Settings, color: 'text-destructive' },
};

const statusIcon = {
  success: CheckCircle,
  failed: XCircle,
  pending: Clock,
};

export function ActivityFeed({ activities, className }: ActivityFeedProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {activities.map((activity, index) => {
        const config = actionConfig[activity.action] || { icon: FileText, color: 'text-muted-foreground' };
        const ActionIcon = config.icon;
        const StatusIcon = statusIcon[activity.status];
        
        return (
          <div 
            key={activity.id}
            className={cn(
              "group relative flex gap-4 p-3 rounded-lg transition-colors hover:bg-muted/50",
              index !== activities.length - 1 && "border-b border-border/50"
            )}
          >
            {/* Icon */}
            <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted", config.color)}>
              <ActionIcon className="h-4 w-4" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm text-foreground truncate">
                  {activity.action.replace(/_/g, ' ')}
                </span>
                <StatusIcon className={cn(
                  "h-3.5 w-3.5 shrink-0",
                  activity.status === 'success' && 'text-success',
                  activity.status === 'failed' && 'text-destructive',
                  activity.status === 'pending' && 'text-warning'
                )} />
              </div>
              
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {activity.details}
              </p>
              
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span className="font-mono">{activity.resourceId}</span>
                <span>•</span>
                <span>{new Date(activity.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
