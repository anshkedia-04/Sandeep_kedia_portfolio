export interface HeroMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface OperationalPillar {
  id: string;
  code: string;
  category: string;
  organization: string;
  badgeText: string;
  title: string;
  subtitle: string;
  impactMetric: string;
  scopeSummary: string;
  controlsSummary: string;
  highlights: string[];
  tags: string[];
  accent: 'mint' | 'lavender' | 'cyan';
  visualType: 'procurement' | 'store' | 'warehouse' | 'planning';
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface CompetencyGroup {
  code: string;
  title: string;
  iconName: 'layers' | 'users' | 'cpu' | 'fileCheck';
  accent: 'mint' | 'lavender' | 'cyan';
  spanWide?: boolean;
  skills: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const RESUME = {
  name: 'Sandeep Kedia',
  firstName: 'Sandeep',
  lastName: 'Kedia',
  roleTitle: 'Senior Manager – Materials',
  headlineSubtitle: 'Senior Manager – Materials | Procurement | Inventory & Warehouse Management',
  eyebrow: 'SENIOR MANAGER — MATERIALS & SUPPLY CHAIN',
  email: 'sandeepkedia72@yahoo.com',
  phone: '8347886517',
  currentLocation: 'Vadodara, Gujarat',
  profileSummary:
    'Senior Materials Management and Procurement Professional with 33+ years of experience across manufacturing industries, specializing in strategic procurement, inventory control, warehouse management, vendor development, and supply chain operations. Currently serving as Senior Manager – Materials at Orient Bell Limited, with extensive experience managing end-to-end purchase, stores, and warehouse functions. Proven expertise in supplier negotiations, cost optimization, material planning, inventory management, and ensuring uninterrupted manufacturing operations. Experienced in cross-functional coordination, team supervision, and operational efficiency.',
  heroTagline:
    'Senior Manager – Materials | Procurement | Inventory & Warehouse Management — 33+ years ensuring uninterrupted manufacturing operations across leading organizations.',
  heroMetrics: [
    {
      value: '33+',
      label: 'YEARS EXPERIENCE',
      sublabel: 'Manufacturing materials & supply chain',
    },
    {
      value: '3',
      label: 'CORE ORGANIZATIONS',
      sublabel: 'Orient Bell, Somany & Kores India',
    },
    {
      value: '4',
      label: 'COMPETENCY PILLARS',
      sublabel: 'Procurement, Stores, Warehouse & Systems',
    },
  ] as HeroMetric[],
  about: {
    headline: '33+ years powering uninterrupted manufacturing operations.',
    quoteLabel: 'EXECUTIVE MANDATE',
    quote:
      'Specializing in strategic procurement, inventory control, warehouse management, vendor development, and cross-functional coordination for operational efficiency.',
    paragraphs: [
      'Currently serving as Senior Manager – Materials at Orient Bell Limited (Vadodara, Gujarat) since Jan 2011, leading end-to-end materials management operations covering procurement, stores, inventory control, and finished goods warehousing.',
      'Built a 33+ year track record progressing from Store Assistant at Kores India Ltd (1993–1994) and Assistant Manager (Materials) at Somany Ceramics Ltd (1994–2010) to full-lifecycle materials leadership, coordinating seamlessly with production, maintenance, finance, sales, and logistics teams.',
    ],
    quickFacts: [
      { label: 'CURRENT ROLE', value: 'Senior Manager – Materials' },
      { label: 'CURRENT ORGANIZATION', value: 'Orient Bell Limited' },
      { label: 'EXPERIENCE SPAN', value: '33+ Years (1993 – Current)' },
      { label: 'EDUCATION', value: 'B.Sc. — MDU Rohtak (1993)' },
    ],
  },
  operationalPillars: [
    {
      id: 'procurement-sourcing',
      code: 'OPS.01',
      category: 'PROCUREMENT & STRATEGIC SOURCING',
      organization: 'Orient Bell Limited',
      badgeText: 'Jan 2011 – Current',
      title: 'Procurement & Strategic Sourcing',
      subtitle: 'Raw & packing materials, engineering spares, commercial negotiations & AMCs',
      impactMetric: 'Uninterrupted Manufacturing Operations',
      scopeSummary:
        'Oversee procurement of raw materials, packing materials, engineering spares, electrical items, and other operational requirements. Develop and execute material procurement plans aligned with production schedules.',
      controlsSummary:
        'Lead vendor identification, evaluation, development, commercial negotiations, and supplier performance management. Manage annual maintenance contracts, job orders, inward logistics, and supplier-related commercial activities.',
      highlights: [
        'Oversee procurement of raw materials, packing materials, engineering spares, electrical items, and operational requirements',
        'Develop and execute material procurement plans aligned with production schedules for uninterrupted manufacturing',
        'Lead vendor identification, evaluation, development, and commercial negotiations',
        'Manage supplier performance management and supplier-related commercial activities',
        'Administer annual maintenance contracts (AMCs), job orders, and inward logistics',
        'Supervise and guide procurement personnel across operational cycles',
      ],
      tags: [
        'Strategic Procurement',
        'Vendor Development',
        'Supplier Negotiation',
        'Purchase Planning',
        'Contract Management',
        'Cost Optimization',
      ],
      accent: 'mint',
      visualType: 'procurement',
    },
    {
      id: 'materials-inventory',
      code: 'OPS.02',
      category: 'MATERIALS & INVENTORY MANAGEMENT',
      organization: 'Orient Bell Limited',
      badgeText: 'FIFO & GRN Control',
      title: 'Stores & Inventory Control',
      subtitle: 'Min-max planning, FIFO compliance, GRN workflows & physical stock audits',
      impactMetric: 'Disciplined Stock & GRN Accuracy',
      scopeSummary:
        'Lead end-to-end stores and inventory control operations. Manage inventory planning, minimum and maximum stock levels, FIFO practices, GRN processes, and physical stock audits.',
      controlsSummary:
        'Ensure accurate material receipts, GRN processing, material reconciliation, and cross-functional alignment with production, maintenance, and finance teams while guiding stores personnel.',
      highlights: [
        'Manage inventory planning alongside minimum and maximum stock level controls',
        'Enforce FIFO practices across shelf-life and production materials',
        'Oversee Goods Receipt Note (GRN) processes and material reconciliation',
        'Conduct periodic physical stock audits for inventory accuracy',
        'Coordinate with production, maintenance, and finance teams for smooth material flow',
        'Supervise and guide stores personnel on daily receipts and issue workflows',
      ],
      tags: [
        'Materials Planning',
        'Inventory Control',
        'Stock Auditing',
        'FIFO',
        'Min-Max Inventory',
        'GRN Management',
        'Material Reconciliation',
      ],
      accent: 'lavender',
      visualType: 'store',
    },
    {
      id: 'warehouse-supply-chain',
      code: 'OPS.03',
      category: 'WAREHOUSE & SUPPLY CHAIN',
      organization: 'Orient Bell Limited',
      badgeText: 'SKU & Dispatch',
      title: 'Warehouse & Dispatch Operations',
      subtitle: 'Finished goods warehousing, SKU-wise storage, material handling & logistics',
      impactMetric: 'End-to-End Finished Goods Flow',
      scopeSummary:
        'Supervise finished goods warehousing, SKU-wise storage, material handling, and dispatch operations across the plant.',
      controlsSummary:
        'Coordinate across production, sales, and logistics teams to maintain stock accuracy and efficient outbound material flow while supervising warehouse personnel.',
      highlights: [
        'Supervise finished goods warehousing and structured SKU-wise storage',
        'Oversee material handling operations across storage bays',
        'Manage outbound dispatch operations aligned with sales and logistics schedules',
        'Coordinate directly with production, sales, and logistics teams',
        'Maintain finished goods stock accuracy and supervise warehouse personnel',
      ],
      tags: [
        'Warehouse Operations',
        'Logistics Coordination',
        'Dispatch Management',
        'Finished Goods Management',
        'Stock Accuracy',
      ],
      accent: 'cyan',
      visualType: 'warehouse',
    },
    {
      id: 'career-foundation',
      code: 'OPS.04',
      category: 'COST OPTIMIZATION & MIS',
      organization: 'Somany Ceramics & Kores India',
      badgeText: '1993 – 2010',
      title: 'Procurement, Perpetual Stock & MIS',
      subtitle: '17 years building vendor development, stock records, GRNs & regulatory documentation',
      impactMetric: 'Store Assistant → Assistant Manager',
      scopeSummary:
        'Progressively advanced at Somany Ceramics Ltd (1994–2010) managing procurement coordination, material planning, inventory control, and vendor development, following foundational stores experience at Kores India Ltd (1993–1994).',
      controlsSummary:
        'Contributed to procurement cost optimization through supplier negotiations, handled material receipts, GRNs, issue vouchers, perpetual stock records, MIS reporting, Bills, IOMs, MRNs, and Freight issue vouchers.',
      highlights: [
        'Managed procurement coordination, material planning, and inventory control at Somany Ceramics Ltd',
        'Contributed to procurement cost optimization via supplier negotiations and vendor development',
        'Handled material receipts, GRNs, issue vouchers, and perpetual stock records',
        'Prepared management information reports (MIS) supporting planning and operational decisions',
        'Prepared regulatory papers including Bills, Inter-Office Memos (IOM), MRNs, and Freight issue vouchers at Kores India Ltd',
      ],
      tags: [
        'Cost Optimization',
        'Vendor Development',
        'Perpetual Stock Records',
        'MIS Reporting',
        'GRN & MRN',
      ],
      accent: 'mint',
      visualType: 'planning',
    },
  ] as OperationalPillar[],
  experience: [
    {
      id: 'orient-bell',
      company: 'Orient Bell Limited',
      location: 'Vadodara, Gujarat',
      role: 'Senior Manager – Materials',
      period: 'Jan 2011 – Current',
      bullets: [
        'Lead end-to-end materials management operations covering procurement, stores, inventory control, and warehouse management.',
        'Oversee procurement of raw materials, packing materials, engineering spares, electrical items, and other operational requirements.',
        'Develop and execute material procurement plans aligned with production schedules to ensure uninterrupted manufacturing operations.',
        'Lead vendor identification, evaluation, development, commercial negotiations, and supplier performance management.',
        'Manage inventory planning, minimum and maximum stock levels, FIFO practices, GRN processes, and physical stock audits.',
        'Supervise finished goods warehousing, SKU-wise storage, material handling, and dispatch operations.',
        'Coordinate with production, maintenance, finance, sales, and logistics teams for efficient material flow.',
        'Manage annual maintenance contracts, job orders, inward logistics, and supplier-related commercial activities.',
        'Supervise and guide procurement, stores, and warehouse personnel.',
      ],
      tags: [
        'End-to-End Materials Management',
        'Strategic Procurement',
        'Stores & Inventory Control',
        'FIFO & Min-Max',
        'Finished Goods Warehousing',
        'AMCs & Inward Logistics',
      ],
    },
    {
      id: 'somany-ceramics',
      company: 'Somany Ceramics Ltd',
      location: 'Bahadurgarh, Haryana',
      role: 'Store Assistant → Assistant Manager (Materials)',
      period: '1994 – 2010',
      bullets: [
        'Progressively advanced through multiple responsibilities in materials and stores management.',
        'Managed procurement coordination, material planning, inventory control, and vendor development.',
        'Handled material receipts, GRNs, issue vouchers, perpetual stock records, and inventory reporting.',
        'Contributed to procurement cost optimization through supplier negotiations and vendor development.',
        'Prepared management information reports to support material planning and operational decisions.',
      ],
      tags: [
        'Procurement Coordination',
        'Material Planning',
        'Vendor Development',
        'GRNs & Perpetual Stock',
        'Cost Optimization',
        'MIS Reports',
      ],
    },
    {
      id: 'kores-india',
      company: 'Kores India Ltd',
      location: 'South Extn, New Delhi',
      role: 'Store Assistant',
      period: '1993 – 1994',
      bullets: [
        'Maintained stock and managed the receipt and issue of materials.',
        'Prepared various regulatory papers including Bills, Inter-Office Memos (IOM), Material Receipt Notes (MRN), and Freight issue vouchers.',
      ],
      tags: [
        'Stock Maintenance',
        'Material Receipt & Issue',
        'Bills & IOM',
        'MRN & Freight Vouchers',
      ],
    },
  ] as ExperienceItem[],
  education: {
    degree: 'Bachelor of Science (B.Sc.)',
    university: 'Maharishi Dayanand University, Rohtak, Haryana',
    year: '1993',
  },
  crossFunctionalTeams: [
    'Production',
    'Maintenance',
    'Finance',
    'Sales',
    'Logistics',
    'Procurement, Stores & Warehouse Personnel',
  ],
  competencyGroups: [
    {
      code: 'SYS.01',
      title: 'Procurement & Strategic Sourcing',
      iconName: 'layers',
      accent: 'mint',
      spanWide: true,
      skills: [
        'Strategic Procurement',
        'Vendor Development',
        'Supplier Negotiation',
        'Purchase Planning',
        'Contract Management',
        'Cost Optimization',
      ],
    },
    {
      code: 'SYS.02',
      title: 'Materials & Inventory Management',
      iconName: 'fileCheck',
      accent: 'lavender',
      skills: [
        'Materials Planning',
        'Inventory Control',
        'Stock Auditing',
        'FIFO',
        'Min-Max Inventory',
        'GRN Management',
        'Material Reconciliation',
      ],
    },
    {
      code: 'SYS.03',
      title: 'Warehouse & Supply Chain',
      iconName: 'cpu',
      accent: 'cyan',
      skills: [
        'Warehouse Operations',
        'Logistics Coordination',
        'Dispatch Management',
        'Finished Goods Management',
        'Stock Accuracy',
      ],
    },
    {
      code: 'SYS.04',
      title: 'Management & Systems',
      iconName: 'users',
      accent: 'mint',
      spanWide: true,
      skills: [
        'Team Leadership',
        'Cross-functional Coordination',
        'MIS Reporting',
        'ERP Systems',
        'Microsoft Excel',
        'Vendor Performance Management',
      ],
    },
  ] as CompetencyGroup[],
  processSteps: [
    {
      number: '01',
      title: 'Plan & Source',
      description:
        'Develop material procurement plans aligned with production schedules while leading vendor identification, evaluation, and development.',
      deliverables: [
        'Production-Aligned Purchase Plans',
        'Vendor Identification & Evaluation',
        'Cost Optimization Strategy',
      ],
    },
    {
      number: '02',
      title: 'Negotiate & Contract',
      description:
        'Execute commercial negotiations, manage annual maintenance contracts and job orders, oversee inward logistics, and track supplier performance.',
      deliverables: [
        'Commercial Negotiations',
        'AMCs & Job Orders',
        'Supplier Performance Tracking',
      ],
    },
    {
      number: '03',
      title: 'Receive & Audit',
      description:
        'Govern stores and inventory control through min-max stock thresholds, FIFO practices, GRN processes, material reconciliation, and physical stock audits.',
      deliverables: [
        'FIFO & Min-Max Inventory',
        'GRN & Material Reconciliation',
        'Physical Stock Audits',
      ],
    },
    {
      number: '04',
      title: 'Store & Dispatch',
      description:
        'Supervise finished goods warehousing, SKU-wise storage, material handling, and dispatch operations in coordination with sales, production, and logistics.',
      deliverables: [
        'SKU-Wise Finished Goods Storage',
        'Outbound Dispatch Execution',
        'Team Supervision & MIS',
      ],
    },
  ] as ProcessStep[],
};
