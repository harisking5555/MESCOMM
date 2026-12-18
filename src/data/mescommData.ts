export const LOGO_URL = 'https://i.postimg.cc/rFGwsdG2/Logo.jpg';

export const LEADERSHIP_IMAGES = {
  ceo: 'https://i.postimg.cc/4yqPvTht/Photo-of-CEO.jpg',
  naeemKhan:
    'https://i.postimg.cc/Vvpg9cbt/Muhammad-Naeem-Khan-Direction-Construction-Management.jpg',
  aliSiddiqui: 'https://i.postimg.cc/Rhyd1znH/Ali-Ahmed-Siddiqui-Director-IT-ELV.jpg',
  ubaidYousuf:
    'https://i.postimg.cc/Vvpg9cbb/Ubaid-Yousuf-Principal-Engineer-Mechanical.jpg',
} as const;

export const STAFF_PHOTOS = [
  'https://i.postimg.cc/Rhyd1znW/Staff-photos-(1).jpg',
  'https://i.postimg.cc/Bbkp5G1L/Staff-photos-(2).jpg',
  'https://i.postimg.cc/Bbkp5G18/Staff-photos-(3).jpg',
  'https://i.postimg.cc/XqmLK0yB/Staff-photos-(4).jpg',
] as const;

export const CHAR_MINAR_IMAGES = [
  'https://i.postimg.cc/05FDWq8t/Char-Minar-Chawrangi-Renders-images-0.jpg',
  'https://i.postimg.cc/7Zy74MJw/Char-Minar-Chawrangi-Renders-images-1.jpg',
  'https://i.postimg.cc/DyGsRYZ9/Char-Minar-Chawrangi-Renders-images-2.jpg',
  'https://i.postimg.cc/Qdk7d9cF/Char-Minar-Chawrangi-Renders-images-3.jpg',
  'https://i.postimg.cc/hG27VkyQ/Char-Minar-Chawrangi-Renders-images-4.jpg',
];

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
  whatsappNumber: '923345444640',
  website: 'www.mescomm.com',
  status: 'Private Limited Company',
  socialHandle: '@Mescomm Consulting Engineers',
  socials: ['LinkedIn', 'Facebook', 'Instagram'],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${FIRM_DETAILS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function launchWhatsApp(message: string): string {
  const url = buildWhatsAppUrl(message);
  if (typeof document !== 'undefined') {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  return url;
}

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
  role: 'Founder / Chief Executive Officer',
  quote: 'Indeed, Allah loves that when one of you does a job, he perfects it',
  image: LEADERSHIP_IMAGES.ceo,
  credentials:
    'B.E. Electrical (1998) & M.E. Power Systems (2010), NED University of Engineering & Technology, Karachi',
  experience: '28+ Years of Experience',
  bioParagraphs: [
    'Mr. Khursheed Ali began his professional career in 1998 as a Junior Electrical Design Engineer after graduating from NED University of Engineering. He carried his academics while completing his Master’s in Engineering Program in 2010 from NED University of Engineering & Technology, Karachi.',
    'During the start of his career, Mr. Khursheed worked on design, construction and operation & maintenance projects across different sectors of engineering. After an initial 04 years of experience, he travelled to the Kingdom of Saudi Arabia and joined International Centre Company as Project Engineer on a large-scale infrastructure project in Madina Munawwara—executing the EPC Upgradation of Street Lighting System of 18 Main Streets and proving his capabilities in both design and project execution.',
    'In 2005, Mr. Khursheed returned to Pakistan and joined AS Consultant as an Electrical Design Engineer for 2.5 years, followed by roles with KP & Associates and Meinhardt Pakistan. In 2010, Mr. Ali joined Halcrow Pakistan Pvt Ltd as Senior Design Engineer Electrical and rose through Team Lead Electrical to General Manager MEP Design, serving Halcrow for over 15 years—the longest tenure of his career.',
    'In 2026, Mr. Ali founded MESCOMM Consulting Engineers Pvt Ltd as the realization of his dedication to engineering excellence and professional consultancy. Within just one year of inception, MESCOMM has successfully executed multiple landmark mid-to-large-scale infrastructure and building projects, earning strong recognition across clients and industry associates.',
    'Beyond project delivery, Mr. Khursheed has over 28 years of experience planning and designing building and infrastructure systems, and remains deeply committed to mentoring young engineers in teamwork, loyalty, sincerity, and professional integrity.',
  ],
  expertise: [
    'Medium Voltage',
    'Low Voltage',
    'Street Lighting',
    'Telecommunication Systems',
    'Data Networks',
    'Fire Alarm System',
    'CCTV Surveillance',
    'Electrical Audit',
    'Energy Audit',
    'Design Vetting',
    'Value Engineering',
    'ELV Systems',
    'DC Supply',
    'Solar System',
    'BESS',
    'Substations',
    'Standby Power System',
    'UPS',
    'Project Management',
  ],
  mission:
    'Create a sustainable business through the development of people, accountability and excellence.',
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
  image: string;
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
    image: LEADERSHIP_IMAGES.naeemKhan,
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
    image: LEADERSHIP_IMAGES.aliSiddiqui,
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
    image: LEADERSHIP_IMAGES.ubaidYousuf,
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
    bannerImage: STAFF_PHOTOS[0],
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
    bannerImage: CHAR_MINAR_IMAGES[1],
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
    bannerImage: 'https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg',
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
    bannerImage: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-1-2048x1152.jpg',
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
    bannerImage: 'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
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
    bannerImage: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-13-2048x1536.jpg',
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
    bannerImage: STAFF_PHOTOS[1],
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
    bannerImage: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_8-2048x1152.jpg',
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
    bannerImage: STAFF_PHOTOS[2],
    items: [
      'Vendor Evaluation & Prequalification',
      'Material Selection & Approvals',
      'Technical Comparison of Equipment',
      'Assistance During Tendering & Procurement',
    ],
  },
  {
    id: 'construction-management',
    slug: 'construction-management',
    routePath: '/services/construction-management',
    number: '10',
    title: 'Construction Management',
    summary:
      'Dedicated resident site supervision, QA/QC inspections, schedule control, and multi-contractor coordination.',
    bannerImage: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-2.jpeg',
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
    number: '11',
    title: '3D / BIM Modeling',
    summary:
      'Revit MEP & structural BIM modeling, Civil 3D infrastructure design, clash resolution, and EPANET hydraulic modeling.',
    bannerImage: STAFF_PHOTOS[3],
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
  scopeCategory?: string;
  scopeServices?: string[];
  details?: string;
  image?: string;
  gallery?: string[];
}

export const INFRASTRUCTURE_PROJECTS: InfrastructureProject[] = [
  {
    id: 'char-minar-chorangi',
    name: 'Rehabilitation of Char Minar Chorangi',
    leadingConsultant: 'Saba Enterprises (EPC Contractor)',
    client: 'Jinnah Town Karachi',
    location: 'Bahadurabad, Karachi',
    metricLabel: 'Extent',
    metricValue: 'Roundabout + 2 km Road',
    scope: 'MEP System Design (LV, Street/Façade Lighting, EV Stations, Irrigation & BOQ)',
    scopeCategory: 'MEP System Design',
    scopeServices: [
      'Low Voltage Network',
      'Street lighting system',
      'EV Charging stations',
      'Landscape & Façade lighting',
      'Earthing system',
      'Fountains water supply system',
      'Irrigation system for plants',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development comprising complete rehabilitation of the roundabout, parking areas, and 2 km connecting roads. The EPC contractor Saba Enterprises engaged us for the above-mentioned services.',
    image: CHAR_MINAR_IMAGES[0],
    gallery: CHAR_MINAR_IMAGES,
  },
  {
    id: 'kasib-classic-1',
    name: 'Kasib Classic-1',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Kasib Associates',
    location: 'HUB Toll RCD Highway',
    metricLabel: 'Area',
    metricValue: '35 Acre',
    scope: 'Planning & Design of Wet & Dry Utilities, Pump Station & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'Water Supply Network',
      'Storm Water Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development including complete civil & infrastructure buildings and planning of infrastructure within premises. Near the Hub Toll on the RCD Highway, Kasib Classic – 01 covers an area of approximately 35 acres. In planning, the consultant offered adequate Right of Way comprising carriageways, green belts, sidewalks, and medians for different types of planned bungalows. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-1-2048x1152.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-1-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/4-1-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-1-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-2048x1152.jpg',
    ],
  },
  {
    id: 'hybrid-land-dha-city',
    name: '10 Acre Hybrid Land Sector-1 DHA-City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Private Client',
    location: 'M9 Motorway, Karachi',
    metricLabel: 'Area',
    metricValue: '10 Acre',
    scope: 'Planning & Design of Wet & Dry Utilities, Water Pump Station & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'Water Supply Network',
      'Storm Water Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'The project is a private development in DHA City Karachi—a state-of-the-art development of a small residential boundary-wall gated community covering an area of approximately 10 acres. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
  },
  {
    id: 'fcc-lahore-rehab',
    name: 'Rehabilitation of Existing Electrical Network at Forman Christian College Lahore & Central Standby Power System',
    leadingConsultant: 'Halcrow Pakistan Pvt Ltd',
    client: 'Forman Christian College Lahore',
    location: 'Lahore',
    metricLabel: 'Area',
    metricValue: '150 Acre',
    scope: 'Planning & Design of Dry Utilities & 11kV Central Powerhouse',
    scopeCategory: 'Planning & Design of Dry Utilities & Powerhouse',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      '11kV Central Powerhouse',
      'HVAC system for Powerhouse',
      'Firefighting system for Powerhouse',
      'Plumbing system for Powerhouse',
      'BOQ & Costing',
    ],
    details:
      'The project consists of rehabilitation of existing overhead electrical infrastructure works, including transformation of overhead networks into an underground dry utilities system. The project features a central 11kV powerhouse with complete HVAC, firefighting, and plumbing services. The lead consultant Halcrow Pakistan Pvt Ltd engaged us for the above-mentioned services.',
    image: 'https://i.postimg.cc/prrT5hHQ/FC-College-Lahore-(1).jpg',
    gallery: [
      'https://i.postimg.cc/prrT5hHQ/FC-College-Lahore-(1).jpg',
      'https://i.postimg.cc/J00nHDLk/FC-College-Lahore-(2).jpg',
      'https://i.postimg.cc/T11w5L69/FC-College-Lahore-(3).jpg',
      'https://i.postimg.cc/rsHp1VV5/FC-College-Lahore-(4).jpg',
    ],
  },
  {
    id: 'ghandhara-echs',
    name: 'Ghandhara Employees Cooperative Housing Society',
    leadingConsultant: 'Six-Sigma Consult & Client',
    client: 'Ghandhara Employees Cooperative Housing Society',
    location: 'Scheme-33, Karachi',
    metricLabel: 'Area',
    metricValue: '40 Acre',
    scope: 'Utilities Design, 50kW Solar with 100 kWh BESS & Supervision',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'Irrigation System',
      '50kW Solar System with 100 KWH BESS',
      'Park Lighting System',
      'Office',
      'Water Pump Station',
      'BOQ & Costing',
      'Supervision of Utilities installation, testing and commissioning',
    ],
    details:
      'The Ghandhara Employees Cooperative Housing Society is in a prime part of Karachi where gated communities and development are at their peak. The society’s land covers an area of approximately 40 acres. The project is state-of-the-art including development of the complete civil & infrastructure within premises. The lead consultant Six-Sigma Consult and Client engaged us for the above-mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_8-2048x1152.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_8-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_15-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_2-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Final_Gate_Night-5-2048x1153.jpg',
    ],
  },
  {
    id: 'dhoraji-chorangi',
    name: 'Rehabilitation of Dhoraji Chorangi',
    leadingConsultant: 'Saba Enterprises (EPC Contractor)',
    client: 'Jinnah Town Karachi',
    location: 'Dhoraji Colony, Karachi',
    metricLabel: 'Extent',
    metricValue: 'Roundabout + 0.5 km Road',
    scope: 'MEP System Design (LV, Street/Façade Lighting, Fountains, Irrigation & BOQ)',
    scopeCategory: 'MEP System Design',
    scopeServices: [
      'Low Voltage Network',
      'Street lighting system',
      'Landscape & Façade lighting',
      'Earthing system',
      'Fountains water supply system',
      'Irrigation system for plants',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development comprising complete rehabilitation of the roundabout, parking areas, and 0.5 km connecting roads. The EPC contractor Saba Enterprises engaged us for the above-mentioned services.',
    image: 'https://i.postimg.cc/wMrBXqxg/dhoraji-(1).jpg',
    gallery: [
      'https://i.postimg.cc/wMrBXqxg/dhoraji-(1).jpg',
      'https://i.postimg.cc/VvhNqfsw/dhoraji-(2).jpg',
      'https://i.postimg.cc/tJcg3qRj/dhoraji-(3).jpg',
      'https://i.postimg.cc/Y2DjK36j/dhoraji-(4).jpg',
    ],
  },
  {
    id: 'the-garden-residency',
    name: 'The Garden Residency',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'The Garden Residencies',
    location: 'Nooriabad, M9 Motorway',
    metricLabel: 'Area',
    metricValue: '70 Acre',
    scope: 'Planning & Design of Wet & Dry Utilities, Pump Station & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'Water Supply Network',
      'Storm Water Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development including complete civil & infrastructure buildings and planning of infrastructure within premises. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
  },
  {
    id: 'the-motor-city',
    name: 'The Motor City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'The Motor City Development by Shaikhani',
    location: 'Northern Bypass, Karachi',
    metricLabel: 'Area',
    metricValue: '63 Acre',
    scope: 'Planning & Design of Dry Utilities, CCTV & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development including complete civil & infrastructure buildings and planning of infrastructure within premises. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/1-6.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/1-6.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-1.jpeg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-4-2048x1536.jpg',
    ],
  },
  {
    id: 'gwadar-creek-city',
    name: 'Gwadar Creek City',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Foundation Builders & Developers',
    location: 'Gwadar',
    metricLabel: 'Area',
    metricValue: '110 Acre',
    scope: 'Planning & Design of Dry Utilities, CCTV & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'The project is a state-of-the-art development including complete civil & infrastructure buildings and planning of infrastructure within premises. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/h-2048x1152.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/h-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/f-2048x1152.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/g-2048x1152.jpg',
    ],
  },
  {
    id: 'china-pakistan-golf-estate',
    name: 'China Pakistan Golf Estate, Gwadar',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Empire Properties Pvt. Ltd.',
    location: 'Gwadar',
    metricLabel: 'Area',
    metricValue: '155 Acre',
    scope: 'Planning & Design of Dry Utilities, CCTV & BOQ',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'The site is allocated along a primary arterial road near the airport at Gwadar. Infrastructure development has been given high priority by the authority since the artery is the main link to CPEC development. The lead consultant Six-Sigma Consult engaged us for the above-mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/6-2.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/6-2.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-2.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-1.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/7-1.jpg',
    ],
  },
  {
    id: 'international-port-city-gwadar',
    name: 'INTERNATIONAL PORT CITY, GWADAR',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Empire Properties Pvt. Ltd.',
    location: 'Gwadar',
    metricLabel: 'Area',
    metricValue: '90 Acre',
    scope: 'Planning & Design of Utilities',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'Gwadar Creek City (GCC) is 110 acres of commercial development land located at Marine Drive & Padizer Avenue. The GCC is one parcel out of the 600 acres package. The other packages are Gwadar Creek City (Phase-02) & Gwadar Creek Arena. The lead consultant Six-Sigma Consult engaged us for above mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3.jpeg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3.jpeg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-3-2048x1536.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/1-3-2048x1037.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2.jpeg',
    ],
  },
  {
    id: 'pioneer-cement-factory',
    name: 'INFRASTRUCTURE DEVELOPMENT AT PIONEER CEMENT FACTORY',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Pioneer Cement Limited',
    location: 'Khushab, Punjab',
    metricLabel: 'Area',
    metricValue: '150 Acre',
    scope: 'Planning & Design of Utilities',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Medium Voltage Network',
      'Low Voltage Network',
      'Street Lighting System',
      'Telecom & IT Ducting System',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'The project is state-of-the-art Expansion & rehabilitation of the complete Civil & Infrastructure buildings and planning of infrastructure within factory premises. The lead consultant Six-Sigma Consult engaged us for above mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-13-2048x1536.jpg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-13-2048x1536.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-12-2048x1536.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/4-10-2048x1536.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-14-2048x1536.jpg',
    ],
  },
  {
    id: 'development-elite-warehouses',
    name: 'DEVELOPMENT OF ELITE WAREHOUSES',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'MAQ BUILDERS & DEVELOPERS',
    location: 'HUB TOLL, MOUCHKO, KARACHI',
    metricLabel: 'Area',
    metricValue: '08 Acre',
    scope: 'Planning & Design of Utilities',
    scopeCategory: 'Planning & Design of Utilities',
    scopeServices: [
      'Low Voltage Network',
      'Street Lighting System',
      'Top Supervision of Electrical works',
      'CCTV Surveillance System',
      'BOQ & Costing',
    ],
    details:
      'The project is privately-owned facility equipped with state-of-the-art warehousing infrastructure requirements including but not limited to Street lighting, firefighting and CCTV cameras with 24/7 security surveillance and patrolling facility for private consumers. The development has 26 Nos. warehouses (each plot comprising 900-1100 sq.yds.) with RCC foundation structure with Prefabricated engineered buildings insulated with Rockwool. The facility has Office building, Commercial building, Masjid, Dispensary, Mess area and green fields designed in compliance with sound Architectural and engineering standards & requirements. The lead consultant Six-Sigma Consult engaged us for above mentioned services.',
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-2.jpeg',
    gallery: [
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3-2.jpeg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/4-6-2048x1542.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-10-2048x1542.jpg',
      'https://sixsigmaconsult.com/wp-content/uploads/2023/08/6-8-2048x1536.jpg',
    ],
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
  scopeCategory?: string;
  scopeServices?: string[];
  details?: string;
  image?: string;
  gallery?: string[];
}

