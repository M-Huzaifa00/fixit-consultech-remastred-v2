/* Client helper shared by the homepage and service-page consultation modals.
   Posts the form to /api/consultation; resolves true when the server accepted it. */
export async function submitConsultation(form: HTMLFormElement, source: string): Promise<boolean> {
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const res = await fetch("/api/consultation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, source }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
