export const LOGO_URL = 'https://i.postimg.cc/rFGwsdG2/Logo.jpg';

export const IMAGES = {
  heroSkyline: '/src/assets/images/hero_engineering_skyline_1796472799490.jpg',
  powerSubstation: '/src/assets/images/banner_power_substation_1796472799471.jpg',
  hvacPlant: '/src/assets/images/banner_hvac_mechanical_1796472801445.jpg',
  bimStructure: '/src/assets/images/service_bim_structure_1796472799524.jpg',
  solarIndustrial: '/src/assets/images/project_solar_industrial_1796472801488.jpg',
  campusHealthcare: '/src/assets/images/project_campus_healthcare_1796472803093.jpg',
} as const;

export const FIRM_DETAILS = {
  name: 'MESCOMM Consulting Engineers Pvt Ltd',
  shortName: 'MESCOMM',
  tagline: 'Reliable Engineering Excellence',
  address:
    'D-13 Al-Hilal Cooperative Housing Society, opposite Askari Park, University Road, Gulshan-e-Iqbal Town, Karachi, Pakistan',
  shortAddress:
    'D-13 Al-Hilal CHS, Opp. Askari Park, University Road, Gulshan-e-Iqbal Town, Karachi',
  established: '09 March 2026',
  pecLicense: 'CONSULT/2813',
  secpCin: '0328691',
  ntn: 'I614282',
  emailPrimary: 'info@mescomm.com',
  emailCeo: 'Khursheed.ali@mescomm.com',
  phoneMobile: '+92 334 5444 640',
  phoneLandline: '+92 21 3492 3032',
  phoneOfficial: '+92-21-334-5444640',
  website: 'www.mescomm.com',
  status: 'Private Limited Company',
  socialHandle: '@Mescomm Consulting Engineers',
  socials: ['LinkedIn', 'Facebook', 'Instagram'],
};

export interface RegistrationItem {
  id: string;
  title: string;
  authority: string;
  registrationLabel: string;
  registrationNumber: string;
  summary: string;
}

export const REGISTRATIONS: RegistrationItem[] = [
  {
    id: 'pec',
    title: 'PEC License',
    authority: 'Pakistan Engineering Council',
    registrationLabel: 'License Number',
    registrationNumber: 'CONSULT/2813',
    summary:
      'Licensed engineering consultancy authorized by the Pakistan Engineering Council to execute multi-disciplinary design, feasibility, and supervision assignments.',
  },
  {
    id: 'secp',
    title: 'SECP Certificate of Incorporation',
    authority: 'Securities & Exchange Commission of Pakistan',
    registrationLabel: 'Corporate Unique Identification No.',
    registrationNumber: '0328691',
    summary:
      'Incorporated as a Private Limited Company on 09 March 2026 under Pakistan corporate regulatory governance.',
  },
  {
    id: 'fbr',
    title: 'Taxpayer Registration (NTN)',
    authority: 'Federal Board of Revenue',
    registrationLabel: 'Registration No.',
    registrationNumber: 'I614282',
    summary:
      'Registered corporate taxpayer compliant with national tax administration and statutory procurement prequalification standards.',
  },
];

export const INTRO_DATA = {
  lead: 'MESCOMM Consulting Engineers Pvt. Ltd. is an independent Engineering & Consultancy firm with capabilities in Mechanical, Electrical, Plumbing, Fire, Communication and Structure design.',
  overview:
    'Headquartered in Karachi, with projects across Pakistan and in international markets, MESCOMM serves the industrial, commercial, residential, healthcare, educational and infrastructure sectors. The firm delivers unbiased, end-to-end engineering solutions, from feasibility studies and detailed design to construction supervision and quality control.',
  independence:
    'Independence is our hallmark. Detached from construction firms, manufacturers or financial institutions, we are devoted solely to representing our clients’ best interests. ‘RELIABLE ENGINEERING EXCELLENCE’ is not just our tagline, it is the essence of who we are.',
  disciplines: [
    'Mechanical',
    'Electrical',
    'Plumbing',
    'Fire Protection',
    'Communication / ELV',
    'Structure',
  ],
  sectorsServed: [
    'Industrial',
    'Commercial',
    'Residential',
    'Health Care',
    'Educational',
    'Infrastructure',
  ],
  recognizedFor: [
    'Quality of design',
    'Standardized design philosophy',
    'Complete engineering solution under one window',
    'Innovative solutions',
    'Optimized vendor solutions',
    'Focus on end-user requirements',
  ],
};

