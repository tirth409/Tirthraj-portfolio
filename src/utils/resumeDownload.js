import { PERSONAL_INFO } from "../data/portfolioData";

/**
 * Verifies that a real PDF exists at PERSONAL_INFO.resumePdf before
 * triggering a browser download, avoiding broken downloads or SPA HTML fallbacks.
 */
export async function downloadResumePdf() {
  const url = PERSONAL_INFO.resumePdf;
  try {
    const response = await fetch(url, { method: "HEAD" });
    const contentType = response.headers.get("content-type") || "";

    if (!response.ok || !contentType.toLowerCase().includes("pdf")) {
      return {
        ok: false,
        message:
          "Resume PDF is not uploaded yet. Place your resume at public/assets/Tirthraj_Shewale_Resume.pdf to enable direct downloads.",
      };
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = "Tirthraj_Shewale_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return { ok: true, message: "Resume download started." };
  } catch {
    return {
      ok: false,
      message:
        "Unable to access the resume PDF right now. Ensure public/assets/Tirthraj_Shewale_Resume.pdf exists.",
    };
  }
}
