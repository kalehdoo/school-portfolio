"use client";

export default function DownloadLessonButton() {
  return (
    <button
      className="download-button"
      type="button"
      aria-label="Download lesson as PDF (opens the print dialog)"
      title="Choose Save as PDF in your browser's print dialog"
      onClick={() => window.print()}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 2.5v9m0 0 3.5-3.5M10 11.5 6.5 8M3 13v3.5h14V13" />
      </svg>
      <span className="download-button-label">Download lesson</span>
    </button>
  );
}