export const FOUNDER_DATA = {
  name: 'Engr. Khursheed Ali',
  role: 'Founder & CEO',
  credentials: 'B.E. Electrical (1998) & M.E. Power Systems (2010), NED University of Engineering & Technology, Karachi',
  experience: '28+ Years of Experience',
  bioParagraphs: [
    'Engr. Khursheed Ali graduated as an Electrical Engineer in 1998 and completed his master’s degree in Power Systems in 2010 from NED University of Engineering & Technology, Karachi. He has more than 28 years of experience in electrical engineering, comprising planning and design of buildings and infrastructure development works such as Medium Voltage, Low Voltage, Street Lighting, Telecommunication systems and substation design.',
    'Engr. Khursheed has expertise in building electrical systems, ELV systems, electrical audits, energy audits, design vetting and value engineering. He has sound experience of project management and construction supervision.',
  ],
  expertise: [
    'Power Distribution Systems',
    'Building Electrical Systems',
    'ELV Systems',
    'BOQ & Engineer’s Estimates',
    'Electrical & Energy Audits',
    'Design Vetting',
    'Value Engineering',
    'Project Management',
    'Construction Supervision',
    'MV / LV Networks',
    'Substation Design',
    'Street Lighting',
    'Telecom',
  ],
  mission: 'Create a sustainable business through the development of people, accountability and excellence.',
};

export interface TeamDepartment {
  id: string;
  department: string;
  leadName: string;
  leadTitle: string;
  leadCredentials: string;
  members: {
    name: string;
    role: string;
    credentials: string;
  }[];
  supportRoles: string[];
}

export const ORG_DEPARTMENTS: TeamDepartment[] = [
  {
    id: 'electrical',
    department: 'Electrical Engineering',
    leadName: 'Aliya Batool',
    leadTitle: 'Electrical Design Engineer',
    leadCredentials: 'Electrical Engineer | 10+ Years Exp.',
    members: [
      {
        name: 'Ahsan Shah',
        role: 'Assistant Design Engineer',
        credentials: 'Electrical Engineer | 01 Year Exp.',
      },
      {
        name: 'Syed Saad Ali',
        role: 'Assistant Design Engineer',
        credentials: 'Electrical Engineer | 01 Year Exp.',
      },
    ],
    supportRoles: ['Design Engineers & CAD Technicians'],
  },
  {
    id: 'it-elv',
    department: 'IT & ELV Systems',
    leadName: 'Engr. Ali Ahmed Siddiqui',
    leadTitle: 'Director – IT & ELV',
    leadCredentials: 'Computer Systems Eng. | 28+ Years Exp.',
    members: [],
    supportRoles: ['Sr. Design Engineer', 'Design Engineer', 'CAD Technician'],
  },
  {
    id: 'mechanical',
    department: 'Mechanical Engineering',
    leadName: 'Ubaid Yousuf',
    leadTitle: 'Principal Engineer – Mechanical',
    leadCredentials: 'Mechanical Engineer | 20+ Years Exp.',
    members: [
      {
        name: 'M. Rafay Khursheed',
        role: 'Design Engineer – Mechanical',
        credentials: 'HVAC, Plumbing & Firefighting',
      },
    ],
    supportRoles: ['Design Engineers & CAD Technicians'],
  },
  {
    id: 'structure-cm',
    department: 'Structure & Construction Management',
    leadName: 'Engr. Muhammad Naeem Khan',
    leadTitle: 'Director – Construction Management',
    leadCredentials: 'Civil Engineer | 28+ Years Exp.',
    members: [
      {
        name: 'Syed Umair Haider',
        role: 'Senior Design Engineer – Structure',
        credentials: 'Civil Engineer | 15+ Years Exp.',
      },
    ],
    supportRoles: [
      'Design Engineers & CAD Technicians',
      'Project Manager',
      'Site Engineers',
      'Site Supervisor',
    ],
  },
];

export const CORPORATE_DIVISIONS = [
  'Business Development Division',
  'Admin & Finance Division',
];

export interface AssociateProfile {
  id: string;
  name: string;
  title: string;
  discipline: string;
  education: string;
  experience: string;
  certifications?: string[];
  bio: string[];
}

