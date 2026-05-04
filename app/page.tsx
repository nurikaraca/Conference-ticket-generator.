"use client";

import { useState } from "react";
import Image from "next/image";
import type { TicketData } from "@/types/ticket";
import TicketForm from "./components/TicketForm";
import TicketDisplay from "./components/TicketDisplay";

const decorativeImages = [
  {
    src: "/images/pattern-lines.svg",
    width: 1459,
    height: 1024,
    className: "absolute inset-0 w-full pointer-events-none",
  },
  {
    src: "/images/pattern-squiggly-line-top.svg",
    width: 446,
    height: 208,
    className: "absolute top-[100px] right-0 pointer-events-none",
  },
  {
    src: "/images/pattern-squiggly-line-bottom-desktop.svg",
    width: 825,
    height: 400,
    className: "absolute left-0 bottom-0 pointer-events-none",
  },
  {
    src: "/images/pattern-circle.svg",
    width: 217,
    height: 217,
    className: "absolute top-[-100px] left-[100px] pointer-events-none",
  },
  {
    src: "/images/pattern-circle.svg",
    width: 217,
    height: 217,
    className: "absolute top-1/2 right-[350px] pointer-events-none",
  },
] as const;

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<TicketData | null>(null);

  const handleSubmit = (data: TicketData) => {
    setFormData(data);
    setSubmitted(true);
  };

  return (
    <main className="app-shell relative flex min-h-screen w-full items-center justify-center overflow-x-hidden">
      {decorativeImages.map((image, index) => (
        <Image
          key={`${image.src}-${index}`}
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          className={image.className}
          aria-hidden="true"
        />
      ))}

      <div className="w-full py-8">
        {!submitted ? (
          <TicketForm onSubmit={handleSubmit} />
        ) : (
          formData && <TicketDisplay data={formData} />
        )}
      </div>
    </main>
  );
}
