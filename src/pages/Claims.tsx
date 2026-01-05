import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ClaimCard } from '@/components/dashboard/ClaimCard';
import { mockClaims } from '@/data/mockData';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Plus, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Claim } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const statusFilters = ['all', 'pending', 'in_review', 'approved', 'denied', 'paid'] as const;
const typeFilters = ['all', 'auto', 'property', 'health', 'life'] as const;

const Claims = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  const filteredClaims = mockClaims.filter((claim) => {
    const matchesSearch = 
      claim.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
    const matchesType = typeFilter === 'all' || claim.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Claims Management</h1>
            <p className="text-muted-foreground mt-1">
              Process and manage insurance claims with automated workflows
            </p>
          </div>
          <Button className="gradient-primary text-white gap-2">
            <Plus className="h-4 w-4" />
            New Claim
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search claims..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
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
                {status === 'all' ? 'All Status' : status.replace('_', ' ')}
              </Badge>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2 flex-wrap">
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
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredClaims.length}</span> claims
          </p>
        </div>

        {/* Claims Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClaims.map((claim) => (
            <ClaimCard 
              key={claim.id} 
              claim={claim} 
              onClick={() => setSelectedClaim(claim)}
            />
          ))}
        </div>

        {filteredClaims.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No claims found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}

        {/* Claim Detail Dialog */}
        <Dialog open={!!selectedClaim} onOpenChange={() => setSelectedClaim(null)}>
          <DialogContent className="max-w-2xl">
            {selectedClaim && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3">
                    <span className="font-mono">{selectedClaim.claimNumber}</span>
                    <Badge variant="outline" className="capitalize">
                      {selectedClaim.status.replace('_', ' ')}
                    </Badge>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Customer</p>
                      <p className="font-medium">{selectedClaim.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-medium capitalize">{selectedClaim.type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Amount</p>
                      <p className="font-medium">${selectedClaim.amount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Filed Date</p>
                      <p className="font-medium">{new Date(selectedClaim.filedDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Description</p>
                    <p className="text-sm">{selectedClaim.description}</p>
                  </div>

                  {selectedClaim.damageAssessment && (
                    <div className="rounded-lg border border-border p-4 bg-muted/50">
                      <h4 className="font-semibold mb-2">AI Damage Assessment</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Severity:</span>{' '}
                          <span className="capitalize font-medium">{selectedClaim.damageAssessment.severity}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Estimated:</span>{' '}
                          <span className="font-medium">${selectedClaim.damageAssessment.estimatedDamage.toLocaleString()}</span>
                        </div>
                      </div>
                      <p className="text-sm mt-2 text-muted-foreground">{selectedClaim.damageAssessment.notes}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4">
                    <Button className="flex-1">Approve Claim</Button>
                    <Button variant="outline" className="flex-1">Request Info</Button>
                    <Button variant="destructive" className="flex-1">Deny</Button>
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

export default Claims;
