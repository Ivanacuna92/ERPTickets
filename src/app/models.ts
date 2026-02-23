export interface User {
  id: string;
  name: string;
  role: 'admin' | 'technician' | 'sales' | 'client';
  email: string;
  avatar: string;
  company?: string;
}

export interface Ticket {
  id: string;
  folio: string;
  type: 'poliza' | 'venta' | 'garantia';
  status: string;
  priority: 'alta' | 'media' | 'baja';
  title: string;
  description: string;
  clientId: number;
  clientName: string;
  company: string;
  technicianId: string | null;
  technicianName: string | null;
  createdAt: string;
  updatedAt: string;
  contactPhone: string;
  contactEmail: string;
  equipmentType: string;
  serialNumber: string | null;
  policyNumber: string | null;
  warrantyEndDate?: string;
}

export interface DiagnosisRecord {
  id: string;
  ticketId: string | number;
  technicianId: number;
  findings: string;
  recommendation: string;
  requiresQuotation: boolean;
  estimatedHours: number;
  createdAt: string;
  photos: string[];
}

export interface QuotationItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Quotation {
  id: string;
  ticketId: string | number;
  diagnosisId: number;
  items: QuotationItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pendiente' | 'aprobada' | 'rechazada';
  createdAt: string;
  validUntil: string;
}

export interface ServiceActivity {
  description: string;
  type: 'servicio' | 'capacitacion' | 'instalacion' | 'puesta_en_marcha';
  hours: number;
}

export interface ServiceOrder {
  id: string;
  ticketId: string | number;
  technicianId: number;
  activities: ServiceActivity[];
  clientSignature: string;
  clientSignerName: string;
  clientSignerPosition: string;
  evidencePhotos: string[];
  notes: string;
  completedAt: string;
}

export interface BillingRecord {
  id: string;
  ticketId: string | number;
  serviceOrderId: number;
  invoiceNumber: string;
  concept: string;
  subtotal: number;
  tax: number;
  total: number;
  status: 'pendiente' | 'pagada';
  issuedAt: string;
  paidAt: string | null;
  clientId: number;
  clientName?: string;
  company: string;
  rfc: string;
}

export interface SurveyRecord {
  id: string;
  ticketId: string | number;
  clientId: number;
  overallRating: number;
  timelinessRating: number;
  qualityRating: number;
  communicationRating: number;
  comments: string;
  wouldRecommend: boolean;
  submittedAt: string;
}
