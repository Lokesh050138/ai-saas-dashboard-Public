// FILE: tests/LoginPage.test.tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, afterEach } from "vitest";
import LoginPage from "@/app/login/page";

const push = vi.fn();
const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, refresh }),
}));

function submitForm() {
  const form = screen.getByRole("button", { name: "Login" }).closest("form")!;
  fireEvent.submit(form);
}

describe("LoginPage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    push.mockClear();
    refresh.mockClear();
  });

  it("rejects an email without @", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByPlaceholderText("Email"), "abc");
    await user.type(screen.getByPlaceholderText("Password"), "secret123");
    submitForm();
    expect(screen.getByText("Please enter a valid email")).toBeInTheDocument();
  });

  it("rejects a short password", async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await user.type(screen.getByPlaceholderText("Password"), "123");
    submitForm();
    expect(
      screen.getByText("Password must be at least 6 characters")
    ).toBeInTheDocument();
  });

  it("shows the server error for a wrong password", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Invalid email or password" }),
      })
    );
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await user.type(screen.getByPlaceholderText("Password"), "wrongpass");
    submitForm();
    expect(
      await screen.findByText("Invalid email or password")
    ).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it("goes to the dashboard after a good login", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) })
    );
    const user = userEvent.setup();
    render(<LoginPage />);
    await user.type(screen.getByPlaceholderText("Email"), "a@b.com");
    await user.type(screen.getByPlaceholderText("Password"), "goodpass1");
    submitForm();
    await waitFor(() => expect(push).toHaveBeenCalledWith("/"));
  });
});