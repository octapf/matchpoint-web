import { render, screen } from "@testing-library/react";
import { AppPromo, PLAY_STORE_URL } from "@/components/home/AppPromo";
import { SiteFooter } from "@/components/layout/SiteFooter";

describe("AppPromo", () => {
  it("muestra el video liviano y el enlace a Google Play", () => {
    const { container } = render(<AppPromo />);
    const video = container.querySelector("video")!;
    expect(video.getAttribute("preload")).toBe("none");
    expect(video.getAttribute("poster")).toBe("/video/matchpoint-poster.jpg");
    expect(video.muted).toBe(true);
    expect(video.hasAttribute("controls")).toBe(true);
    expect(screen.getByRole("link", { name: /Disponible en Google Play/ })).toHaveAttribute(
      "href",
      PLAY_STORE_URL,
    );
  });

  it("el pie enlaza a la privacidad propia y no menciona a terceros", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "Política de privacidad" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(screen.queryByText(/Miralab/i)).toBeNull();
  });
});
