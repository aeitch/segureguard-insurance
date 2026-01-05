// Types for SecureGuard Insurance API System

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  customerId: string;
  customerName: string;
  type: 'auto' | 'property' | 'health' | 'life';
  status: 'pending' | 'in_review' | 'approved' | 'denied' | 'paid';
  amount: number;
  filedDate: string;
  lastUpdated: string;
  description: string;
  assignedAgent: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  documents: Document[];
  damageAssessment?: DamageAssessment;
}

export interface Policy {
  id: string;
  policyNumber: string;
  customerId: string;
  customerName: string;
  type: 'auto' | 'property' | 'health' | 'life';
  status: 'active' | 'expired' | 'cancelled' | 'pending';
  premium: number;
  coverage: number;
  startDate: string;
  endDate: string;
  deductible: number;
  coverageDetails: CoverageDetail[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  policies: string[];
  claims: string[];
  riskScore: number;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  url: string;
}

export interface DamageAssessment {
  id: string;
  assessmentDate: string;
  assessor: string;
  estimatedDamage: number;
  severity: 'minor' | 'moderate' | 'severe' | 'total_loss';
  notes: string;
  images: string[];
}

export interface CoverageDetail {
  type: string;
  limit: number;
  deductible: number;
  description: string;
}

export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  description: string;
  category: string;
  parameters?: APIParameter[];
  requestBody?: APIRequestBody;
  response: APIResponse;
}

export interface APIParameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
  location: 'path' | 'query' | 'header';
}

export interface APIRequestBody {
  contentType: string;
  schema: Record<string, unknown>;
  example: Record<string, unknown>;
}

export interface APIResponse {
  statusCode: number;
  description: string;
  schema: Record<string, unknown>;
  example: Record<string, unknown>;
}

export interface MetricData {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  period: string;
}

export interface ChartData {
  name: string;
  value?: number;
  [key: string]: string | number | undefined;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  resource: string;
  resourceId: string;
  status: 'success' | 'failed' | 'pending';
  details?: string;
}
