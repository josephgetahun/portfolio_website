export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export function getFormspreeEndpoint(): string | null {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
  if (!id) return null;
  return `https://formspree.io/f/${id}`;
}

export async function submitContact(
  payload: ContactPayload,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const endpoint = getFormspreeEndpoint();
  if (!endpoint) {
    return {
      ok: false,
      error:
        "Formspree is not configured. Set NEXT_PUBLIC_FORMSPREE_ID in your environment.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
      }),
    });

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      return {
        ok: false,
        error: data?.error ?? "Something went wrong. Please try again.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error. Check your connection and try again.",
    };
  }
}
