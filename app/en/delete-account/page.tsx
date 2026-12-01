import { DeleteAccountPage, deleteAccountMetadata } from "@/components/legal/LegalPages";

export const metadata = deleteAccountMetadata("en");

export default function Page() {
  return <DeleteAccountPage locale="en" />;
}
