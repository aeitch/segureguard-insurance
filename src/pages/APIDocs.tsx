import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { APIEndpointCard } from '@/components/dashboard/APIEndpointCard';
import { mockAPIEndpoints } from '@/data/mockData';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Code2, Server, Lock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

const categories = ['All', 'Claims', 'Policies', 'Assessment', 'Analytics'] as const;

const APIDocs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredEndpoints = mockAPIEndpoints.filter((endpoint) => {
    const matchesSearch = 
      endpoint.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      endpoint.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || endpoint.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const groupedEndpoints = filteredEndpoints.reduce((acc, endpoint) => {
    if (!acc[endpoint.category]) {
      acc[endpoint.category] = [];
    }
    acc[endpoint.category].push(endpoint);
    return acc;
  }, {} as Record<string, typeof mockAPIEndpoints>);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
            <p className="text-muted-foreground mt-1">
              RESTful API endpoints for insurance automation integration
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" className="bg-success/10 text-success border-success/30">
              v1.0.0
            </Badge>
            <Badge variant="outline">
              OpenAPI 3.0
            </Badge>
          </div>
        </div>

        {/* API Info Cards */}
        <div className="grid gap-4 sm:grid-cols-4">
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Server className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Base URL</p>
                  <code className="text-sm font-mono">api.secureguard.io</code>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Lock className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Authentication</p>
                  <code className="text-sm font-mono">Bearer Token</code>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-info/10">
                  <Zap className="h-5 w-5 text-info" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rate Limit</p>
                  <code className="text-sm font-mono">1000 req/hr</code>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Code2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Endpoints</p>
                  <code className="text-sm font-mono">{mockAPIEndpoints.length} available</code>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search endpoints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((category) => (
              <Badge
                key={category}
                variant="outline"
                onClick={() => setCategoryFilter(category)}
                className={cn(
                  "cursor-pointer transition-colors",
                  categoryFilter === category && "bg-primary text-primary-foreground border-primary"
                )}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Authentication Section */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Authentication</h3>
            <p className="text-sm text-muted-foreground mb-3">
              All API requests require authentication using a Bearer token in the Authorization header.
            </p>
            <pre className="bg-sidebar text-sidebar-foreground p-3 rounded-lg text-sm font-mono overflow-x-auto">
{`curl -X GET "https://api.secureguard.io/v1/claims" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
            </pre>
          </CardContent>
        </Card>

        {/* Endpoints by Category */}
        {Object.entries(groupedEndpoints).map(([category, endpoints]) => (
          <div key={category} className="space-y-3">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary" />
              {category}
            </h2>
            <div className="space-y-2">
              {endpoints.map((endpoint, index) => (
                <APIEndpointCard key={`${endpoint.method}-${endpoint.path}-${index}`} endpoint={endpoint} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default APIDocs;