export const ASSOCIATES_PROFILES: AssociateProfile[] = [
  {
    id: 'naeem-khan',
    name: 'Engr. Muhammad Naeem Khan',
    title: 'Director – Construction Management',
    discipline: 'Civil & Structural Engineering',
    education: 'B.E. Civil Engineering (1998), NED University of Engineering & Technology, Karachi',
    experience: '28+ Years of Experience',
    bio: [
      'Engr. Muhammad Naeem Khan graduated as a Civil Engineer in 1998 from NED University of Engineering & Technology, Karachi. With over 28 years of extensive experience in Structural Design and Construction Management, he has successfully designed and implemented numerous high-impact projects.',
      'As Director of Construction Management, he oversees integrated operations across the design office and on-site, ensuring the delivery of premium, client-centered engineering services. With 28 years of field experience and specialized expertise in large-scale land development, he has successfully led the infrastructure of several prominent housing societies over the last five years.',
      'A dedicated mentor and trusted advisor, Engr. Naeem combines deep technical insight with a “client-first” philosophy, effectively bridging the gap between complex on-site challenges and high-level design standards for stakeholders.',
    ],
  },
  {
    id: 'ali-ahmed-siddiqui',
    name: 'Engr. Ali Ahmed Siddiqui',
    title: 'Director – IT & ELV',
    discipline: 'IT Infrastructure & Extra Low Voltage Systems',
    education:
      'B.E. Computer Systems (1998), NED University Karachi; Master’s in Computer Networks (2009), Ryerson University, Toronto, Canada',
    experience: '28+ Years of Experience (including 13+ Years in Canada)',
    certifications: ['VMware VCP6-DCV', 'Microsoft MCSE 2003', 'SCCM 2012 (MCTS/70-243)', 'Cisco CCNA'],
    bio: [
      'Engr. Ali Ahmed Siddiqui graduated as a Computer Systems Engineer from NED University of Engineering & Technology, Karachi in 1998. He completed his master’s in Computer Networks from Ryerson University, Toronto, Canada in 2009.',
      'Engr. Ali has more than 28 years of experience in Information Technology, including 13+ years in Canada, managing server infrastructure across multiple platforms (Microsoft Windows, VMware, SCCM and Cisco). He effectively plans, installs, configures and optimizes IT infrastructure to consistently achieve high availability and performance.',
      'He is a certified professional in VMware (VCP6-DCV), Microsoft (MCSE 2003), SCCM 2012 (MCTS/70-243) and Cisco Certified Network Associate (CCNA). As Director of IT & ELV, Engr. Ali oversees the design of data network and Extra Low Voltage systems, leading engineers and CAD technicians in active and passive network design.',
    ],
  },
  {
    id: 'ubaid-yousuf',
    name: 'Ubaid Yousuf',
    title: 'Principal Engineer – Mechanical',
    discipline: 'Mechanical, HVAC, Plumbing & Firefighting',
    education: 'B.E. Mechanical Engineering (2006), NED University of Engineering & Technology, Karachi',
    experience: '20+ Years of Experience',
    bio: [
      'Ubaid Yousuf graduated as a Mechanical Engineer in 2006 from NED University of Engineering & Technology, Karachi. With over 20 years of robust experience, he is a specialist in the design and management of complex building services.',
      'His portfolio includes advanced HVAC, plumbing and firefighting systems for industrial facilities, high-rise buildings, shopping malls, hospitals and universities. He has deep expertise in the preparation of BOQs and detailed Engineer’s Estimates, and has collaborated with Pakistan’s leading consultancy firms and industrial giants, including NESPAK, EA Consulting and GATRON.',
    ],
  },
];

export const VISION_MISSION_VALUES = {
  vision:
    'MESCOMM aims to create a future where our consultancy is recognized for innovative, sustainable, and transformative engineering solutions that contribute to a better world for future generations.',
  mission:
    'At MESCOMM, we combine creativity with technical excellence to deliver tailored, client-centered solutions. Built on a foundation of dependability and trust, our approach creates lasting value in every project. Beyond simply offering support, we actively collaborate with our clients to drive mutual success through a continuous pursuit of excellence.',
  coreValues: [
    {
      index: '01',
      title: 'Integrity',
      description:
        'We uphold the highest standards of integrity and ethical conduct in every project and professional interaction.',
    },
    {
      index: '02',
      title: 'Excellence',
      description:
        'We commit to achieving excellence and technical precision in all facets of our engineering performance.',
    },
    {
      index: '03',
      title: 'Sustainability',
      description:
        'We prioritize environmental conservation by integrating sustainable design and green practices into our core solutions.',
    },
    {
      index: '04',
      title: 'Innovation',
      description:
        'We actively promote creative thinking and the adoption of new technologies to add value to our designs.',
    },
    {
      index: '05',
      title: 'Accountability',
      description:
        'We encourage leadership at all levels, empowering our team while maintaining strict accountability for our outcomes.',
    },
    {
      index: '06',
      title: 'Client Focused',
      description:
        'We recognize our clients as our most valuable assets, prioritizing their vision, well-being, and long-term development.',
    },
    {
      index: '07',
      title: 'Teamwork',
      description:
        'We advocate for a collaborative culture that works in perfect harmony with our collective business objectives.',
    },
    {
      index: '08',
      title: 'Resilience',
      description:
        'We remain agile in an evolving industry, ensuring our engineering solutions are resilient against future challenges and environmental shifts.',
    },
  ],
};

