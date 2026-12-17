export interface BrochureItem {
  title: string;
  category: string;
  description: string;
  fileUrl: string;
  fileSize: string;
  flaggedNote?: string;
}

export const BROCHURES: BrochureItem[] = [
  {
    title: 'Distributor Management System (DMS)',
    category: 'Sales & Distribution (Daily Orders)',
    description:
      'The Distributor Management System (DMS) is a core capability of Vasista’s Daily Orders platform—giving dairy companies a unified digital solution to manage distributors, dealers, retailers, and field sales executives.',
    fileUrl: '/downloads/Distributor-Management-System-DMS.pdf',
    fileSize: '2.6 MB PDF',
  },
  {
    title: 'Inventory Management Module',
    category: 'Plant Operations (Milkosoft)',
    description:
      'Covers organized storage location setup, detailed product master creation, quality parameter definitions for standards compliance, and structured category tracking for real-time plant inventory reporting.',
    fileUrl: '/downloads/Inventory-Management-Module.pdf',
    fileSize: '2.6 MB PDF',
  },
  {
    title: 'Marketing & Sales Module',
    category: 'Sales & Distribution (Daily Orders)',
    description:
      'Covers SKU and product catalog management, customer profile administration, multi-tier distribution network organization, and configurable regional product pricing strategies.',
    fileUrl: '/downloads/Marketing-Sales.pdf',
    fileSize: '2.6 MB PDF',
  },
  {
    title: 'Vasista 10-Year Anniversary Booklet',
    category: 'Company Milestone (2023)',
    description:
      'Commemorating a decade of dairy supply chain innovation, engineering milestones, client partnerships, and growth across India and international markets.',
    fileUrl: '/downloads/Vasista-10th-year-anniversary-booklet-final.pdf',
    fileSize: '23.6 MB PDF',
  },
];
