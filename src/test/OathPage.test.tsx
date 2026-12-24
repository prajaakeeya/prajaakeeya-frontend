import { renderWithProviders, screen } from "./test-utils";
import OathPage from "../pages/OathPage";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => ({
      "pages.login.oath.title": "Uttama Prajaakeeya Party",
      "pages.login.oath.para0": "First pledge",
      "pages.login.oath.para1": "Second pledge",
      "forms.aspirant.defaults.party": "Independent",
    } as Record<string, string>)[key] ?? key,
    i18n: { language: "en" },
  }),
}));
vi.mock("../components/LanguageSelector", () => ({ default: () => null }));

describe("Oath page", () => {
  it("shows the party name without the Independent label", () => {
    renderWithProviders(<OathPage />, { route: "/oath" });
    expect(screen.getByText("Uttama Prajaakeeya Party")).toBeInTheDocument();
    expect(screen.queryByText("Independent")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Agree and Proceed" })).toBeInTheDocument();
  });
});