export interface ServiceCategory {
  id: string;
  slug: string;
  routePath: string;
  number: string;
  title: string;
  summary: string;
  bannerImage: string;
  items: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'consultancy',
    slug: 'consultancy',
    routePath: '/services/consultancy',
    number: '01',
    title: 'Consultancy Services',
    summary:
      'Independent feasibility studies, tender documentation, bid scrutiny, safety audits, and full lifecycle project supervision.',
    bannerImage: IMAGES.bimStructure,
    items: [
      'Studies, Reports, Investigations, Surveys',
      'Evaluations, Cost Estimates & Feasibility',
      'Detailed Designs & Drawings',
      'Documentation for Tender, Specifications, Bill of Quantities',
      'Scrutiny & Analysis of Bids',
      'Electrical and Safety Audits',
      'Supervision & Management of Construction Contracts',
      'Quality Control, Testing & Commissioning',
      'Retainer Consultancy',
    ],
  },
  {
    id: 'electrical',
    slug: 'electrical',
    routePath: '/services/electrical',
    number: '02',
    title: 'Electrical Systems',
    summary:
      'Medium and low voltage power distribution, Dialux lighting, standby generation, earthing, lightning protection, and energy audits.',
    bannerImage: IMAGES.powerSubstation,
    items: [
      'Lighting & Power Distribution',
      'Lighting Calculations (Dialux)',
      'Medium Voltage (MV) System',
      'Low Voltage (LV) Systems',
      'Street Lighting System',
      'ELV Systems',
      'Standby Power Systems (Generators & UPS)',
      'Earthing & Lightning Protection',
      'Energy Audits & Energy Efficiency Solutions',
      'Electrical Load Calculations',
      'Electrical Audits',
    ],
  },
  {
    id: 'hvac',
    slug: 'hvac',
    routePath: '/services/hvac',
    number: '03',
    title: 'Heating, Ventilation & Air Conditioning (HVAC) Systems',
    summary:
      'Chilled water plants, VRF/VRV conditioning, stairwell pressurization, smoke extraction, and BMS-HVAC control integration.',
    bannerImage: IMAGES.hvacPlant,
    items: [
      'Chilled Water Systems',
      'VRF / VRV Systems',
      'Split & Package Units',
      'Exhaust & Ventilation Systems',
      'Fresh Air Systems',
      'Building Management Systems (BMS – HVAC Interface)',
      'Lift Well & Stairwell Pressurization',
      'Basement Ventilation',
      'Smoke Extraction System',
    ],
  },
  {
    id: 'plumbing',
    slug: 'plumbing',
    routePath: '/services/plumbing',
    number: '04',
    title: 'Plumbing System',
    summary:
      'Comprehensive wet utilities, RO and wastewater treatment plants, rainwater harvesting, natural gas, steam, and storage systems.',
    bannerImage: IMAGES.hvacPlant,
    items: [
      'Building Plumbing Systems',
      'Water Supply System',
      'Storm Drainage',
      'Sewerage System',
      'Water Filtration & Purification Systems',
      'Wastewater & Sewerage Treatment Plants',
      'Reverse Osmosis (RO) Plants',
      'Natural Gas Distribution',
      'Water Pumps',
      'Rain Water Harvesting',
      'Swimming Pools',
      'Grey Water System',
      'Steam & Condensate System',
      'Compressed Air System',
      'Diesel Storage and Supply System',
      'LPG Air-mix System',
      'Solar System',
      'BESS',
    ],
  },
  {
    id: 'fire',
    slug: 'fire-protection',
    routePath: '/services/fire-protection',
    number: '05',
    title: 'Fire Protection Systems',
    summary:
      'Code-compliant life safety systems including sprinkler networks, hydrants, fire pumps, clean agent suppression, and detection.',
    bannerImage: IMAGES.heroSkyline,
    items: [
      'Fire Detection & Alarm Systems',
      'Fire Hose Reel Systems',
      'Fire Hydrant Systems',
      'Sprinkler & Foam Systems',
      'Fire Pumps & Water Storage',
      'Fire Fighting System Design & Coordination',
      'Clean Agent Fire Suppression',
      'Fire & Life Safety',
    ],
  },
  {
    id: 'mechanical',
    slug: 'mechanical',
    routePath: '/services/mechanical',
    number: '06',
    title: 'Mechanical Systems',
    summary:
      'Industrial and commercial mechanical utilities, pumping stations, LPG/SNGPL piping, and compressed air networks.',
    bannerImage: IMAGES.hvacPlant,
    items: [
      'Mechanical Utilities Design',
      'Pumping Systems',
      'LPG / SNGPL Systems',
      'Compressed Air Systems',
    ],
  },
  {
    id: 'structure',
    slug: 'structure',
    routePath: '/services/structure',
    number: '07',
    title: 'Structure Engineering',
    summary:
      'Seismic structural design, foundation engineering, structural safety assessments, and retrofitting documentation.',
    bannerImage: IMAGES.bimStructure,
    items: [
      'Structural Design & Review',
      'Seismic Analysis & Strengthening',
      'Structural Assessment & Retrofitting',
      'Foundation Design',
      'Structural Drawings & Documentation',
    ],
  },
  {
    id: 'alternate-energy',
    slug: 'alternate-energy',
    routePath: '/services/alternate-energy',
    number: '08',
    title: 'Alternate Energy Systems',
    summary:
      'Solar PV plant engineering, net metering, renewable feasibility assessments, and industrial energy efficiency audits.',
    bannerImage: IMAGES.solarIndustrial,
    items: [
      'Solar PV Systems Design',
      'Energy Audits',
      'Net Metering Solutions',
      'Renewable Energy Assessments',
      'Solar Feasibility Study',
    ],
  },
  {
    id: 'procurement',
    slug: 'procurement',
    routePath: '/services/procurement',
    number: '09',
    title: 'Procurement Services',
    summary:
      'Unbiased vendor prequalification, technical bid comparison, material submittals, and procurement advisory.',
    bannerImage: IMAGES.bimStructure,
    items: [
      'Vendor Evaluation & Prequalification',
      'Material Selection & Approvals',
      'Technical Comparison of Equipment',
      'Assistance During Tendering & Procurement',
    ],
  },
  {
    id: 'vertical-transportation',
    slug: 'vertical-transportation',
    routePath: '/services/vertical-transportation',
    number: '10',
    title: 'Vertical Transportation',
    summary:
      'Traffic analysis, shaft coordination, and technical specifications for elevators, escalators, and travelators.',
    bannerImage: IMAGES.heroSkyline,
    items: ['Elevators', 'Escalators', 'Travelators'],
  },
  {
    id: 'construction-management',
    slug: 'construction-management',
    routePath: '/services/construction-management',
    number: '11',
    title: 'Construction Management',
    summary:
      'Dedicated resident site supervision, QA/QC inspections, schedule control, and multi-contractor coordination.',
    bannerImage: IMAGES.powerSubstation,
    items: [
      'Project Supervision',
      'Quality Assurance',
      'Schedule Monitoring',
      'Contractor Coordination',
    ],
  },
  {
    id: 'bim-modeling',
    slug: 'bim-modeling',
    routePath: '/services/bim-modeling',
    number: '12',
    title: '3D / BIM Modeling',
    summary:
      'Revit MEP & structural BIM modeling, Civil 3D infrastructure design, clash resolution, and EPANET hydraulic modeling.',
    bannerImage: IMAGES.bimStructure,
    items: [
      'Revit Building Modeling',
      'Civil 3D / Infrastructure Modeling',
      'Clash Detection & Resolution',
      'EPANET / Wet Utility Modeling',
    ],
  },
];

