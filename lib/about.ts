// About page: the section content that is not in the website package. PLACEHOLDER from our side, to be confirmed
// with the client (governance structure follows the association organigram in the Figma deck).
import type { Lang } from "./copy";

type Dept = { name: string; line: string };

export type AboutText = {
  metaTitle: string;
  metaDescription: string;
  crumbHome: string;
  crumbAbout: string;
  cta: string;
  chips: [string, string, string, string];
  structureLabel: string;
  assembly: Dept;
  board: Dept;
  boardRoles: [string, string, string, string];
  ceo: Dept;
  committees: Dept;
  tbc: string;
  honourEyebrow: string;
  honourTitle: string;
  honourLead: string;
  honourRole: string;
  honourTbc: string;
  teamEyebrow: string;
  teamTitle: string;
  teamLead: string;
  teamCeoRole: string;
  depts: [Dept, Dept, Dept, Dept, Dept];
  headOf: string; // {n} = the department
  ctaTitle: string;
  ctaBody: string;
};

export const aboutText: Record<Lang, AboutText> = {
  en: {
    metaTitle: "About BIJAL: story, governance, Comité d’Honneur and team",
    metaDescription: "Who BIJAL is: its purpose, its governance, the Comité d’Honneur and the team behind the Japan–Luxembourg business initiative.",
    crumbHome: "Home",
    crumbAbout: "About BIJAL",
    cta: "Read more about BIJAL",
    chips: ["Our story", "Governance", "Comité d’Honneur", "Team"],
    structureLabel: "How BIJAL is organised",
    assembly: { name: "General Assembly of Members", line: "Every member of the association." },
    board: { name: "Board of Directors", line: "Sets the strategy and oversees the secretariat." },
    boardRoles: ["Chairman / President", "Vice-Chairman", "Treasurer", "Secretary"],
    ceo: { name: "CEO / Secretary General", line: "Runs the secretariat day to day." },
    committees: { name: "Technical committees & working groups", line: "Work on specific sectors and projects with the CEO." },
    tbc: "Name to be confirmed",
    honourEyebrow: "Comité d’Honneur",
    honourTitle: "People who lend BIJAL their name and their support",
    honourLead: "Honorary members from Japan and Luxembourg will be announced here once they have confirmed.",
    honourRole: "Honorary member",
    honourTbc: "To be announced",
    teamEyebrow: "Team",
    teamTitle: "The people who run BIJAL day to day",
    teamLead: "The CEO and Secretary General leads five departments. The Luxembourg Secretariat and the Japan Desk work together.",
    teamCeoRole: "CEO / Secretary General",
    depts: [
      { name: "Business Affairs", line: "Membership and sponsorship" },
      { name: "Legal & Public Affairs", line: "Policy and advocacy" },
      { name: "Marketing & Communications", line: "Brand and publications" },
      { name: "Events & Training", line: "Conferences and academy" },
      { name: "Operations & Finance", line: "Finance, HR and IT" },
    ],
    headOf: "Head of {n}",
    ctaTitle: "Want to know more about BIJAL?",
    ctaBody: "The secretariat answers questions about membership, governance and partnerships.",
  },
  fr: {
    metaTitle: "À propos de BIJAL : histoire, gouvernance, Comité d’Honneur et équipe",
    metaDescription: "Qui est BIJAL : sa raison d’être, sa gouvernance, le Comité d’Honneur et l’équipe derrière l’initiative d’affaires Japon–Luxembourg.",
    crumbHome: "Accueil",
    crumbAbout: "À propos de BIJAL",
    cta: "En savoir plus sur BIJAL",
    chips: ["Notre histoire", "Gouvernance", "Comité d’Honneur", "Équipe"],
    structureLabel: "L’organisation de BIJAL",
    assembly: { name: "Assemblée générale des membres", line: "Tous les membres de l’association." },
    board: { name: "Conseil d’administration", line: "Définit la stratégie et supervise le secrétariat." },
    boardRoles: ["Président", "Vice-président", "Trésorier", "Secrétaire"],
    ceo: { name: "Directeur général / Secrétaire général", line: "Dirige le secrétariat au quotidien." },
    committees: { name: "Comités techniques et groupes de travail", line: "Travaillent sur des secteurs et des projets précis avec la direction générale." },
    tbc: "Nom à confirmer",
    honourEyebrow: "Comité d’Honneur",
    honourTitle: "Celles et ceux qui prêtent à BIJAL leur nom et leur soutien",
    honourLead: "Les membres d’honneur du Japon et du Luxembourg seront annoncés ici après confirmation.",
    honourRole: "Membre d’honneur",
    honourTbc: "À annoncer",
    teamEyebrow: "Équipe",
    teamTitle: "Les personnes qui font vivre BIJAL au quotidien",
    teamLead: "Le directeur général pilote cinq départements. Le secrétariat luxembourgeois et le Japan Desk travaillent ensemble.",
    teamCeoRole: "Directeur général / Secrétaire général",
    depts: [
      { name: "Affaires commerciales", line: "Adhésions et sponsoring" },
      { name: "Affaires juridiques et publiques", line: "Politiques publiques et plaidoyer" },
      { name: "Marketing et communication", line: "Marque et publications" },
      { name: "Événements et formation", line: "Conférences et académie" },
      { name: "Opérations et finances", line: "Finances, RH et informatique" },
    ],
    headOf: "Responsable {n}",
    ctaTitle: "Une question sur BIJAL ?",
    ctaBody: "Le secrétariat répond aux questions sur l’adhésion, la gouvernance et les partenariats.",
  },
  ja: {
    metaTitle: "BIJALについて：理念、ガバナンス、名誉委員会、チーム",
    metaDescription: "BIJALの理念、ガバナンス、名誉委員会（Comité d’Honneur）、日本・ルクセンブルクのビジネスイニシアティブを支えるチームをご紹介します。",
    crumbHome: "ホーム",
    crumbAbout: "BIJALについて",
    cta: "BIJALについて詳しく見る",
    chips: ["私たちの歩み", "ガバナンス", "名誉委員会", "チーム"],
    structureLabel: "BIJALの運営体制",
    assembly: { name: "会員総会", line: "すべての会員で構成します。" },
    board: { name: "理事会", line: "戦略を決定し、事務局を監督します。" },
    boardRoles: ["会長", "副会長", "会計", "書記"],
    ceo: { name: "事務局長（CEO）", line: "事務局の日常運営を担います。" },
    committees: { name: "専門委員会・ワーキンググループ", line: "事務局長とともに、分野別・プロジェクト別に活動します。" },
    tbc: "氏名は確認後に掲載",
    honourEyebrow: "名誉委員会（Comité d’Honneur）",
    honourTitle: "BIJALに名前と支援を寄せてくださる方々",
    honourLead: "日本とルクセンブルクの名誉委員は、確認でき次第こちらに掲載します。",
    honourRole: "名誉委員",
    honourTbc: "近日発表",
    teamEyebrow: "チーム",
    teamTitle: "BIJALを日々支えるメンバー",
    teamLead: "事務局長が5つの部門を統括します。ルクセンブルク事務局と日本デスクが連携して運営します。",
    teamCeoRole: "事務局長（CEO）",
    depts: [
      { name: "事業開発部", line: "会員・スポンサー担当" },
      { name: "法務・渉外部", line: "政策提言・アドボカシー" },
      { name: "マーケティング・広報部", line: "ブランド・刊行物" },
      { name: "イベント・研修部", line: "会議・アカデミー" },
      { name: "運営・財務部", line: "財務・人事・IT" },
    ],
    headOf: "{n}責任者",
    ctaTitle: "BIJALについてご質問はありますか。",
    ctaBody: "会員制度、ガバナンス、パートナーシップについて、事務局がお答えします。",
  },
};
