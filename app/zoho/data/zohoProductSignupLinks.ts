export interface ZohoProductSignupLink {
  name: string;
  url: string;
}

const ZOHO_RESELLER_SIGNUP_BASE =
  "https://store.zoho.com/ResellerCustomerSignUp.do?id=";

const zohoProductSignupIds: Record<string, string> = {
  Projects: "2dd4a814a3b7d95cad7a5584f4f4117a",
  CRM: "d9e648b658a63877958f4997dd64b482",
  Creator: "962cce5708781d5a71d33bc831a4ccbb",
  People: "7a1434ce236a6bfd97355ddc5b88e437",
  Workplace: "05c3fd8834977a69b013854b6062eb20",
  Analytics: "96d122537cc8a97f61ea60393f10a401",
  Recruit: "6b7f01eb40ac58e438740549c2c41db0",
  Desk: "bd397bf6ee7d0b1fd3f548bffa3d51ed",
  Books: "b2214812ae4499ae0b8e0ceb1a61f3ac",
  Campaigns: "6fa3b28796d7edbcf3a7f99c79a23390",
  Sites: "eda6830ba935958a6d8810c2720aa775",
  Connect: "c4dcb814c62f111f79e941a25f74c269",
  Forms: "2e7ac5a11d17da87c42a3764730dc2e3",
  Social: "43f8317309a9b57e8273d52d4b2816c1",
  Contracts: "42b5bcbeac6e818d09dfb0be3abf6830",
  LandingPage: "e33c64b010946cd538d6395f48e72d4f",
  Solopreneur: "ebe15707ddaf28dbe3803611b788b75e",
  Billing: "b4b79cd705ed3f10dfca0c307a8b8dda",
  LeadChain: "0e2eb4f65b803314f86819aac21e5da1",
  Expense: "94e8b8900cbcbcaa0bfb17ea05312c0d",
  "CRM Plus": "f0c0a3cd86ede6d024c896e7dff394c6",
  Inventory: "efa248788354bf58e64d09b6d9d21652",
  Sprints: "61075ffcef231e93317ac26eb8353224",
  Cliq: "10ef475d1eff63588cfb6d77cdaa32ba",
  "Finance Plus": "fc758cb045479911fc353d04d72b9533",
  Sign: "5a9da912cc9720b2a6fee28e7509529e",
  One: "793f97e7ad9c22db11df0e96edd8ef9e",
  Checkout: "a051a395f0d5b38683b50fbfc894c760",
  Flow: "1d585e0ea3b18cc6396a88b13b358edc",
  "People Plus": "ab19a94736d0d0d994452605edc518ad",
  PageSense: "ef6d41f14ccc6892fd0571af0a5dc725",
  Commerce: "dc4d33fe950d2b8b0e360719076b7e57",
  "Marketing Automation": "c8cda80e7ed8e441b25ef77f66f1a8bf",
  WorkDrive: "08d2b92622e4d5ac13d7a9eb4c05d75d",
  Bigin: "611c4dfd0aae45eccbd7dc5eec61eafb",
  Voice: "5c3c6891526f003c24b06c901488f462",
  Payroll: "ccb40f61f39601f4f1b492812f1b6a2c",
  Remotely: "97956d8f66aa46bc59df711af395161d",
  FSM: "c2a58b2eb982f3754f9266c6269b2112",
  Directory: "c3ccdc08cdcb6b78d63d0b4488707855",
  All: "56cf7ae3883752095ec63d1d04946931df7fde2aee9716e8bb82743d4290a100",
};

export const zohoProductSignupLinks = Object.fromEntries(
  Object.entries(zohoProductSignupIds).map(([name, id]) => [
    name,
    `${ZOHO_RESELLER_SIGNUP_BASE}${id}`,
  ]),
) as Record<string, string>;

export const ZOHO_ALL_PRODUCTS_SIGNUP_URL = zohoProductSignupLinks.All;

const productTitleMatches: Array<[titlePrefix: string, productName: string]> = [
  ["Zoho Marketing Automation", "Marketing Automation"],
  ["Zoho Creator for IT", "Creator"],
  ["Zoho Finance Plus", "Finance Plus"],
  ["Zoho Marketing Plus", "Marketing Plus"],
  ["Zoho People Plus", "People Plus"],
  ["Zoho CRM Plus", "CRM Plus"],
  ["Zoho SalesIQ", "SalesIQ"],
  ["Zoho IT Management", "IT Management"],
  ["Zoho Books", "Books"],
  ["Zoho Bigin", "Bigin"],
  ["Zoho Catalyst", "Catalyst"],
  ["Zoho Analytics", "Analytics"],
  ["Zoho Commerce", "Commerce"],
  ["Zoho Expense", "Expense"],
  ["Zoho Creator", "Creator"],
  ["Zoho Recruit", "Recruit"],
  ["Zoho Inventory", "Inventory"],
  ["Zoho Workplace", "Workplace"],
  ["Zoho Projects", "Projects"],
  ["Zoho Payroll", "Payroll"],
  ["Zoho People", "People"],
  ["Zoho Social", "Social"],
  ["Zoho Sprints", "Sprints"],
  ["Zoho Sites", "Sites"],
  ["Zoho Desk", "Desk"],
  ["Zoho Flow", "Flow"],
  ["Zoho FSM", "FSM"],
  ["Zoho Mail", "Mail"],
  ["Zoho One", "One"],
  ["Zoho ERP", "ERP"],
  ["Zoho CRM", "CRM"],
];

export function getZohoProductSignupLink(title: string): ZohoProductSignupLink {
  const matchedProduct = productTitleMatches.find(([prefix]) =>
    title.startsWith(prefix),
  )?.[1];
  const name = matchedProduct ?? "Products";

  return {
    name,
    url: zohoProductSignupLinks[name] ?? ZOHO_ALL_PRODUCTS_SIGNUP_URL,
  };
}