export interface InfrastructureProject {
  id: string;
  name: string;
  leadingConsultant: string;
  client: string;
  location: string;
  metricLabel: string;
  metricValue: string;
  scope: string;
}

export const INFRASTRUCTURE_PROJECTS: InfrastructureProject[] = [
  {
    id: 'ghandhara-solar',
    name: 'Ghandhara – Solar Plant',
    leadingConsultant: 'MESCOMM',
    client: 'GECHS Limited',
    location: 'Karachi',
    metricLabel: 'Capacity',
    metricValue: '50 kW',
    scope: 'Solar Design & Supervision',
  },
  {
    id: 'hansa-chs-park',
    name: 'Hansa CHS Park',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Hansa CHS',
    location: 'Karachi',
    metricLabel: 'Area',
    metricValue: '1 Acre',
    scope: 'Park Lighting & Irrigation System',
  },
  {
    id: 'kasib-classic-1',
    name: 'Kasib Classic-1',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Kasib Classic',
    location: 'Karachi',
    metricLabel: 'Area',
    metricValue: '40 Acres',
    scope: 'Wet & Dry Utilities Design',
  },
  {
    id: 'ghandhara-echs',
    name: 'Ghandhara ECHS',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'GECHS Limited',
    location: 'Karachi',
    metricLabel: 'Area',
    metricValue: '40 Acres',
    scope: 'Dry Utilities Design & Supervision',
  },
  {
    id: 'abu-dhabi-palace',
    name: 'Abu Dhabi Palace',
    leadingConsultant: 'Ashfaq Associates',
    client: 'Abu Dhabi Palace',
    location: 'Rahimyar Khan',
    metricLabel: 'Area',
    metricValue: '120 Acres',
    scope: 'Dry Utilities & 8 MW Powerhouse',
  },
  {
    id: 'fujaira-park-uae',
    name: 'Fujaira Park UAE',
    leadingConsultant: 'Ahmed Naqvi',
    client: 'Fujairah',
    location: 'UAE',
    metricLabel: 'Area',
    metricValue: '60 Acres',
    scope: 'Dry & Wet Utilities Design',
  },
  {
    id: 'gwadar-creek-city',
    name: 'Gwadar Creek City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'GCC',
    location: 'Gwadar',
    metricLabel: 'Area',
    metricValue: '110 Acres',
    scope: 'Dry Utilities Design',
  },
  {
    id: 'the-motor-city',
    name: 'The Motor City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'The Motor City',
    location: 'Karachi',
    metricLabel: 'Area',
    metricValue: '75 Acres',
    scope: 'Dry & Wet Utilities Design',
  },
  {
    id: 'pak-china-golf-city',
    name: 'Pak China Golf City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'PCGC',
    location: 'Gwadar',
    metricLabel: 'Area',
    metricValue: '100 Acres',
    scope: 'Dry Utilities Design',
  },
  {
    id: 'pioneer-cement-factory',
    name: 'Pioneer Cement Factory',
    leadingConsultant: 'HFA',
    client: 'Pioneer Cement',
    location: 'Khushab',
    metricLabel: 'Area',
    metricValue: '160 Acres',
    scope: 'Dry Utilities Design',
  },
  {
    id: 'muhammadi-park-society',
    name: 'Muhammadi Park Society',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Bukhari',
    location: 'Karachi',
    metricLabel: 'Area',
    metricValue: '50 Acres',
    scope: 'Design Review of Dry Utilities',
  },
  {
    id: 'the-garden-residency',
    name: 'The Garden Residency',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'The Garden Residency',
    location: 'Nooriabad, Sindh',
    metricLabel: 'Area',
    metricValue: '70 Acres',
    scope: 'Wet & Dry Utilities Design',
  },
];

