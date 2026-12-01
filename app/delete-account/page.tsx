import { DeleteAccountPage, deleteAccountMetadata } from "@/components/legal/LegalPages";

export const metadata = deleteAccountMetadata("es");

export default function Page() {
  return <DeleteAccountPage locale="es" />;
}
