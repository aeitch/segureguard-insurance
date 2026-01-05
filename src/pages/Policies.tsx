import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PolicyCard } from '@/components/dashboard/PolicyCard';
import { mockPolicies } from '@/data/mockData';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Shield, CheckCircle, AlertTriangle, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Policy } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const typeFilters = ['all', 'auto', 'property', 'health', 'life'] as const;
const statusFilters = ['all', 'active', 'expired', 'cancelled', 'pending'] as const;

const Policies = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [verificationResult, setVerificationResult] = useState<{
    covered: boolean;
    limit: number;
    deductible: number;
  } | null>(null);

  const filteredPolicies = mockPolicies.filter((policy) => {
    const matchesSearch = 
      policy.policyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || policy.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || policy.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleVerifyCoverage = () => {
    if (selectedPolicy) {
      // Simulate API verification
      setVerificationResult({
        covered: selectedPolicy.status === 'active',
        limit: selectedPolicy.coverage,
        deductible: selectedPolicy.deductible,
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Policy Management</h1>
            <p className="text-muted-foreground mt-1">
              Instant policy verification and coverage lookup
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Shield className="h-4 w-4" />
              Verify Policy
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-4">
          <Card className="bg-success/10 border-success/20">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-success" />
                <div>
                  <p className="text-2xl font-bold">{mockPolicies.filter(p => p.status === 'active').length}</p>
                  <p className="text-sm text-muted-foreground">Active Policies</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-warning/10 border-warning/20">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-8 w-8 text-warning" />
                <div>
                  <p className="text-2xl font-bold">{mockPolicies.filter(p => p.status === 'expired').length}</p>
                  <p className="text-sm text-muted-foreground">Expired</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold">${(mockPolicies.reduce((acc, p) => acc + p.coverage, 0) / 1000000).toFixed(1)}M</p>
                  <p className="text-sm text-muted-foreground">Total Coverage</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-accent/10 border-accent/20">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Zap className="h-8 w-8 text-accent" />
                <div>
                  <p className="text-2xl font-bold">&lt;100ms</p>
                  <p className="text-sm text-muted-foreground">Verification Speed</p>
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
              placeholder="Search policies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {typeFilters.map((type) => (
              <Badge
                key={type}
                variant="outline"
                onClick={() => setTypeFilter(type)}
                className={cn(
                  "cursor-pointer capitalize transition-colors",
                  typeFilter === type && "bg-primary text-primary-foreground border-primary"
                )}
              >
                {type === 'all' ? 'All Types' : type}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {statusFilters.map((status) => (
              <Badge
                key={status}
                variant="outline"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "cursor-pointer capitalize transition-colors",
                  statusFilter === status && "bg-primary text-primary-foreground border-primary"
                )}
              >
                {status === 'all' ? 'All Status' : status}
              </Badge>
            ))}
          </div>
        </div>

        {/* Policies Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPolicies.map((policy) => (
            <PolicyCard 
              key={policy.id} 
              policy={policy}
              onClick={() => {
                setSelectedPolicy(policy);
                setVerificationResult(null);
              }}
            />
          ))}
        </div>

        {/* Policy Detail Dialog */}
        <Dialog open={!!selectedPolicy} onOpenChange={() => {
          setSelectedPolicy(null);
          setVerificationResult(null);
        }}>
          <DialogContent className="max-w-2xl">
            {selectedPolicy && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3">
                    <span className="font-mono">{selectedPolicy.policyNumber}</span>
                    <Badge variant="outline" className="capitalize">
                      {selectedPolicy.status}
                    </Badge>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Customer</p>
                      <p className="font-medium">{selectedPolicy.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-medium capitalize">{selectedPolicy.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Coverage</p>
                      <p className="font-medium">${selectedPolicy.coverage.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Premium</p>
                      <p className="font-medium">${selectedPolicy.premium.toLocaleString()}/year</p>
                    </div>
                  </div>

                  {/* Coverage Details */}
                  <div>
                    <h4 className="font-semibold mb-3">Coverage Details</h4>
                    <div className="space-y-2">
                      {selectedPolicy.coverageDetails.map((detail, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div>
                            <p className="font-medium">{detail.type}</p>
                            <p className="text-xs text-muted-foreground">{detail.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${detail.limit.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">${detail.deductible} deductible</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verification Result */}
                  {verificationResult && (
                    <div className={cn(
                      "rounded-lg border p-4",
                      verificationResult.covered 
                        ? "bg-success/10 border-success/20" 
                        : "bg-destructive/10 border-destructive/20"
                    )}>
                      <div className="flex items-center gap-2 mb-2">
                        {verificationResult.covered ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-destructive" />
                        )}
                        <span className="font-semibold">
                          {verificationResult.covered ? 'Coverage Verified' : 'Not Covered'}
                        </span>
                      </div>
                      {verificationResult.covered && (
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Limit:</span>{' '}
                            <span className="font-medium">${verificationResult.limit.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Deductible:</span>{' '}
                            <span className="font-medium">${verificationResult.deductible.toLocaleString()}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleVerifyCoverage} className="flex-1 gap-2">
                      <Zap className="h-4 w-4" />
                      Verify Coverage
                    </Button>
                    <Button variant="outline" className="flex-1">View Full Policy</Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Policies;