export interface BuildingProject {
  id: string;
  name: string;
  leadingConsultant: string;
  client: string;
  location: string;
  area: string;
  scope: string;
}

export const BUILDINGS_PROJECTS: BuildingProject[] = [
  {
    id: 'indus-pencil',
    name: 'Indus Pencil Factory',
    leadingConsultant: 'MESCOMM',
    client: 'Deer Pencil',
    location: 'Karachi',
    area: '80,000 Sft.',
    scope: 'HVAC & Electrical Design',
  },
  {
    id: 'metromax-kcip',
    name: 'Metromax KCIP',
    leadingConsultant: 'MESCOMM',
    client: 'Metrotex',
    location: 'Karachi',
    area: '180,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'kala-kola-kcip',
    name: 'Kala Kola Factory KCIP',
    leadingConsultant: 'MESCOMM',
    client: 'Kala Kola',
    location: 'Karachi',
    area: '115,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'matver-warehouse-kcip',
    name: 'Matver Warehouse KCIP',
    leadingConsultant: 'MESCOMM',
    client: 'Matver Industries',
    location: 'Karachi',
    area: '125,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'green-chillers-cold',
    name: 'Green Chillers Cold',
    leadingConsultant: 'MESCOMM',
    client: 'Coldware Industries',
    location: 'Karachi',
    area: '50,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'office-complex-8',
    name: 'Office Complex 8 Nos.',
    leadingConsultant: 'Architect Shariq',
    client: 'Institutional / Commercial Client',
    location: 'Kachmor',
    area: '120,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'hub-salt-factory',
    name: 'HUB Salt Factory',
    leadingConsultant: 'SQA',
    client: 'HUB Salt',
    location: 'Lasbela',
    area: '85,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'hexagonal-financial',
    name: 'Hexagonal Financial',
    leadingConsultant: 'Architect Shariq',
    client: 'HF-Lahore',
    location: 'Lahore',
    area: '100,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'elite-offices-warehouses',
    name: 'Elite Offices & Warehouses',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'MAQ Builders',
    location: 'HUB',
    area: '100,000 Sft.',
    scope: 'MEP Design',
  },
  {
    id: 'tppl-oil-terminal',
    name: 'TPPL Oil Terminal Facility',
    leadingConsultant: 'AI Engineers',
    client: 'TPPL',
    location: 'Shikarpur',
    area: '20,000 Sft.',
    scope: 'Electrical Design',
  },
  {
    id: 'nano-tech-block',
    name: 'Nano Technology Block',
    leadingConsultant: 'MESCOMM',
    client: 'NED',
    location: 'Karachi',
    area: '12,000 Sft.',
    scope: 'Electrical Design',
  },
  {
    id: 'mt-1000-cold-storage',
    name: 'MT-1000 Cold Storage',
    leadingConsultant: 'MESCOMM',
    client: 'Coldware Industries',
    location: 'Karachi',
    area: '70,000 Sft.',
    scope: 'MEP Design',
  },
];

