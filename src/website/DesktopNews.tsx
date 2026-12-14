import { ArrowUpRight, CalendarDays, ExternalLink, Newspaper } from "lucide-react";
import { news } from "@/config/content";
import { newsUrl } from "@/config/site";
import { Eyebrow, StartTicks, Trajectory } from "@/components/Decor";
import { Cloud, Squiggle, Star } from "@/components/Kids";
import { NewsArt } from "@/components/NewsArt";
import { Reveal } from "@/components/Reveal";
import { btn } from "@/components/ui";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

/** Compact by design: heading + one card fit a 1366×768 laptop screen below the sticky header. */
export function DesktopNews() {
  return (
    <section id="news" aria-labelledby="news-title" className="relative pb-24 xl:pb-28">
      <Container>
        <Reveal className="flex items-end justify-between gap-10">
          <div>
            <Eyebrow index="03">{news.eyebrow}</Eyebrow>
            <h2 id="news-title" className="mt-5 text-[38px] font-black xl:text-[42px]">
              {news.title}
            </h2>
          </div>
          <p className="max-w-[430px] pb-1.5 text-[15.5px] leading-relaxed text-muted">{news.subtitle}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-9">
          <article
            aria-labelledby="news-card-title"
            className="relative grid min-h-[300px] grid-cols-12 overflow-hidden rounded-[88px_36px_88px_36px] bg-white shadow-soft"
          >
            {/* Wavy sky panel behind the illustration */}
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-[46%] text-sky-soft"
              aria-hidden="true"
            >
              <path d="M0 0H350C392 48 328 100 360 152S334 252 378 300H0Z" fill="currentColor" />
            </svg>
            <Cloud className="drift absolute left-[6%] top-6 h-10 w-16" />
            <Star className="wiggle absolute left-[36%] top-8 h-7 w-7" color="#FF9C86" />
            <StartTicks className="absolute bottom-8 left-10 h-3 w-14 text-blue/30" />

            <div className="relative col-span-5 flex items-center justify-center py-6 pr-6">
              <NewsArt className="float-soft h-[236px] w-[280px]" />
            </div>

            <div className="relative col-span-7 flex flex-col justify-center py-10 pl-6 pr-14">
              <Trajectory
                className="absolute -right-4 bottom-2 h-[110px] w-[200px] text-sun-deep/50"
                d="M8 104C70 96 130 70 190 16"
                viewBox="0 0 200 110"
              />
              <Star className="wiggle absolute right-12 top-9 h-6 w-6" />

              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-sun-soft px-3.5 py-1.5 text-[13.5px] font-extrabold text-[#b07800]">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                2026–2027
              </p>
              <div className="mt-4 flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 -rotate-6 items-center justify-center rounded-[18px_18px_18px_6px] bg-blue text-white shadow-[0_5px_0_#2140a6]">
                  <Newspaper className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 id="news-card-title" className="text-[30px] font-black xl:text-[32px]">
                  {news.cardTitle}
                </h3>
              </div>
              <Squiggle className="mt-3 h-2.5 w-24" color="#FFD95E" />
              <p className="mt-3 max-w-[440px] text-[16px] leading-relaxed text-muted">{news.cardText}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={newsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(btn.primary, "group h-[52px] px-7 text-[16px]")}
                >
                  <Newspaper className="h-[18px] w-[18px]" aria-hidden="true" />
                  {news.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-navy/55">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {news.note}
                </span>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
