"use client";

import Image from "next/image";
import { useRef } from "react";
import InfoIcon from "./InfoIcon";

type AvatarUploadProps = {
  error?: string;
  preview: string | null;
  onChange: (file: File) => void;
  onReset: () => void;
};

export default function AvatarUpload({
  error,
  preview,
  onChange,
  onReset,
}: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onChange(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) onChange(file);
  };

  const handleReset = () => {
    onReset();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="mb-6">
      <label htmlFor="avatar" className="mb-2 block text-xl">
        Upload Avatar
      </label>

      <label
        htmlFor="avatar"
        className={`mb-2 flex cursor-pointer flex-col items-center rounded-md bg-[hsl(245,15%,58%,0.2)] p-4 text-neutral-300 outline-2 outline-dashed backdrop-blur-sm transition-all duration-200 hover:bg-[hsl(245,15%,58%,0.4)] focus-within:outline-orange-500 ${
          error ? "outline-orange-500" : "outline-neutral-500"
        }`}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <input
          id="avatar"
          name="avatar"
          type="file"
          ref={fileInputRef}
          className="sr-only"
          accept="image/png, image/jpeg"
          aria-describedby="avatar-help"
          onChange={handleFileChange}
        />

        <span className="mb-2 grid h-[50px] w-[50px] place-content-center overflow-hidden rounded-lg border border-neutral-500 bg-neutral-700">
          {preview ? (
            <Image
              src={preview}
              alt="Uploaded avatar preview"
              width={50}
              height={50}
              className="h-full w-full object-cover"
              unoptimized
            />
          ) : (
            <Image src="/images/icon-upload.svg" alt="" width={30} height={30} aria-hidden="true" />
          )}
        </span>

        {!preview ? (
          <span>Drag and drop or click to upload</span>
        ) : (
          <span className="mt-1 flex gap-2" onClick={(event) => event.preventDefault()}>
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded bg-[hsl(245,15%,58%,0.6)] px-2 py-1 text-sm text-neutral-300"
            >
              Remove image
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer rounded bg-[hsl(245,15%,58%,0.6)] px-2 py-1 text-sm text-neutral-300"
            >
              Change image
            </button>
          </span>
        )}
      </label>

      <p
        id="avatar-help"
        className={`flex items-center gap-2 text-sm ${
          error ? "text-orange-500" : "text-neutral-300"
        }`}
      >
        <InfoIcon />
        {error ?? "Upload your photo (JPG or PNG, max size: 500KB)."}
      </p>
    </div>
  );
}
