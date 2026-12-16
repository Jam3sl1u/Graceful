/** @jest-environment jsdom */
// Tests for the Chorus profile page (app/(app)/profile/page.tsx): identity
// card from Clerk's currentUser, appearance picker, shortcuts, sign out.

import { render, screen } from "@testing-library/react";

const currentUser = jest.fn();
jest.mock("@clerk/nextjs/server", () => ({ currentUser: () => currentUser() }));
jest.mock("@clerk/nextjs", () => ({
  SignOutButton: ({ children }: { children: React.ReactNode }) => children,
}));

import ProfilePage from "@/app/(app)/profile/page";

describe("ProfilePage", () => {
  it("shows the signed-in user's name, initials and email", async () => {
    currentUser.mockResolvedValue({
      fullName: "Grace Kim",
      primaryEmailAddress: { emailAddress: "grace@example.org" },
    });
    render(await ProfilePage());

    expect(screen.getByRole("heading", { level: 1, name: "Grace Kim" })).toBeInTheDocument();
    expect(screen.getByText("GK")).toBeInTheDocument();
    expect(screen.getByText("grace@example.org")).toBeInTheDocument();
    expect(screen.getByText("Signed in as grace@example.org.")).toBeInTheDocument();
  });

  it("offers the appearance picker, shortcuts and sign out", async () => {
    currentUser.mockResolvedValue({ firstName: "Daniel", primaryEmailAddress: null });
    render(await ProfilePage());

    expect(screen.getByRole("radiogroup", { name: "Appearance" })).toBeInTheDocument();
    expect(screen.getByText("Jump to any page, week or conflict")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign out/i })).toBeInTheDocument();
    expect(screen.getByText("D")).toBeInTheDocument();
  });

  it("falls back gracefully without a user", async () => {
    currentUser.mockResolvedValue(null);
    render(await ProfilePage());

    expect(screen.getByRole("heading", { level: 1, name: "—" })).toBeInTheDocument();
    expect(screen.getByText("?")).toBeInTheDocument();
  });
});
