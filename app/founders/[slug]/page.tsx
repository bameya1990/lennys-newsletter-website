import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllFounders, getFounderBySlug } from "@/lib/founders";
import ScrollProgress from "@/components/shared/ScrollProgress";
import StoryOpener from "@/components/story/StoryOpener";
import ChapterDivider from "@/components/story/ChapterDivider";
import ChapterBody from "@/components/story/ChapterBody";
import PullQuote from "@/components/story/PullQuote";
import Timeline from "@/components/story/Timeline";
import SourceLink from "@/components/story/SourceLink";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllFounders().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const founder = getFounderBySlug(slug);
  if (!founder) return {};
  return {
    title: `${founder.name} — ${founder.company} | Founder Origins`,
    description: founder.headline,
    openGraph: {
      title: `${founder.name} — ${founder.company}`,
      description: founder.headline,
      images: [`https://img.youtube.com/vi/${founder.videoId}/maxresdefault.jpg`],
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const founder = getFounderBySlug(slug);
  if (!founder) notFound();

  return (
    <main data-founder={founder.slug}>
      <ScrollProgress />

      <StoryOpener founder={founder} />

      {/* Chapters */}
      {founder.chapters.map((chapter, i) => (
        <article key={chapter.id}>
          <ChapterDivider
            number={i + 1}
            title={chapter.title}
            accent={founder.accent}
          />
          <ChapterBody body={chapter.body} />
          {chapter.pullQuote && (
            <PullQuote
              quote={chapter.pullQuote}
              attribution={chapter.pullQuoteAttribution}
              accent={founder.accent}
            />
          )}
        </article>
      ))}

      <Timeline events={founder.timeline} accent={founder.accent} />

      <SourceLink
        podcastDate={founder.podcastDate}
        youtubeUrl={founder.youtubeUrl}
        sourceFile={founder.sourceFile}
      />
    </main>
  );
}
