export type ShareOutcome = "shared" | "copied" | "aborted" | "error";

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

/**
 * Builds an official WhatsApp deep-link URL pre-filled with the given message/link.
 * Opens the WhatsApp app directly on mobile and WhatsApp Web/Desktop on computers.
 */
export function getWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/**
 * Smart sharing utility:
 * - On touch/mobile devices with Web Share API support, opens the native OS share sheet
 *   (ideal for forwarding directly to WhatsApp).
 * - On desktop fine-pointer devices (or when Web Share is unavailable), copies directly
 *   to the clipboard with a legacy textarea fallback so guests always get instant feedback.
 */
export async function shareOrCopy({ title, text, url }: SharePayload): Promise<ShareOutcome> {
  const isTouchPrimary =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  if (
    isTouchPrimary &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function"
  ) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "aborted";
      }
    }
  }

  const formatted = url ? `${text}\n${url}` : text;

  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(formatted);
      return "copied";
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = formatted;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copiedOk = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (copiedOk) {
        return "copied";
      }
    } catch {
      // Ignore fallback errors
    }
  }

  return "error";
}