export const BUILDINGS_PROJECTS: BuildingProject[] = [
  {
    id: 'dk-riaz-memorial-hospital',
    name: 'Dr. D.K RIAZ MEMORIAL HOSPITAL TURBAT',
    leadingConsultant: 'Architect Shariq Qazi',
    client: 'Dr. DK Riaz Memorial',
    location: 'KECH District TURBAT',
    area: '88,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'HVAC system',
      'Medical gases network',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'The project is state-of-the-art building comprising of 02 basement, ground and 8 floors. Building has complete lab, emergency ward, consultants’ clinics and 100 beds capacity for patients. The lead consultant Architect Shariq Qazi engaged us for above mentioned services.',
    image: 'https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg',
    gallery: [
      'https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg',
      'https://i.postimg.cc/FKCxgWD3/2-Dr-D-K-Riaz-Hospital-Turbat-(1).png',
      'https://i.postimg.cc/90Zt2WVz/2-Dr-D-K-Riaz-Hospital-Turbat-(2).jpg',
      'https://i.postimg.cc/0jDdv8xp/2-Dr-D-K-Riaz-Hospital-Turbat-(3).jpg',
    ],
  },
  {
    id: 'jinnah-histopathology-lab',
    name: 'JINNAH HISTOPATHOLOGY LAB',
    leadingConsultant: 'Architect Shariq Qazi',
    client: 'Jinnah Postgraduate Medical Center Hospital Karachi',
    location: 'JPMC Karachi',
    area: '10,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'HVAC system',
      'Water Supply Network',
      'Drainage Network',
      'BOQ & Costing',
    ],
    details:
      'The project is state-of-the-art building comprising of 02 basement, ground and 8 floors. Building has complete lab, emergency ward, consultants’ clinics and 100 beds capacity for patients. The lead consultant Architect Shariq Qazi engaged us for above mentioned services.',
    image: 'https://i.postimg.cc/nhc7RKs1/3-Jinnah-Histopathology-Lab-Karachi-(1).png',
    gallery: [
      'https://i.postimg.cc/nhc7RKs1/3-Jinnah-Histopathology-Lab-Karachi-(1).png',
      'https://i.postimg.cc/CKR8YFs0/3-Jinnah-Histopathology-Lab-Karachi-(2).png',
      'https://i.postimg.cc/x1xmWkMV/3-Jinnah-Histopathology-Lab-Karachi-(3).png',
      'https://i.postimg.cc/Gp4Drcx1/3-Jinnah-Histopathology-Lab-Karachi-(4).png',
    ],
  },
  {
    id: 'metromax-kcip',
    name: 'METROMAX WAREHOUSE/TEXTILE FACTORY',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'Metrotex Pvt Ltd',
    location: 'Korangi Creek Industrial Park, Karachi',
    area: '150,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'HVAC system',
      'Firefighting system',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'The project is one of the state-of-the-art buildings in KCIP, comprising of 01 basement, ground and 3 floors. Building has stitching, cutting, packing and warehousing of export quality clothes. The lead consultant Six-Sigma Consult engaged us for above mentioned services.',
    image: 'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
    gallery: [
      'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
      'https://i.postimg.cc/MHmMtXqb/5-Metromax-Textile-Factory-KCIP-Karachi-(2).jpg',
      'https://i.postimg.cc/L53Yvh2V/5-Metromax-Textile-Factory-KCIP-Karachi-(3).jpg',
    ],
  },
  {
    id: 'kala-kola-factory',
    name: 'KALA KOLA FACTORY',
    leadingConsultant: 'Noor Associates',
    client: 'UTM Pvt Ltd',
    location: 'Korangi Creek Industrial Park, Karachi',
    area: '120,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'KALA KOLA is a very famous brand in Pakistan. This project is one of the state-of-the-art buildings in KCIP, comprising of 01 basement, ground, mezzanine, and 3 floors along with roof. The lead consultant Noor Associates engaged us for above mentioned services.',
    image: 'https://i.postimg.cc/prrT5hHY/Kal-Kola-factory-(1).jpg',
    gallery: [
      'https://i.postimg.cc/prrT5hHY/Kal-Kola-factory-(1).jpg',
      'https://i.postimg.cc/C551nBg4/Kal-Kola-factory-(2).jpg',
    ],
  },
  {
    id: 'indus-pencil-factory',
    name: 'INDUS PENCIL FACTORY',
    leadingConsultant: 'Noor Associates',
    client: 'Deer Pencil Pvt Ltd',
    location: 'Port Qasim Industrial Park, Karachi',
    area: '125,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'Indus Pencil is a sister company of Deer Pencil Pvt Ltd. This project is one of the state-of-the-art buildings in PQIP, comprising of production hall, staff accommodation and office building. The lead consultant Noor Associates engaged us for above mentioned services.',
  },
  {
    id: 'haxogon-financial-tower-lahore',
    name: 'HAXOGON FINANCIAL TOWER LAHORE',
    leadingConsultant: 'Six-Sigma',
    client: 'HFT',
    location: 'Port Qasim Industrial Park, Karachi',
    area: '60,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'Haxagon Financial Tower Lahore is one of the state-of-the-art buildings in Lahore, comprising of multiple offices, staff parking etc. The lead consultant Six-Sigma engaged us for above mentioned services.',
  },
  {
    id: 'hub-salt-factory',
    name: 'HUB SALT FACTORY',
    leadingConsultant: 'Shariq Qazi',
    client: 'HUB Salt',
    location: 'Port Qasim Industrial Park, Karachi',
    area: '60,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'HUB Salt factory is in HUB, comprising of a production building for manufacturing of salt, office building and staff toilet block. The lead consultant Shariq Qazi engaged us for above mentioned services.',
  },
  {
    id: 'nano-technology-building-ned',
    name: 'NANO TECHNOLOGY BUILDING (NED)',
    leadingConsultant: 'Prof. Mohsin Aman',
    client: 'NED University Engineering',
    location: 'NED University Karachi',
    area: '30,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'NANO Technology building is in NED main campus. This is state-of-art building. Prof. Mohsin Aman engaged us for above mentioned services.',
  },
  {
    id: 'elite-offices-warehouses',
    name: 'ELITE OFFICES & WAREHOUSES',
    leadingConsultant: 'Six-Sigma Consult',
    client: 'MAC BUILDERS',
    location: 'HUB RIVER ROAD',
    area: '40,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Low Voltage Network',
      'Internal lighting system',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'Street lighting system',
      'Water Pump Station',
      'BOQ & Costing',
    ],
    details:
      'This consists of multiple offices building and 28 warehouses. This is a unique concept of industrial premises. Where multiple tenants can work together and have one building for their offices. The lead consultant Six-Sigma Consult engaged us for above mentioned services.',
  },
  {
    id: 'green-chillers-cold-warehouse',
    name: 'GREEN CHILLERS COLD WAREHOUSE',
    leadingConsultant: 'Client Direct',
    client: 'Cold Ware Industries',
    location: 'Razzakabad National highway Karachi',
    area: '50,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'External lighting',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Solar provision and coordination',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'BOQ & Costing',
    ],
    details:
      'This is a unique warehouse which is built for storage of meat, vegetable, fish etc for export purpose. We designed complete power system, standby supply, HVAC and plumbing. The Client engaged us for above mentioned services.',
  },
  {
    id: 'mt-1000-cold-warehouse',
    name: 'MT-1000 COLD WAREHOUSE',
    leadingConsultant: 'Client Direct',
    client: 'Cold Ware Industries',
    location: 'Razzakabad National highway Karachi',
    area: '45,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Medium voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'External lighting',
      'Emergency lighting system',
      'Fire Alarm detection system',
      'Data & Telecom System',
      'CCTV Surveillance System',
      'UPS system',
      'Solar provision and coordination',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'BOQ & Costing',
    ],
    details:
      'This is a unique warehouse which is built for storage of meat, vegetable, fish etc for export purpose. We designed complete power system, standby supply, HVAC and plumbing. The Client engaged us for above mentioned services.',
  },
  {
    id: 'sindh-secondary-education-improvement-project',
    name: 'SINDH SECONDARY EDUCATION IMPROVEMENT PROJECT',
    leadingConsultant: 'The Vision Engineers',
    client: 'Sindh Govt & ADB',
    location: 'Multiple districts of Sindh',
    area: 'Average area of one school is approx. 8000 to 10,000 Sq. ft',
    scope: 'Complete MEP system Design',
    scopeCategory: 'Complete MEP system Design',
    scopeServices: [
      'Low Voltage Network',
      'Internal lighting system',
      'External lighting',
      'Emergency lighting system',
      'Data & Telecom System',
      'UPS system',
      'Solar provision and coordination',
      'Earthing and lightning protection',
      'Firefighting system',
      'HVAC System',
      'Water Supply Network',
      'Drainage Network',
      'BOQ & Costing',
    ],
    details:
      'This project consists of 250 schools, are being constructed in different districts of Sindh. The schools state-of-art facilities. The lead consultant the vision Engineers engaged us for above mentioned services.',
  },
  {
    id: 'crown-grains-flour-mill',
    name: 'CROWN GRAINS FLOUR MILL',
    leadingConsultant: 'Client Direct',
    client: 'Sukker Grain Flour Mill',
    location: 'Port Qasim Industrial Park Karachi',
    area: '40,000 Sq. ft',
    scope: 'Electrical system Design',
    scopeCategory: 'Electrical system Design',
    scopeServices: [
      'Medium Voltage Substation',
      'Low Voltage Network',
      'Internal lighting system',
      'External lighting',
      'Emergency lighting system',
      'Data & Telecom System',
      'UPS system',
      'Solar provision and coordination',
      'Earthing and lightning protection',
      'BOQ & Costing',
    ],
    details:
      'This project consists of multiple buildings consists of office, Masjid, staff residence, Mill, go down, reception building etc. The Client directly engaged us for above mentioned services.',
  },
];

