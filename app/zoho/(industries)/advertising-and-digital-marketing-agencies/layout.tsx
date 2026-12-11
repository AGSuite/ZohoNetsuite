import { buildMetadata, INDUSTRY_PAGES } from "@/app/lib/seo";

const PAGE_PATH = "/zoho/advertising-and-digital-marketing-agencies";
const pageMetadata = INDUSTRY_PAGES[PAGE_PATH];

export const metadata = pageMetadata ? buildMetadata({
  ...pageMetadata,
  path: PAGE_PATH,
  ogImage: "https://www.agsuitetech.com/images/og/og-zoho.webp",
}) : {};

export default function IndustryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}




