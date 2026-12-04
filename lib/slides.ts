// Hero carousel: placeholder slide text from our side. To be confirmed with the client.
// Slide 1 is the existing hero (its copy is in lib/copy.ts); these are slides 2 onward.
import type { Lang } from "./copy";

type Text = { eyebrow: string; title: string; line: string; cta: string };

export type SlideId = "membership" | "events" | "hub" | "desks";

export const slideMeta: Record<SlideId, { href: string; photo: { src: string; width: number; height: number; alt: string; position: string } }> = {
  membership: {
    href: "#membership",
    photo: { src: "/photos/flags-sunset-1600.webp", width: 1600, height: 900, alt: "The flags of Luxembourg and Japan side by side at sunrise", position: "58% 50%" },
  },
  events: {
    href: "#events",
    photo: { src: "/photos/eu-building-1600.webp", width: 1600, height: 900, alt: "Flags in front of a glass institutional building at dawn", position: "60% 50%" },
  },
  hub: {
    href: "#hub",
    photo: { src: "/photos/ai-hand-1600.webp", width: 1600, height: 900, alt: "A robotic hand and a human hand reaching toward each other over a city skyline", position: "72% 50%" },
  },
  desks: {
    href: "#japan-desk",
    photo: { src: "/photos/lux-grund-1254.webp", width: 1254, height: 1254, alt: "The Grund quarter of Luxembourg City by the Alzette", position: "50% 58%" },
  },
};

export const slideOrder: SlideId[] = ["membership", "events", "hub", "desks"];

export const slideText: Record<Lang, Record<SlideId, Text>> = {
  en: {
    membership: { eyebrow: "Founding membership", title: "Be among the first to shape the Japan–Luxembourg network", line: "Join the founding members and help set the agenda for the first year.", cta: "Become a member" },
    events: { eyebrow: "Events & convening", title: "Where Japan and Luxembourg meet to do business", line: "Forums, summits and dinners that turn introductions into projects.", cta: "Upcoming events" },
    hub: { eyebrow: "The BIJAL Business Hub", title: "Directory, matchmaking and opportunities in one place", line: "Tools for members to find each other and move from introduction to action.", cta: "Explore the hub" },
    desks: { eyebrow: "Market desks", title: "Your starting point for Japan or Luxembourg", line: "Practical orientation for companies entering either market.", cta: "Visit the desks" },
  },
  fr: {
    membership: { eyebrow: "Adhésion fondatrice", title: "Soyez parmi les premiers à façonner le réseau Japon–Luxembourg", line: "Rejoignez les membres fondateurs et contribuez à définir la première année.", cta: "Devenir membre" },
    events: { eyebrow: "Événements et rencontres", title: "Là où le Japon et le Luxembourg se rencontrent pour entreprendre", line: "Forums, sommets et dîners qui transforment les rencontres en projets.", cta: "Événements à venir" },
    hub: { eyebrow: "Le Business Hub BIJAL", title: "Annuaire, mises en relation et opportunités au même endroit", line: "Des outils pour que les membres se retrouvent et passent de la rencontre à l’action.", cta: "Découvrir le hub" },
    desks: { eyebrow: "Marchés", title: "Votre point de départ pour le Japon ou le Luxembourg", line: "Une orientation pratique pour les entreprises qui abordent l’un ou l’autre marché.", cta: "Voir les desks" },
  },
  ja: {
    membership: { eyebrow: "創設会員", title: "日本とルクセンブルクのネットワークを、最初に形づくる一員に", line: "創設会員として参加し、初年度の方向性づくりに関わりませんか。", cta: "会員になる" },
    events: { eyebrow: "イベント・交流", title: "日本とルクセンブルクが出会い、ビジネスが動く場", line: "フォーラム、サミット、ディナーを通じて、出会いをプロジェクトへ。", cta: "イベントを見る" },
    hub: { eyebrow: "BIJALビジネスハブ", title: "ディレクトリ、マッチング、ビジネス機会をひとつに", line: "会員同士の出会いから実行への一歩を支えるツールです。", cta: "ハブを見る" },
    desks: { eyebrow: "市場デスク", title: "日本・ルクセンブルク市場への最初の窓口", line: "どちらの市場にも踏み出す企業のための実践的な案内です。", cta: "デスクを見る" },
  },
};

export const carouselLabels: Record<Lang, { region: string; prev: string; next: string; pause: string; play: string; goto: string; slide: string }> = {
  en: { region: "Highlights", prev: "Previous slide", next: "Next slide", pause: "Pause the slideshow", play: "Play the slideshow", goto: "Go to slide", slide: "Slide" },
  fr: { region: "À la une", prev: "Diapositive précédente", next: "Diapositive suivante", pause: "Mettre le diaporama en pause", play: "Lancer le diaporama", goto: "Aller à la diapositive", slide: "Diapositive" },
  ja: { region: "ハイライト", prev: "前のスライド", next: "次のスライド", pause: "スライドショーを一時停止", play: "スライドショーを再生", goto: "スライドへ移動", slide: "スライド" },
};