export interface MultiSectorEntry {
  id: string;
  sector: 'Industrial' | 'Education & Public Sector' | 'Health Care & Commercial' | 'Electrical Audit & Design Review' | 'Residential';
  title: string;
  scope: string;
  highlight?: string;
}

export const MULTI_SECTOR_PROJECTS: MultiSectorEntry[] = [
  // Industrial
  {
    id: 'ind-1',
    sector: 'Industrial',
    title: 'MT-1000 Cold Storage, Tando Allahyar',
    scope: 'MEP Design',
  },
  {
    id: 'ind-2',
    sector: 'Industrial',
    title: 'Showroom Building, Hub',
    scope: 'Electrical Design',
  },
  {
    id: 'ind-3',
    sector: 'Industrial',
    title: 'Airlift Warehouse, Korangi, Karachi',
    scope: 'Electrical Design',
  },
  {
    id: 'ind-4',
    sector: 'Industrial',
    title: 'Airlift Warehouse, Maymar Superhighway, Karachi',
    scope: 'Electrical Design',
  },
  {
    id: 'ind-5',
    sector: 'Industrial',
    title: 'TPPL Testing Laboratory, Keamari, Karachi',
    scope: 'MEP Design Services',
  },

  // Education & Public Sector
  {
    id: 'edu-1',
    sector: 'Education & Public Sector',
    title: 'Forman Christian College, Lahore (160 Acres)',
    scope:
      'Infrastructure design of the campus: complete MV, LV, street lighting and telecom systems, including 5 MW powerhouse; MEP and structure design of a ground + two storey academic block.',
    highlight: '160 Acres · 5 MW Powerhouse',
  },
  {
    id: 'edu-2',
    sector: 'Education & Public Sector',
    title: 'Schools under Sindh Secondary Education Improvement Project (ADB)',
    scope: 'MEP design of school buildings in multiple districts of Sindh.',
    highlight: 'ADB Funded Multi-District',
  },
  {
    id: 'edu-3',
    sector: 'Education & Public Sector',
    title: 'Foundation Public School, Gulshan-e-Iqbal',
    scope: 'MEP design of school building including electrical, plumbing and HVAC systems.',
  },
  {
    id: 'edu-4',
    sector: 'Education & Public Sector',
    title: 'Govt. High School – KPHCIP Project',
    scope: 'MEP Design',
  },

  // Health Care & Commercial
  {
    id: 'hc-1',
    sector: 'Health Care & Commercial',
    title: 'Al-Khidmat Medical Center, Dadu',
    scope: 'MEP Design',
  },
  {
    id: 'hc-2',
    sector: 'Health Care & Commercial',
    title: 'Medical Center, Gulshan-e-Iqbal, Karachi',
    scope: 'MEP Design',
  },
  {
    id: 'hc-3',
    sector: 'Health Care & Commercial',
    title: 'Dr. D.K. Riaz Hospital, Tabbat',
    scope: 'MEP Design, HVAC, Plumbing & Electrical',
  },
  {
    id: 'hc-4',
    sector: 'Health Care & Commercial',
    title: 'Jinnah Histopathology Lab',
    scope: 'MEP Design, HVAC, Plumbing & Electrical',
  },

  // Electrical Audit & Design Review
  {
    id: 'aud-1',
    sector: 'Electrical Audit & Design Review',
    title: 'Pakistan State Oil Company Ltd – Oil Terminals',
    scope:
      'Electrical audit of 23 oil terminals across Pakistan, including preparation of power distribution single line diagrams.',
    highlight: '23 Terminals Nationwide',
  },
  {
    id: 'aud-2',
    sector: 'Electrical Audit & Design Review',
    title: 'MYM Textile Industries, Karachi',
    scope: 'Electrical audit of the whole factory, including preparation of as-built drawings.',
  },
  {
    id: 'aud-3',
    sector: 'Electrical Audit & Design Review',
    title: 'Afroze Textile Industries, Gulshan-e-Maymar',
    scope: 'Electrical audit of the whole factory, including preparation of as-built drawings.',
  },
  {
    id: 'aud-4',
    sector: 'Electrical Audit & Design Review',
    title: 'Pearl Fabric, Korangi, Karachi',
    scope: 'Electrical Audit',
  },
  {
    id: 'aud-5',
    sector: 'Electrical Audit & Design Review',
    title: 'Govt. Medical Facilities (94 Nos.), Sindh',
    scope: 'Electrical Audit',
    highlight: '94 Facilities Across Sindh',
  },
  {
    id: 'aud-6',
    sector: 'Electrical Audit & Design Review',
    title: 'FORUM Office Building, Clifton, Karachi',
    scope: 'Electrical Audit',
  },
  {
    id: 'aud-7',
    sector: 'Electrical Audit & Design Review',
    title: 'Airlift Warehouses (03 Sites), Karachi',
    scope: 'Electrical Audit',
  },
  {
    id: 'aud-8',
    sector: 'Electrical Audit & Design Review',
    title: 'Jamia Ghousia Alvia, Sultanabad, Karachi',
    scope: 'Electrical Audit & Solar System Review (20 kW)',
  },
  {
    id: 'aud-9',
    sector: 'Electrical Audit & Design Review',
    title: 'Crest Tower, DHA, Karachi',
    scope: 'Electrical Inspection & LT Panel Audit',
  },
  {
    id: 'aud-10',
    sector: 'Electrical Audit & Design Review',
    title: 'Muhammadi Park Society (50 Acres), Karachi',
    scope: 'Dry Utilities Design Review',
  },
  {
    id: 'aud-11',
    sector: 'Electrical Audit & Design Review',
    title: 'Sahafi Park Housing Scheme (20 Acres), Scheme-33, Karachi',
    scope: 'Dry Utilities Design Review',
  },
  {
    id: 'aud-12',
    sector: 'Electrical Audit & Design Review',
    title: 'Primary Schools (06 Nos.), Haripur Hazara',
    scope: 'Electrical & Plumbing Design Review',
  },
  {
    id: 'aud-13',
    sector: 'Electrical Audit & Design Review',
    title: 'Govt. High School (KPHCIP Project), Karachi',
    scope: 'Electrical & Plumbing Design Review',
  },

  // Residential
  {
    id: 'res-1',
    sector: 'Residential',
    title: 'Hostel Building, Khushab',
    scope: 'Electrical, Mechanical & Plumbing Design',
  },
  {
    id: 'res-2',
    sector: 'Residential',
    title: 'CEO Residence, Khushab',
    scope: 'Electrical, Mechanical & Plumbing Design',
  },
];

