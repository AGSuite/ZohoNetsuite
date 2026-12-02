export type CareerOpening = {
  title: string;
  type: "full-time" | "internship";
  location: "pune" | "udaipur" | "usa" | "uk" | "remote";
  locationName: string;
  experience: string;
  description: string;
  duration?: string;
  opportunity?: string;
  applicationEmail?: string;
};

export const careerLocations = [
  { value: "all", label: "All Locations" },
  { value: "pune", label: "Pune, Maharashtra" },
  { value: "udaipur", label: "Udaipur, Rajasthan" },
  { value: "usa", label: "USA" },
  { value: "uk", label: "UK" },
  { value: "remote", label: "Remote" },
] as const;

export const careerTypes = [
  { value: "all", label: "All Job Types" },
  { value: "full-time", label: "Full-Time" },
  { value: "internship", label: "Internship" },
] as const;

const internshipDetails = {
  type: "internship" as const,
  location: "pune" as const,
  locationName: "Pune",
  duration: "3–6 months",
  opportunity: "Pre-Placement Offer (PPO) based on performance",
  applicationEmail: "hiring@agsuitetech.com",
};

const salesAndMarketingInternship: CareerOpening = {
  ...internshipDetails,
  title: "Sales & Marketing Intern",
  experience: "Final-year BBA/MBA (Marketing) students",
  description:
    "Gain practical experience in market research, lead generation, campaign execution, customer engagement, and technology solution marketing.",
};

export const zohoCareerOpenings: CareerOpening[] = [
  {
    title: "Zoho Functional Consultant",
    type: "full-time",
    location: "remote",
    locationName: "Remote",
    experience: "3-5 Years",
    description:
      "Lead end-to-end Zoho implementations, gather client requirements, and architect scalable cloud solutions for enterprise businesses.",
  },
  {
    title: "Zoho Developer",
    type: "full-time",
    location: "pune",
    locationName: "Pune",
    experience: "2-4 Years",
    description:
      "Develop custom applications on Zoho Creator, write complex Deluge scripts, and build seamless integrations via REST APIs.",
  },
  {
    title: "Zoho Sales Executive",
    type: "full-time",
    location: "pune",
    locationName: "Pune",
    experience: "1-3 Years",
    description:
      "Drive Zoho solution sales, build strong client relationships, manage the complete sales cycle, and identify new business opportunities globally.",
  },
  {
    ...internshipDetails,
    title: "Zoho Technical Intern",
    experience: "Final-year B.Tech (CSE/IT) or MCA students",
    description:
      "Build practical skills across Zoho applications, low-code development, Deluge scripting, testing, integrations, and implementation support.",
  },
  { ...salesAndMarketingInternship },
];

export const netsuiteCareerOpenings: CareerOpening[] = [
  { title: "NetSuite Solutions Consultant - Presales", type: "full-time", location: "pune", locationName: "Pune", experience: "4-7 Years", description: "Lead presales activities, conduct product demonstrations, and architect tailored NetSuite solutions for enterprise clients." },
  { title: "NetSuite Sales Executive", type: "full-time", location: "pune", locationName: "Pune", experience: "2-5 Years", description: "Drive NetSuite license and services sales, manage the end-to-end sales cycle, and build lasting client partnerships." },
  { title: "NetSuite SCA Developer", type: "full-time", location: "pune", locationName: "Pune", experience: "3-5 Years", description: "Develop and customize SuiteCommerce Advanced (SCA) web stores, implement pixel-perfect designs, and enhance eCommerce UX." },
  { title: "NetSuite Techno Functional Consultant", type: "full-time", location: "pune", locationName: "Pune", experience: "4-6 Years", description: "Bridge the gap between business needs and technical execution. Handle both functional setups and SuiteScript customizations." },
  { title: "NetSuite Technical Consultant", type: "full-time", location: "pune", locationName: "Pune", experience: "3-6 Years", description: "Write complex SuiteScripts, build robust integrations, and optimize NetSuite architecture for maximum performance." },
  { title: "NetSuite Functional Consultant", type: "full-time", location: "pune", locationName: "Pune", experience: "3-6 Years", description: "Lead NetSuite ERP implementations, configure core modules, conduct user training, and ensure successful go-lives." },
  { title: "NetSuite Developer", type: "full-time", location: "pune", locationName: "Pune", experience: "2-4 Years", description: "Develop Suitelets, RESTlets, and custom NetSuite workflows to automate business processes and enhance functionality." },
  { title: "NetSuite Technical Lead", type: "full-time", location: "pune", locationName: "Pune", experience: "6-9 Years", description: "Lead a team of developers, architect complex technical solutions, and ensure high-quality delivery of NetSuite projects." },
  { title: "NetSuite Functional Lead", type: "full-time", location: "pune", locationName: "Pune", experience: "6-9 Years", description: "Oversee multiple NetSuite implementation projects, guide functional teams, and act as a senior advisor for enterprise clients." },
  {
    ...internshipDetails,
    title: "NetSuite Functional Intern",
    experience: "Final-year MBA Finance students",
    description:
      "Develop practical experience in NetSuite finance processes, functional configuration, documentation, testing, and ERP implementation support.",
  },
  { ...salesAndMarketingInternship },
];
