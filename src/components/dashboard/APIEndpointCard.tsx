import { cn } from '@/lib/utils';
import { APIEndpoint } from '@/types';
import { ChevronDown, ChevronRight, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface APIEndpointCardProps {
  endpoint: APIEndpoint;
}

const methodConfig = {
  GET: { color: 'bg-success/10 text-success border-success/30' },
  POST: { color: 'bg-primary/10 text-primary border-primary/30' },
  PUT: { color: 'bg-warning/10 text-warning border-warning/30' },
  DELETE: { color: 'bg-destructive/10 text-destructive border-destructive/30' },
  PATCH: { color: 'bg-info/10 text-info border-info/30' },
};

export function APIEndpointCard({ endpoint }: APIEndpointCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const methodStyle = methodConfig[endpoint.method];

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(endpoint.path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      {/* Header - always visible */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "flex items-center gap-3 p-4 cursor-pointer transition-colors",
          "hover:bg-muted/50"
        )}
      >
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}

        <Badge variant="outline" className={cn("font-mono text-xs font-bold", methodStyle.color)}>
          {endpoint.method}
        </Badge>

        <code className="flex-1 font-mono text-sm text-foreground">
          {endpoint.path}
        </code>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 w-8 p-0"
        >
          {copied ? (
            <Check className="h-4 w-4 text-success" />
          ) : (
            <Copy className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="border-t border-border p-4 space-y-4 bg-muted/20">
          <p className="text-sm text-muted-foreground">{endpoint.description}</p>

          {/* Parameters */}
          {endpoint.parameters && endpoint.parameters.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground">Parameters</h4>
              <div className="space-y-2">
                {endpoint.parameters.map((param) => (
                  <div key={param.name} className="flex items-start gap-3 text-sm">
                    <code className="font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {param.name}
                    </code>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                      {param.type}
                    </span>
                    {param.required && (
                      <Badge variant="outline" className="text-xs text-destructive">
                        required
                      </Badge>
                    )}
                    <span className="text-muted-foreground">{param.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Request Body */}
          {endpoint.requestBody && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground">Request Body</h4>
              <pre className="bg-sidebar text-sidebar-foreground p-3 rounded-lg text-xs font-mono overflow-x-auto">
                {JSON.stringify(endpoint.requestBody.example, null, 2)}
              </pre>
            </div>
          )}

          {/* Response */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-foreground">Response</h4>
              <Badge variant="outline" className="text-xs text-success">
                {endpoint.response.statusCode}
              </Badge>
            </div>
            <pre className="bg-sidebar text-sidebar-foreground p-3 rounded-lg text-xs font-mono overflow-x-auto">
              {JSON.stringify(endpoint.response.example, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
