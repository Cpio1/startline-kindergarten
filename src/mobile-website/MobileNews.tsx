import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";
import { news } from "@/config/content";
import { newsUrl } from "@/config/site";
import { Eyebrow } from "@/components/Decor";
import { Cloud, Squiggle, Star } from "@/components/Kids";
import { NewsArt } from "@/components/NewsArt";
import { Reveal } from "@/components/Reveal";
import { mid } from "./ids";
import { MobileContainer } from "./MobileContainer";

export function MobileNews() {
  return (
    <section id={mid("news")} aria-labelledby="m-news-title" className="pb-14">
      <MobileContainer>
        <Reveal y={14}>
          <Eyebrow index="03" className="px-3 py-1 text-[13px]">
            {news.eyebrow}
          </Eyebrow>
          <h2 id="m-news-title" className="mt-3 text-[clamp(23px,7vw,28px)] font-black">
            {news.title}
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{news.subtitle}</p>
        </Reveal>

        <Reveal y={12} className="mt-6">
          <article aria-labelledby="m-news-card-title" className="relative overflow-hidden rounded-[44px_22px_44px_22px] bg-white shadow-soft">
            {/* Wavy sky band holding the illustration */}
            <div className="relative h-[176px]">
              <svg
                viewBox="0 0 360 180"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full text-sky-soft"
                aria-hidden="true"
              >
                <path d="M0 0H360V150C318 182 270 140 222 156S130 186 84 164 22 150 0 166Z" fill="currentColor" />
              </svg>
              <Cloud className="drift absolute left-4 top-4 h-8 w-12" />
              <Star className="wiggle absolute right-5 top-5 h-6 w-6" color="#FF9C86" />
              <NewsArt className="float-soft absolute inset-x-0 bottom-3 mx-auto h-[150px] w-[178px]" />
            </div>

            <div className="relative px-5 pb-6 pt-3">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-sun-soft px-3 py-1 text-[12.5px] font-extrabold text-[#b07800]">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                2026–2027
              </p>
              <h3 id="m-news-card-title" className="mt-3 text-[22px] font-black">
                {news.cardTitle}
              </h3>
              <Squiggle className="mt-2 h-2 w-20" color="#FFD95E" />
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{news.cardText}</p>
              <a
                href={newsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue text-[15px] font-extrabold text-white shadow-[0_4px_0_#2140a6] transition active:translate-y-1 active:shadow-none"
              >
                <Newspaper className="h-[18px] w-[18px]" aria-hidden="true" />
                {news.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-2.5 text-center text-[12.5px] text-navy/50">{news.note}</p>
            </div>
          </article>
        </Reveal>
      </MobileContainer>
    </section>
  );
}
