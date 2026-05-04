import Image from "next/image";
import type { TicketData } from "@/types/ticket";
import BrandLogo from "./BrandLogo";

type TicketDisplayProps = {
  data: TicketData;
};

export default function TicketDisplay({ data }: TicketDisplayProps) {
  return (
    <section className="relative z-20 mx-auto w-[90%] max-w-[800px] p-4">
      <div className="mb-8 flex justify-center">
        <BrandLogo />
      </div>

      <header className="mb-16 text-center md:mb-24">
        <h1 className="mb-6 text-3xl font-bold md:text-5xl">
          Congrats, <span className="gradient-text">{data.name}</span>! Your Ticket is Ready
        </h1>
        <p className="mx-auto max-w-[620px] text-xl">
          We&apos;ve emailed your ticket to{" "}
          <span className="text-orange-500">{data.email}</span> and will send updates in
          the run up to the event.
        </p>
      </header>

      <article className="ticket-card relative mx-auto grid max-w-[500px] grid-cols-[1fr_auto] overflow-hidden rounded-lg p-4">
        <div className="flex min-w-0 flex-col">
          <div className="mb-1 flex items-center gap-3 text-[1.5rem] font-bold leading-none md:text-[2.25rem]">
            <Image src="/images/logo-mark.svg" alt="" width={40} height={40} aria-hidden="true" />
            <span>Coding Conf</span>
          </div>

          <p className="mb-auto pl-[52px] text-sm text-neutral-300">
            Jan 31, 2025 / Austin, TX
          </p>

          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={data.image}
              alt={`${data.name} avatar`}
              width={65}
              height={65}
              className="h-[52px] w-[52px] rounded-xl object-cover md:h-[65px] md:w-[65px]"
              unoptimized
            />
            <div className="min-w-0">
              <p className="truncate text-xl font-medium md:text-2xl">{data.name}</p>
              <div className="flex min-w-0 items-center gap-2 text-neutral-300">
                <Image src="/images/icon-github.svg" alt="" width={20} height={20} aria-hidden="true" />
                <span className="truncate">{data.githubUsername}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="ticket-number self-center pl-3 text-xl text-neutral-300 md:text-[1.75rem]">
          #01609
        </p>
      </article>
    </section>
  );
}