/* ============================================================================
 * CLIENT-SPECIFIED HIERARCHIES (WHO WE ARE, SECTORS, SERVICES, AWARDS, CAREER)
 * ==========================================================================*/

export interface ClientSectorItem {
  id: string;
  group: 'Infrastructure' | 'Building';
  name: string;
  routePath: string;
  tagline: string;
  summary: string;
  capabilities: string[];
  featuredProjects: string[];
  image: string;
}

export const CLIENT_SECTORS: ClientSectorItem[] = [
  // INFRASTRUCTURE GROUP
  {
    id: 'urban-development',
    group: 'Infrastructure',
    name: 'Urban Development',
    routePath: '/sectors/urban-development',
    tagline: 'Master-Planned Townships & Utility Corridors',
    summary:
      'Integrated wet and dry utility infrastructure, MV/LV power distribution, street lighting, roundabout rehabilitations, and telecom planning for housing societies and cities.',
    capabilities: [
      'Masterplan Dry & Wet Utility Design',
      'MV / LV Underground Distribution Networks',
      'Street, Landscape & Façade Lighting & EV Stations',
      'EPANET Water Supply, Storm Water & Drainage',
    ],
    featuredProjects: [
      'China Pakistan Golf Estate, Gwadar (155 Acre)',
      'Gwadar Creek City (110 Acre) & International Port City (90 Acre)',
      'The Motor City, Northern Bypass Karachi (63 Acre)',
      'Rehabilitation of Char Minar & Dhoraji Chorangi',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/6-2.jpg',
  },
  {
    id: 'public-health',
    group: 'Infrastructure',
    name: 'Public Health',
    routePath: '/sectors/public-health',
    tagline: 'Clean Water, Sanitation & Pump Stations',
    summary:
      'Resilient water supply networks, stormwater drainage, sewerage networks, and water pump stations safeguarding public health.',
    capabilities: [
      'Water Supply & Filtration Systems',
      'Water Pump Stations & Treatment Plants',
      'Storm Water & Drainage Networks',
      'Fountains Water Supply & Plant Irrigation',
    ],
    featuredProjects: [
      'Kasib Classic-1, HUB Toll RCD Highway (35 Acre)',
      'The Garden Residency, Nooriabad (70 Acre)',
      '10 Acre Hybrid Land Sector-1 DHA-City',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/5-1-2048x1152.jpg',
  },
  {
    id: 'communal',
    group: 'Infrastructure',
    name: 'Communal',
    routePath: '/sectors/communal',
    tagline: 'Civic, Campus & Community Infrastructure',
    summary:
      'Reliable utilities, 50kW solar with 100 kWh BESS microgrids, roundabout rehabilitations, and MEP infrastructure supporting civic squares and communities.',
    capabilities: [
      'Community Powerhouse & Substation Design',
      'Solar PV & 100 kWh BESS Integration',
      'Urban Roundabout MEP & EV Charging',
      'Utility Installation Supervision & Commissioning',
    ],
    featuredProjects: [
      'Ghandhara Employees Cooperative Housing Society (40 Acre)',
      'Rehabilitation of Char Minar Chorangi (2 km Road)',
      'Rehabilitation of Dhoraji Chorangi (0.5 km Road)',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/Slides_8-2048x1152.jpg',
  },
  {
    id: 'amusement-parks',
    group: 'Infrastructure',
    name: 'Amusement / Parks',
    routePath: '/sectors/amusement-parks',
    tagline: 'Recreational Landscapes & Park Utilities',
    summary:
      'Specialized outdoor landscape & façade lighting, fountains water supply, automated irrigation networks, and park utilities.',
    capabilities: [
      'Park, Landscape & Façade Lighting (Dialux)',
      'Automated Irrigation & Fountains Water Supply',
      'Outdoor Power & ELV Surveillance',
      'Water Features & Civic Landscaping Utilities',
    ],
    featuredProjects: [
      'Rehabilitation of Char Minar Chorangi (Fountains & Irrigation)',
      'Rehabilitation of Dhoraji Chorangi (Landscape & Fountains)',
      'Ghandhara ECHS (Park Lighting & Irrigation System)',
    ],
    image: CHAR_MINAR_IMAGES[0],
  },

  // BUILDING GROUP
  {
    id: 'offices',
    group: 'Building',
    name: 'Offices',
    routePath: '/sectors/offices',
    tagline: 'Corporate Headquarters & Administrative Blocks',
    summary:
      'Energy-optimized HVAC, internal/emergency lighting, structured IT/ELV cabling, and fire life-safety engineering for office complexes.',
    capabilities: [
      'VRF / VRV & Chilled Water HVAC Systems',
      'Structured Data Networks & ELV Systems',
      'Fire Detection, Suppression & Life Safety',
      'UPS, Earthing & Power Distribution',
    ],
    featuredProjects: [
      'Haxogon Financial Tower Lahore (60,000 Sq. ft)',
      'Elite Offices & Warehouses, Hub River Road (40,000 Sq. ft)',
      'Development of Elite Warehouses (Office & Commercial Buildings)',
      'Metromax Warehouse/Textile Factory (KCIP Administrative Floors)',
    ],
    image: STAFF_PHOTOS[0],
  },
  {
    id: 'retails-commercials',
    group: 'Building',
    name: 'Retails / Commercials',
    routePath: '/sectors/retails-commercials',
    tagline: 'Commercial Complexes, Factories & Warehousing',
    summary:
      'High-availability MV substations, Rockwool pre-engineered warehouse infrastructure, cold storage, firefighting systems, and export textile factory MEP.',
    capabilities: [
      'MV Substations, LV Networks & Emergency Lighting',
      'Standby Generators, Solar Provision & UPS Systems',
      'Industrial Factories, Cold Storage & Warehouse Utilities',
      'Firefighting, Fire Alarm & Sprinkler Systems',
    ],
    featuredProjects: [
      'Metromax Warehouse/Textile Factory, KCIP (150,000 Sq. ft)',
      'Kala Kola Factory, KCIP (120,000 Sq. ft) & Indus Pencil Factory (125,000 Sq. ft)',
      'Green Chillers (50,000 Sq. ft) & MT-1000 Cold Warehouses (45,000 Sq. ft)',
      'Hub Salt Factory (60,000 Sq. ft) & Crown Grains Flour Mill (40,000 Sq. ft)',
    ],
    image: 'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
  },
  {
    id: 'mixed-use-developments',
    group: 'Building',
    name: 'Mixed Use Developments',
    routePath: '/sectors/mixed-use-developments',
    tagline: 'Integrated Multi-Purpose Urban Parcels',
    summary:
      'Coordinated MEP, dry & wet utilities, and 3D BIM clash-free engineering uniting commercial, retail, civic, and residential zones.',
    capabilities: [
      'Multi-Zone HVAC & BMS Integration',
      '3D Revit BIM Clash Detection & Resolution',
      'Shared Powerhouse & Utility Planning',
      'BOQ & Cost Estimation',
    ],
    featuredProjects: [
      'International Port City, Gwadar (90 Acre)',
      'The Motor City, Northern Bypass Karachi (63 Acre)',
      'Gwadar Creek City (110 Acre)',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/3.jpeg',
  },
  {
    id: 'education',
    group: 'Building',
    name: 'Education',
    routePath: '/sectors/education',
    tagline: 'Universities, Research Campuses & Institutions',
    summary:
      'Complete campus electrical network rehabilitation, overhead-to-underground dry utilities transformation, university research buildings, and 250-school Sindh education MEP.',
    capabilities: [
      'Overhead-to-Underground MV/LV Conversion & 11kV Powerhouse',
      'Powerhouse HVAC, Firefighting & Plumbing',
      'Campus Street Lighting, Solar Provision & Telecom Ducting',
      'BOQ & Engineering Costing',
    ],
    featuredProjects: [
      'Forman Christian College Lahore Network Rehabilitation (150 Acre)',
      'Nano Technology Building, NED University Karachi (30,000 Sq. ft)',
      'Sindh Secondary Education Improvement Project (250 Schools · ADB)',
      'Jinnah Histopathology Lab Diagnostic Teaching Facility (10,000 Sq. ft)',
    ],
    image: 'https://i.postimg.cc/prrT5hHQ/FC-College-Lahore-(1).jpg',
  },
  {
    id: 'residential',
    group: 'Building',
    name: 'Residential',
    routePath: '/sectors/residential',
    tagline: 'Gated Communities & Master-Planned Housing Societies',
    summary:
      'Safe, energy-efficient electrical, lighting, telecom, solar BESS, water supply, stormwater, and drainage networks for gated residential townships.',
    capabilities: [
      'Residential Wet & Dry Utilities Design',
      '50kW Solar PV & 100 kWh BESS Solutions',
      'Water Pump Stations, Storm Water & Drainage',
      'CCTV Surveillance & Park Lighting',
    ],
    featuredProjects: [
      'Kasib Classic-1, HUB Toll RCD Highway (35 Acre)',
      '10 Acre Hybrid Land Sector-1 DHA-City (10 Acre)',
      'Ghandhara ECHS, Scheme-33 Karachi (40 Acre)',
      'The Garden Residency, Nooriabad (70 Acre)',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/1-6.jpg',
  },
  {
    id: 'hospital-healthcare',
    group: 'Building',
    name: 'Hospital & Healthcare',
    routePath: '/sectors/hospital-healthcare',
    tagline: 'Multi-Storey Hospitals, Clinics & Histopathology Labs',
    summary:
      'Critical-care power continuity, MV substations, UPS, medical gases networks, sterile HVAC filtration, and laboratory life-safety MEP.',
    capabilities: [
      'MV Substations, UPS & Emergency Lighting',
      'Medical Gases Network & Hospital HVAC',
      'Histopathology Lab MEP & Fire Alarm Systems',
      'Water Supply, Drainage & Pump Stations',
    ],
    featuredProjects: [
      'Dr. D.K Riaz Memorial Hospital Turbat (88,000 Sq. ft · 100 Beds)',
      'Jinnah Histopathology Lab, JPMC Karachi (10,000 Sq. ft)',
    ],
    image: 'https://i.postimg.cc/KzdrCKXc/2-Dr-D-K-Riaz-Hospital-Turbat-(1).jpg',
  },
  {
    id: 'high-rises',
    group: 'Building',
    name: 'High Rises',
    routePath: '/sectors/high-rises',
    tagline: 'Multi-Storey Basements, Vertical Risers & Life Safety',
    summary:
      'Multi-basement and tower MEP risers, earthing & lightning protection, fire alarm detection, UPS continuity, and HVAC distribution.',
    capabilities: [
      'Multi-Basement & Tower MEP Risers',
      'Emergency Lighting & Fire Alarm Detection',
      'Earthing & Lightning Protection Systems',
      'HVAC, Water Supply & Drainage Pumps',
    ],
    featuredProjects: [
      'Dr. D.K Riaz Memorial Hospital (02 Basements + G + 8 Floors)',
      'Jinnah Histopathology Lab, JPMC (02 Basements + G + 8 Floors)',
      'Metromax Textile Factory, KCIP (01 Basement + G + 3 Floors)',
    ],
    image: 'https://i.postimg.cc/FKCxgWD3/2-Dr-D-K-Riaz-Hospital-Turbat-(1).png',
  },
];

export interface ClientServiceItem {
  id: string;
  group: 'Urban Planning' | 'Civil & Architectural Services' | 'Management';
  name: string;
  routePath: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  image: string;
}

export const CLIENT_SERVICES: ClientServiceItem[] = [
  {
    id: 'urban-planning',
    group: 'Urban Planning',
    name: 'Urban Planning',
    routePath: '/services/urban-planning',
    tagline: 'Masterplan Utilities, GIS & Infrastructure Frameworks',
    summary:
      'Comprehensive feasibility studies, utility masterplanning, Civil 3D modeling, and EPANET hydraulic network planning for townships and campuses.',
    deliverables: [
      'Feasibility Studies, Reports & Site Surveys',
      'Dry & Wet Utilities Masterplanning',
      'Civil 3D Infrastructure Modeling',
      'EPANET Water & Sewerage Hydraulic Modeling',
      'Street Lighting & Telecom Corridor Planning',
      'Solar & Renewable Feasibility Assessments',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/h-2048x1152.jpg',
  },
  {
    id: 'architectural',
    group: 'Civil & Architectural Services',
    name: 'Architectural',
    routePath: '/services/architectural',
    tagline: 'Architectural Coordination, 3D BIM & Space Optimization',
    summary:
      'Seamless architectural-engineering coordination, Revit 3D modeling, daylighting/Dialux integration, and functional space planning.',
    deliverables: [
      'Revit 3D Building Modeling & Coordination',
      'Architectural Lighting & Facade Integration',
      'Clash Detection & Multi-Disciplinary Resolution',
      'As-Built Drawings & Facility Documentation',
      'Design Vetting & Value Engineering',
    ],
    image: CHAR_MINAR_IMAGES[2],
  },
  {
    id: 'structure',
    group: 'Civil & Architectural Services',
    name: 'Structure',
    routePath: '/services/structure',
    tagline: 'Seismic Analysis, Foundations & Structural Retrofitting',
    summary:
      'Code-compliant structural design, seismic strengthening, foundation engineering, and structural safety assessments for buildings and industrial plants.',
    deliverables: [
      'Structural Design & Independent Review',
      'Seismic Analysis & Strengthening',
      'Structural Assessment & Retrofitting',
      'Shallow & Deep Foundation Design',
      'Structural Drawings, BBS & Documentation',
    ],
    image: 'https://sixsigmaconsult.com/wp-content/uploads/2023/08/2-13-2048x1536.jpg',
  },
  {
    id: 'mep',
    group: 'Civil & Architectural Services',
    name: 'MEP',
    routePath: '/services/mep',
    tagline: 'Mechanical, Electrical, Plumbing, Fire, ELV & Solar',
    summary:
      'Complete one-window MEP engineering covering MV/LV substations, HVAC chilled water & VRF, plumbing & RO plants, NFPA fire safety, ELV/IT, and Solar PV/BESS.',
    deliverables: [
      'Electrical: MV/LV, Substations, Dialux, Standby Power, Earthing & Audits',
      'HVAC: Chilled Water, VRF/VRV, BMS Interface, Smoke Extraction & Pressurization',
      'Plumbing: Water Supply, Sewerage, RO/STP Plants, Rainwater, Gas & Steam',
      'Fire Protection: Detection, Hydrants, Sprinklers, Fire Pumps & Clean Agent',
      'IT & ELV: Active/Passive Data Networks, CCTV, Access Control & Telecom',
      'Alternate Energy: Solar PV Design, Net Metering, BESS & Energy Audits',
    ],
    image: 'https://i.postimg.cc/nrGjTMp2/5-Metromax-Textile-Factory-KCIP-Karachi-(1).jpg',
  },
  {
    id: 'project-management',
    group: 'Management',
    name: 'Project Management',
    routePath: '/services/project-management',
    tagline: 'Construction Supervision, QA/QC & Commissioning',
    summary:
      'Dedicated resident site engineering, schedule monitoring, multi-contractor coordination, and testing & commissioning governance.',
    deliverables: [
      'Project Supervision & Resident Site Management',
      'Quality Assurance & Quality Control (QA/QC)',
      'Schedule Monitoring & Progress Tracking',
      'Multi-Contractor Interface Coordination',
      'Testing, Commissioning & Handover Audits',
    ],
    image: STAFF_PHOTOS[1],
  },
  {
    id: 'contracts',
    group: 'Management',
    name: 'Contracts',
    routePath: '/services/contracts',
    tagline: 'Tender Documentation, BOQs, Bid Scrutiny & Procurement',
    summary:
      'Impartial tender specifications, Engineer’s Estimates, vendor prequalification, technical bid comparisons, and contract administration.',
    deliverables: [
      'Tender Documentation, Specifications & BOQs',
      'Detailed Cost & Engineer’s Estimates',
      'Scrutiny & Technical Analysis of Bids',
      'Vendor Evaluation & Prequalification',
      'Material Selection, Approvals & Retainer Consultancy',
    ],
    image: STAFF_PHOTOS[2],
  },
];

export const WHO_WE_ARE_DETAILS = {
  historyMilestones: [
    {
      year: '1998',
      title: 'Engineering Foundations at NED University',
      description:
        'Founder Engr. Khursheed Ali, Director Engr. Muhammad Naeem Khan, and Director Engr. Ali Ahmed Siddiqui graduated from NED University of Engineering & Technology, Karachi—building nearly three decades of combined field and design leadership.',
    },
    {
      year: '2006–2024',
      title: 'Landmark National & International Track Record',
      description:
        'Leadership teams delivered Forman Christian College (160 Acres), Gwadar Creek City (240 Acres), International Port City Gwadar (640 Acres), Pioneer Cement Factory, and KCIP industrial developments.',
    },
    {
      year: '09 March 2026',
      title: 'Incorporation of MESCOMM Consulting Engineers Pvt. Ltd.',
      description:
        'Formally incorporated as a Private Limited Company (SECP CIN 0328691, NTN I614282) and licensed by the Pakistan Engineering Council (CONSULT/2813) in Karachi.',
    },
  ],
  whyUsPillars: [
    {
      index: '01',
      title: 'True Independence',
      description:
        'Detached from contractors, manufacturers, and financial institutions—representing solely our clients’ best interests.',
    },
    {
      index: '02',
      title: 'One-Window Delivery',
      description:
        'Mechanical, Electrical, Plumbing, Fire Protection, Communication/ELV, and Structure coordinated under one roof.',
    },
    {
      index: '03',
      title: '28+ Years Senior Leadership',
      description:
        'Every project benefits directly from principal engineers holding master’s degrees and decades of local and international experience.',
    },
    {
      index: '04',
      title: '3D BIM & Standardized Philosophy',
      description:
        'Revit, Civil 3D, Dialux, and EPANET modeling eliminate field clashes and deliver accurate tender BOQs.',
    },
    {
      index: '05',
      title: 'Optimized Vendor Solutions',
      description:
        'Impartial technical comparison of equipment ensures reliability without vendor lock-in.',
    },
    {
      index: '06',
      title: 'Focus on End-User Value',
      description:
        'Designs engineered for maintainability, energy efficiency, and long-term operational safety.',
    },
  ],
  corporateResponsibility: [
    {
      title: 'Environmental Sustainability & Clean Energy',
      detail:
        'Integrating Solar PV, BESS storage, net metering, rainwater harvesting, grey water recycling, and energy audits to cut lifecycle carbon and utility waste.',
    },
    {
      title: 'Public Education & Healthcare Infrastructure',
      detail:
        'Supporting community resilience through healthcare infrastructure including Dr. D.K Riaz Memorial Hospital Turbat and Jinnah Histopathology Lab, alongside civic urban rehabilitation works.',
    },
    {
      title: 'Engineering Ethics & Safety Accountability',
      detail:
        'Strict adherence to PEC codes, NFPA life-safety standards, and transparent procurement governance.',
    },
    {
      title: 'Mentorship & People Development',
      detail:
        'Building a sustainable practice by developing young NED and engineering graduates alongside seasoned directors.',
    },
  ],
};

export interface JobOpening {
  id: string;
  title: string;
  department: 'Electrical' | 'Mechanical / HVAC' | 'Structure & Civil' | 'IT / ELV & BIM';
  location: string;
  experience: string;
  type: string;
  summary: string;
}

export const CAREER_DATA = {
  whyJoinPillars: [
    {
      title: 'Direct Mentorship from 28+ Year Veterans',
      description:
        'Work directly alongside NED-trained directors and principal engineers across power, MEP, structural, and ELV disciplines.',
    },
    {
      title: 'High-Impact National & UAE Projects',
      description:
        'Contribute to mega-townships, 5–8 MW powerhouses, industrial cold chains, hospitals, and international developments.',
    },
    {
      title: 'Modern 3D BIM & Simulation Workflow',
      description:
        'Gain hands-on mastery in Autodesk Revit, Civil 3D, Dialux, EPANET, and international engineering standards.',
    },
    {
      title: 'People-First Culture & Accountability',
      description:
        'Rooted in our CEO’s mission: creating a sustainable business through the development of people, accountability, and excellence.',
    },
  ],
  openings: [
    {
      id: 'job-elec-sr',
      title: 'Electrical Design Engineer (MV / LV & Building Systems)',
      department: 'Electrical',
      location: 'Karachi (Gulshan-e-Iqbal HQ)',
      experience: '3–7 Years',
      type: 'Full-Time',
      summary:
        'Design MV/LV power distribution, Dialux lighting calculations, standby power, earthing, and prepare tender BOQs.',
    },
    {
      id: 'job-mech-hvac',
      title: 'Mechanical / HVAC & Plumbing Design Engineer',
      department: 'Mechanical / HVAC',
      location: 'Karachi (Gulshan-e-Iqbal HQ)',
      experience: '2–6 Years',
      type: 'Full-Time',
      summary:
        'Engineer chilled-water, VRF/VRV HVAC systems, fire protection networks, and building plumbing utilities.',
    },
    {
      id: 'job-bim-revit',
      title: '3D BIM / Revit MEP Coordinator',
      department: 'IT / ELV & BIM',
      location: 'Karachi (Gulshan-e-Iqbal HQ)',
      experience: '2–5 Years',
      type: 'Full-Time',
      summary:
        'Lead multi-disciplinary Revit MEP modeling, Navisworks clash detection, and Civil 3D / EPANET coordination.',
    },
    {
      id: 'job-site-civil',
      title: 'Resident Site Engineer – Infrastructure & Construction',
      department: 'Structure & Civil',
      location: 'Karachi / Sindh Sites',
      experience: '3–8 Years',
      type: 'Full-Time',
      summary:
        'Oversee on-site QA/QC, contractor coordination, schedule monitoring, and wet/dry utilities supervision.',
    },
  ] as JobOpening[],
};

export interface UnifiedProjectDossier {
  id: string;
  routePath: string;
  title: string;
  category: 'Infrastructure' | 'Buildings';
  client: string;
  consultant: string;
  location: string;
  scaleLabel: string;
  scaleValue: string;
  scope: string;
  scopeCategory: string;
  scopeServices: string[];
  details: string;
  image: string;
  gallery: string[];
  theme: 'green' | 'gold';
}

const INFRA_DUMMY_IMAGES = [
  IMAGES.powerSubstation,
  IMAGES.heroSkyline,
  IMAGES.solarIndustrial,
  IMAGES.hvacPlant,
];

const BUILDING_DUMMY_IMAGES = [
  IMAGES.campusHealthcare,
  IMAGES.hvacPlant,
  IMAGES.solarIndustrial,
  IMAGES.heroSkyline,
];

export function getAllProjectDossiers(): UnifiedProjectDossier[] {
  const infra: UnifiedProjectDossier[] = INFRASTRUCTURE_PROJECTS.map((p, idx) => {
    const hasCustomGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
    const primary =
      p.image ??
      (hasCustomGallery ? p.gallery![0] : INFRA_DUMMY_IMAGES[idx % INFRA_DUMMY_IMAGES.length]);
    const gallery = hasCustomGallery
      ? p.gallery!
      : [
          primary,
          IMAGES.heroSkyline,
          IMAGES.powerSubstation,
          IMAGES.bimStructure,
          IMAGES.solarIndustrial,
          IMAGES.hvacPlant,
        ];

    return {
      id: p.id,
      routePath: `/projects/${p.id}`,
      title: p.name,
      category: 'Infrastructure',
      client: p.client,
      consultant: p.leadingConsultant,
      location: p.location,
      scaleLabel: p.metricLabel,
      scaleValue: p.metricValue,
      scope: p.scope,
      scopeCategory: p.scopeCategory ?? 'Planning & Design of Utilities',
      scopeServices: p.scopeServices ?? [p.scope],
      details: p.details ?? p.scope,
      image: primary,
      gallery,
      theme: 'green',
    };
  });

  const buildings: UnifiedProjectDossier[] = BUILDINGS_PROJECTS.map((p, idx) => {
    const hasCustomGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
    const primary =
      p.image ??
      (hasCustomGallery ? p.gallery![0] : BUILDING_DUMMY_IMAGES[idx % BUILDING_DUMMY_IMAGES.length]);
    const gallery = hasCustomGallery
      ? p.gallery!
      : [
          primary,
          IMAGES.hvacPlant,
          IMAGES.heroSkyline,
          IMAGES.bimStructure,
          IMAGES.solarIndustrial,
          IMAGES.powerSubstation,
        ];

    return {
      id: p.id,
      routePath: `/projects/${p.id}`,
      title: p.name,
      category: 'Buildings',
      client: p.client,
      consultant: p.leadingConsultant,
      location: p.location,
      scaleLabel: 'Area',
      scaleValue: p.area,
      scope: p.scope,
      scopeCategory: p.scopeCategory ?? 'Complete MEP system Design',
      scopeServices: p.scopeServices ?? [p.scope],
      details: p.details ?? p.scope,
      image: primary,
      gallery,
      theme: 'gold',
    };
  });

  return [...infra, ...buildings];
}



