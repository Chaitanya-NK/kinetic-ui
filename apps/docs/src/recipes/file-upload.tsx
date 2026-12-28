"use client";

import { UploadQueue, toast } from "@kineticui/ui";

// Replace with your upload, e.g. XMLHttpRequest or fetch to a signed URL.
// Report progress from 0 to 1 and stop when the signal aborts.
function upload(file: File, onProgress: (p: number) => void, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    let p = 0;
    const timer = setInterval(() => {
      p = Math.min(1, p + 0.08 + Math.random() * 0.1);
      onProgress(p);
      if (p >= 1) {
        clearInterval(timer);
        // Fail some uploads so you can try Retry.
        if (file.name.length % 4 === 0) reject(new Error("Network error"));
        else resolve();
      }
    }, 180);
    signal.addEventListener("abort", () => {
      clearInterval(timer);
      reject(new DOMException("Cancelled", "AbortError"));
    });
  });
}

export default function FileUpload() {
  return (
    <UploadQueue
      className="w-full max-w-lg"
      upload={upload}
      concurrency={2}
      accept="image/*,.pdf"
      maxSizeMB={10}
      onComplete={(files) => toast.success(`${files.length} ${files.length === 1 ? "file" : "files"} uploaded`)}
    />
  );
}
