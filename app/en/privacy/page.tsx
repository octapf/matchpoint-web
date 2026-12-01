import { PrivacyPage, privacyMetadata } from "@/components/legal/LegalPages";

export const metadata = privacyMetadata("en");

export default function Page() {
  return <PrivacyPage locale="en" />;
}