export const SECTOR_PROFILES = [
  {
    id: 'industrial',
    name: 'Industrial',
    summary:
      'Cold storage facilities, manufacturing plants, oil terminals, logistics warehouses, and cement factories engineered for uninterrupted operations.',
    keyProjects: ['Metromax KCIP (180,000 Sft.)', 'Pioneer Cement Factory (160 Acres)', 'Indus Pencil Factory'],
    image: IMAGES.solarIndustrial,
  },
  {
    id: 'commercial',
    name: 'Commercial',
    summary:
      'High-rise corporate offices, financial complexes, retail showrooms, and modern multi-storey workspaces optimized for energy performance.',
    keyProjects: ['Office Complex 8 Nos. (120,000 Sft.)', 'Hexagonal Financial Lahore', 'FORUM Office Building Audit'],
    image: IMAGES.heroSkyline,
  },
  {
    id: 'residential',
    name: 'Residential',
    summary:
      'Master-planned housing societies, residential townships, private residences, and institutional hostels with resilient wet and dry utilities.',
    keyProjects: ['Gwadar Creek City (110 Acres)', 'The Garden Residency (70 Acres)', 'CEO Residence & Hostel, Khushab'],
    image: IMAGES.heroSkyline,
  },
  {
    id: 'healthcare',
    name: 'Health Care',
    summary:
      'Hospitals, diagnostic histopathology laboratories, medical centers, and provincial healthcare facility electrical safety audits.',
    keyProjects: ['Dr. D.K. Riaz Hospital, Tabbat', 'Jinnah Histopathology Lab', '94 Govt. Medical Facilities, Sindh'],
    image: IMAGES.campusHealthcare,
  },
  {
    id: 'educational',
    name: 'Educational',
    summary:
      'University campuses, research blocks, and secondary school infrastructure funded by international development agencies.',
    keyProjects: ['Forman Christian College, Lahore (160 Acres)', 'Nano Technology Block, NED', 'ADB Sindh Secondary Schools'],
    image: IMAGES.campusHealthcare,
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    summary:
      'Large-scale urban dry and wet utilities, 5–8 MW powerhouses, MV/LV networks, street lighting, parks, and solar plants across Pakistan and UAE.',
    keyProjects: ['Abu Dhabi Palace (120 Acres, 8 MW)', 'Fujaira Park UAE (60 Acres)', 'Pak China Golf City (100 Acres)'],
    image: IMAGES.powerSubstation,
  },
];
