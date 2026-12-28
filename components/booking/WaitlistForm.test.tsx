// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { WaitlistState, WaitlistValues } from "@/lib/waitlist-types";

const joinWaitlist = vi.fn<(prev: WaitlistState, formData: FormData) => Promise<WaitlistState>>();
vi.mock("@/app/actions/waitlist", () => ({ joinWaitlist: (prev: WaitlistState, formData: FormData) => joinWaitlist(prev, formData) }));
vi.mock("@/lib/analytics", () => ({ track: vi.fn() }));
vi.mock("@/lib/attribution", () => ({ getAttribution: () => ({}) }));

import { WaitlistForm } from "./WaitlistForm";

const values: WaitlistValues = { name: "", contact: "", when: "", rodo: false };

afterEach(() => {
  cleanup();
  joinWaitlist.mockReset();
});

const submit = () => fireEvent.click(screen.getByRole("button", { name: "Zapisz mnie na listę" }));

describe("WaitlistForm accessibility", () => {
  it("renders an empty status container from the start", () => {
    render(<WaitlistForm />);
    const status = screen.getByRole("status");
    expect(status.childElementCount).toBe(0);
  });

  it("focuses the first invalid field and links each invalid field to its error text", async () => {
    joinWaitlist.mockResolvedValue({
      status: "invalid",
      values,
      errors: { contact: "Podaj numer telefonu (9 cyfr) lub poprawny e-mail.", rodo: "Zaznacz zgodę." },
    });
    render(<WaitlistForm />);
    submit();

    const contact = await screen.findByLabelText("Telefon lub e-mail");
    await waitFor(() => expect(document.activeElement).toBe(contact));
    expect(contact.getAttribute("aria-invalid")).toBe("true");
    const describedBy = contact.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy ?? "")?.textContent).toContain("Podaj numer telefonu");

    const rodo = screen.getByRole("checkbox");
    expect(rodo.getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById(rodo.getAttribute("aria-describedby") ?? "")?.textContent).toBe("Zaznacz zgodę.");

    const name = screen.getByLabelText("Imię");
    expect(name.hasAttribute("aria-invalid")).toBe(false);
    expect(name.hasAttribute("aria-describedby")).toBe(false);
  });

  it("announces success inside the same status container that was present before", async () => {
    joinWaitlist.mockResolvedValue({ status: "sent", name: "Ania" });
    render(<WaitlistForm />);
    const status = screen.getByRole("status");
    submit();

    await waitFor(() => expect(status.textContent).toContain("Dziękuję, Ania."));
    expect(screen.getByRole("status")).toBe(status);
  });

  it("on failure offers sms and mail links carrying the typed name and contact", async () => {
    joinWaitlist.mockResolvedValue({ status: "failed", values: { name: "Ania Kowalska", contact: "600100200", when: "wtorki", rodo: true } });
    render(<WaitlistForm />);
    submit();

    const sms = await screen.findByRole("link", { name: "SMS" });
    const body = decodeURIComponent((sms.getAttribute("href") ?? "").split("?body=")[1] ?? "");
    expect(sms.getAttribute("href")).toMatch(/^sms:\+48/);
    expect(body).toContain("Ania Kowalska");
    expect(body).toContain("600100200");
    const mail = screen.getByRole("link", { name: "e-mail" });
    expect(decodeURIComponent(mail.getAttribute("href") ?? "")).toContain("Ania Kowalska");
  });
});
