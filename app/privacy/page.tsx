import { PrivacyPage, privacyMetadata } from "@/components/legal/LegalPages";

export const metadata = privacyMetadata("es");

export default function Page() {
  return <PrivacyPage locale="es" />;
}
