import { render, screen } from "@testing-library/react";
import { DeleteAccountPage, PrivacyPage } from "@/components/legal/LegalPages";
import { CONTACT_EMAIL } from "@/lib/site";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string }) => <span aria-label={props.alt} />,
}));

describe("Páginas legales", () => {
  it.each(["es", "en"] as const)("privacidad (%s): responsable persona física y mail único", (locale) => {
    const { container } = render(<PrivacyPage locale={locale} />);
    expect(container.textContent).toContain("Octavio Frangipani");
    expect(container.textContent).toContain(CONTACT_EMAIL);
    expect(container.textContent).toContain("https://matchpoint.frangipani.dev");
    expect(container.textContent!.split(CONTACT_EMAIL).join("")).not.toMatch(/Miralab/i);
  });

  it.each(["es", "en"] as const)("borrado de cuenta (%s): mailto con asunto", (locale) => {
    const { container } = render(<DeleteAccountPage locale={locale} />);
    const mailto = container.querySelector('a[href^="mailto:"]')!;
    expect(mailto.getAttribute("href")).toBe(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Delete Matchpoint account")}`,
    );
    expect(container.textContent!.split(CONTACT_EMAIL).join("")).not.toMatch(/Miralab/i);
    expect(screen.getAllByRole("link").length).toBeGreaterThan(2);
  });
});
