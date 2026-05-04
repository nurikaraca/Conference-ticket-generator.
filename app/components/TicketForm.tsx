"use client";

import { useState } from "react";
import type { TicketData } from "@/types/ticket";
import AvatarUpload from "./AvatarUpload";
import BrandLogo from "./BrandLogo";
import InfoIcon from "./InfoIcon";

type TicketFormProps = {
  onSubmit: (data: TicketData) => void;
};

type FormErrors = Partial<Record<keyof TicketData, string>>;

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png"];
const MAX_IMAGE_SIZE = 500 * 1024;

function withoutImageError(errors: FormErrors) {
  const nextErrors = { ...errors };
  delete nextErrors.image;
  return nextErrors;
}

export default function TicketForm({ onSubmit }: TicketFormProps) {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateAndLoadFile = (file: File) => {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setAvatarPreview(null);
      setErrors((currentErrors) => ({
        ...currentErrors,
        image: "Invalid file type. Please upload a JPG or PNG photo.",
      }));
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setAvatarPreview(null);
      setErrors((currentErrors) => ({
        ...currentErrors,
        image: "File is too large. Max size is 500KB.",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setAvatarPreview(String(event.target?.result ?? ""));
      setErrors(withoutImageError);
    };
    reader.readAsDataURL(file);
  };

  const resetAvatar = () => {
    setAvatarPreview(null);
    setErrors(withoutImageError);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values = new FormData(event.currentTarget);
    const name = String(values.get("full-name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const githubUsername = String(values.get("github") ?? "").trim();

    const nextErrors: FormErrors = {};

    if (!avatarPreview) nextErrors.image = "Please upload an image.";
    if (!name) nextErrors.name = "Please enter your full name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    if (!githubUsername) nextErrors.githubUsername = "Please enter your GitHub username.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !avatarPreview) return;

    onSubmit({
      image: avatarPreview,
      name,
      email,
      githubUsername,
    });
  };

  return (
    <section className="relative z-20 mx-auto w-[90%] max-w-[800px] p-4">
      <div className="mb-8">
        <BrandLogo variant="mark" />
      </div>

      <header className="mb-8 text-center">
        <h1 className="mb-6 text-3xl font-bold md:text-5xl">
          Your Journey to Coding Conf 2025 Starts Here!
        </h1>
        <p className="text-xl">Secure your spot at next year&apos;s biggest conference.</p>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        <AvatarUpload
          preview={avatarPreview}
          error={errors.image}
          onChange={validateAndLoadFile}
          onReset={resetAvatar}
        />

        <FormField
          id="full-name"
          name="full-name"
          label="Full Name"
          autoComplete="name"
          error={errors.name}
        />

        <FormField
          id="email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
        />

        <FormField
          id="github"
          name="github"
          label="GitHub Username"
          autoComplete="username"
          error={errors.githubUsername}
        />

        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl border-0 bg-orange-500 p-4 text-lg font-bold text-neutral-900 transition-all duration-200 hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          Generate My Ticket
        </button>
      </form>
    </section>
  );
}

type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: "text" | "email";
  autoComplete?: string;
};

function FormField({
  id,
  name,
  label,
  error,
  type = "text",
  autoComplete,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="mb-6">
      <label htmlFor={id} className="mb-2 block text-xl">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border bg-[hsl(245,15%,58%,0.2)] p-4 text-white outline-none backdrop-blur-sm transition-all duration-200 hover:bg-[hsl(245,15%,58%,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
          error ? "border-orange-500" : "border-neutral-300"
        }`}
      />
      {error && (
        <p id={errorId} className="mt-1 flex items-center gap-2 text-sm text-orange-500">
          <InfoIcon />
          {error}
        </p>
      )}
    </div>
  );
}
