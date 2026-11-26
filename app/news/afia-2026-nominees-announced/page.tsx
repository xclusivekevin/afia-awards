import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Btn } from "@/components/ui";
import Breadcrumbs from "@/components/Breadcrumbs";
import Ankara from "@/components/Ankara";
import { AFIA } from "@/lib/event";
import { CATEGORIES_2026, TOTAL_NOMINEES, TOTAL_COUNTRIES } from "@/lib/nominees";

/**
 * The AFIA 2026 nominees press release, Version B, as sent by Gina to Catherine
 * on 26 November 2026 and approved by Kevin. Published here directly by Gina
 * (Kevin, 26 Nov 2026), because the awards Instagram is suspended and major AFIA
 * news goes out through this site and the Summit page.
 *
 * The full list renders from lib/nominees.ts, so the release can never drift from
 * the nominees page. Two blanks in the emailed copy are settled from lib/event.ts:
 * there is no registration (free on YouTube, no sign-in), and the media contact is
 * the awards inbox. No start time: Kevin, 19 Nov, "stick with only the date".
 */

const SLUG = "/news/afia-2026-nominees-announced";
const TITLE = "AFIA 2026 nominees announced: the full list";
const DESC = `The African Food Network names ${TOTAL_NOMINEES} nominees from ${TOTAL_COUNTRIES} countries for the African Food Influencers Awards 2026. Winners announced online, 12 December.`;
const PUBLISHED = "2026-11-27";

export const metadata: Metadata = {
  title: "AFIA 2026 Nominees: The Full List",
  description: DESC,
  alternates: { canonical: SLUG },
  openGraph: { title: TITLE, description: DESC, type: "article", url: SLUG, publishedTime: PUBLISHED },
};

const TRACK_NAMES: Record<string, string> = {
  culinary: "Track 1: Culinary Excellence",
  media: "Track 2: Media and Influence",
  brands: "Track 3: Brands and Innovation",
  legacy: "Track 4: Future and Legacy",
};

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const FAQ: [string, string][] = [
  ["When are the AFIA 2026 winners announced?", `At an online ceremony on ${AFIA.dateLong}. ${AFIA.watchHow}`],
  ["How are the AFIA 2026 winners chosen?", "By an independent jury of food industry professionals. There is no public vote and nomination is free. Sponsors have no say in the result."],
  ["Who organises the African Food Influencers Awards?", "The African Food Network, a pan-African food media and events company that also runs the African Food and Drinks Festival and the African Food Summit and Expo."],
  ["Is AFIA 2026 a physical event?", "No. AFIA 2026 is held online. The 2027 edition, in Lagos on Saturday 6 November 2027, will be the first live ceremony."],
  ["Who can be nominated for AFIA?", "People and brands of African descent, on the continent or in the diaspora, who promote African food and culture."],
  ["Where can I see the full list of AFIA 2026 nominees?", "On the nominees page of this site, which carries every nominee with a short note on their work."],
];

export default function NomineesRelease() {
  const tracks = Object.keys(TRACK_NAMES).map((t) => ({
    t,
    cats: CATEGORIES_2026.filter((c) => c.track === t),
  }));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: TITLE,
      description: DESC,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      mainEntityOfPage: `${AFIA.url}${SLUG}`,
      image: [`${AFIA.url}/img/nominee-wall.webp`],
      author: { "@type": "Organization", name: AFIA.organiser, url: AFIA.organiserUrl },
      publisher: { "@type": "Organization", name: AFIA.organiser, url: AFIA.organiserUrl, logo: { "@type": "ImageObject", url: `${AFIA.url}/img/Awards-Logo-01.png` } },
      about: { "@type": "Event", name: AFIA.name, startDate: AFIA.startDateOnly },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs trail={[["Press and media", "/press"], ["Nominees announced", SLUG]]} />
      <PageHero
        eyebrow="Press release · 27 November 2026"
        title="AFIA 2026 nominees announced"
        sub="The full list for the African Food Influencers Awards 2026."
        image="/img/nominee-wall.webp"
      />

      <section className="dark section relative overflow-hidden">
        <Ankara side="left" />
        <Ankara side="right" />
        <article className="container prose relative z-[2] max-w-3xl">
          <p>
            <strong>LAGOS, Friday 27 November 2026.</strong> The African Food Network has announced the{" "}
            {TOTAL_NOMINEES} nominees for the African Food Influencers Awards 2026 (AFIA 2026). The nominees come
            from {TOTAL_COUNTRIES} countries and compete in {AFIA.awards} categories, and the winners will be
            named at a free online ceremony on {AFIA.dateLong}.
          </p>
          <p>
            AFIA recognises chefs, restaurants, influencers, writers, food and drinks brands, entrepreneurs and
            community kitchens that promote African food on the continent and across the diaspora. An
            independent jury chooses the winners. There is no public vote and nomination is free. Sponsors have
            no influence on the outcome.
          </p>
          <p>
            This year&rsquo;s list includes Khufu&rsquo;s in Cairo, the first Egyptian restaurant to rank first
            on MENA&rsquo;s 50 Best Restaurants; Shwen Shwen by Maria Bradford, a 2026 Michelin Bib Gourmand
            winner; Wawira Njiru, whose Food4Education says it feeds 700,000 children a day in Kenya; and
            Gebisa Ejeta, the World Food Prize laureate.
          </p>
          <p>
            &ldquo;Most lists about African food leave out the people actually feeding Africa,&rdquo; said Kevin
            Eze, founder of the African Food Network. &ldquo;This one does not.&rdquo;
          </p>

          <h2>AFIA 2026 nominees: the full list</h2>
          {tracks.map(({ t, cats }) => (
            <div key={t}>
              <h3>{TRACK_NAMES[t]}</h3>
              {cats.map((c) => (
                <p key={c.name}>
                  <em>
                    <Link href={`/nominees#${slug(c.name)}`} className="ink-gold underline">{c.name}</Link>:
                  </em>{" "}
                  {[...c.nominees]
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map((x) => `${x.name} (${x.country})`)
                    .join("; ")}
                </p>
              ))}
            </div>
          ))}

          <h2>Questions people ask</h2>
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}

          <h2>Key facts</h2>
          <ul>
            <li>African Food Influencers Awards 2026 (AFIA 2026), second edition, organised by the African Food Network</li>
            <li>{TOTAL_NOMINEES} nominees, {TOTAL_COUNTRIES} countries, {AFIA.awards} categories, {AFIA.tracks} tracks</li>
            <li>Winners chosen by an independent jury; no public vote</li>
            <li>Online ceremony, {AFIA.dateLong}, free to watch</li>
            <li>AFN 100 2026 published Sunday 13 December 2026</li>
            <li>AFIA 2027: Lagos, Saturday 6 November 2027, the first live ceremony</li>
          </ul>

          <h3>Media contact</h3>
          <p>
            African Food Network,{" "}
            <a href={`mailto:${AFIA.email}`} className="ink-gold underline">{AFIA.email}</a>
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Btn href="/nominees">Meet the nominees</Btn>
            <Btn href="/2026-awards" variant="outline">How to watch</Btn>
          </div>
        </article>
      </section>
    </>
  );
}
