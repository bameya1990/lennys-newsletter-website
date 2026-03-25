export interface Chapter {
  id: string;
  title: string;
  body: string;
  pullQuote?: string;
  pullQuoteAttribution?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface FounderStat {
  label: string;
  value: string;
}

export interface Founder {
  slug: string;
  name: string;
  company: string;
  role: string;
  accent: string;
  tagline: string;
  headline: string;
  podcastDate: string;
  youtubeUrl: string;
  videoId: string;
  stats: FounderStat[];
  timeline: TimelineEvent[];
  chapters: Chapter[];
  sourceFile: string;
}
