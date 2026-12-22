"use client";

import { FileUpload } from "@/components/ui/file-upload";

export default function FileUploadDemo() {
  return <FileUpload multiple maxSize={5 * 1024 * 1024} hint="PNG, JPG or PDF, up to 5 MB each" className="max-w-[320px]" />;
}
