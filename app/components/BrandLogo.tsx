import Image from "next/image";

type BrandLogoProps = {
  variant?: "full" | "mark";
};

export default function BrandLogo({ variant = "full" }: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <div className="flex items-center justify-center gap-3">
        <Image src="/images/logo-mark.svg" alt="" width={40} height={40} aria-hidden="true" />
        <span className="text-2xl font-bold">Coding Conf</span>
      </div>
    );
  }

  return (
    <Image
      src="/images/logo-full.svg"
      alt="Coding Conf"
      width={209}
      height={30}
      priority
    />
  );
}
