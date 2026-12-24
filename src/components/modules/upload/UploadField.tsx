"use client";
import { useRef, useState } from "react";
import axios from "axios";
import { uploadFile } from "@/services/shared/upload.service";
import Image from "next/image";
import { LuX } from "react-icons/lu";
import { UploadFieldProps } from "@/types";

export default function UploadField({
  folder,
  resourceType,
  value,
  onChange,
  maxSizeMB,
  className = "",
}: UploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const maxSize = maxSizeMB ?? (resourceType === "image" ? 5 : 100);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setProgress(0);

    const validType =
      resourceType === "image"
        ? file.type.startsWith("image/")
        : resourceType === "video"
          ? file.type.startsWith("video/")
          : file.type === "application/pdf" || file.type.startsWith("text/");

    if (!validType) {
      setError(`Please select a valid ${resourceType} file.`);
      e.target.value = "";
      return;
    }

    if (file.size > maxSize * 1024 * 1024) {
      setError(`Maximum file size is ${maxSize} MB.`);
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const result = await uploadFile({
        file,
        folder,
        resourceType,
        onProgress: setProgress,
      });

      onChange(result);
    } catch (error) {
      console.error("Upload error:", error);

      setError(
        axios.isAxiosError(error)
          ? error.response?.data?.error?.message ||
              error.response?.data?.message ||
              "Upload failed."
          : "Something went wrong.",
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    onChange(null);
    setError("");
    setProgress(0);
  };

  return (
    <div className="flex-center flex-col gap-3">
      {value && (
        <div className="relative w-fit max-w-full">
          {resourceType === "image" ? (
            <Image
              src={value.secure_url}
              alt="Preview"
              width={120}
              height={120}
              className={`max-h-60 max-w-full rounded-lg object-cover ${className}`}
            />
          ) : (
            <video
              src={value.secure_url}
              controls
              className="max-h-60 max-w-full rounded-lg"
            />
          )}

          <button
            type="button"
            onClick={handleRemove}
            disabled={uploading}
            className="absolute right-1 top-1 rounded-lg bg-primary p-2 text-white disabled:opacity-50 cursor-pointer"
            aria-label="Remove file"
          >
            <span aria-hidden="true">
              <LuX />
            </span>
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={
          resourceType === "image"
            ? "image/*"
            : resourceType === "video"
              ? "video/*"
              : ".pdf,.txt,.doc,.docx,.xls,.xlsx"
        }
        hidden
        disabled={uploading}
        onChange={handleUpload}
      />

      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="w-fit rounded-md bg-pure-background px-6 py-2 text-primary shadow-md disabled:opacity-50 cursor-pointer"
      >
        {uploading ? "Uploading..." : value ? "Replace File" : "Choose File"}
      </button>

      {uploading && (
        <div className="flex flex-col gap-2">
          <div className="h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="text-sm text-gray-500">{progress}%</span>
        </div>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
