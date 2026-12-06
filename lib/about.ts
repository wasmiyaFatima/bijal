// About page content: the BIJAL "Governance and Community" PowerPoint (English and French slides).
// The Japanese is our translation of the same slides, to be reviewed by a native speaker.
import type { Lang } from "./copy";

type Item = { name: string; line: string };

export type AboutText = {
  metaTitle: string;
  metaDescription: string;
  crumbHome: string;
  crumbAbout: string;
  cta: string;
  chips: [string, string, string, string];
  // 01 Introduction
  introHeadline: string;
  introBody: string;
  missionLabel: string;
  mission: [string, string, string, string];
  visionLabel: string;
  vision: string;
  // 02 Governance
  govEyebrow: string;
  govTitle: string;
  govLead: string;
  principlesLabel: string;
  principles: [string, string, string, string, string];
  structureLabel: string;
  structure: [Item, Item, Item, Item];
  govNote: string;
  // 03 Comité d'Honneur
  honourEyebrow: string;
  honourTitle: string;
  honourLead: string;
  roleLabel: string;
  roles: [string, string, string, string];
  compositionLabel: string;
  composition1: string;
  composition2: string;
  honourStatus: string;
  // 04 Team
  teamEyebrow: string;
  teamTitle: string;
  teamLead: string;
  areas: [Item, Item, Item, Item];
  commitmentLabel: string;
  commitment: string;
  // closing band
  ctaTitle: string;
  ctaBody: string;
};

export const aboutText: Record<Lang, AboutText> = {
  en: {
    metaTitle: "About BIJAL: introduction, governance, Comité d’Honneur and team",
    metaDescription: "BIJAL is a professional platform for collaboration, knowledge sharing and excellence between Japan and Luxembourg. Its mission, governance, Comité d’Honneur and team.",
    crumbHome: "Home",
    crumbAbout: "About BIJAL",
    cta: "Read more about BIJAL",
    chips: ["Introduction", "Governance", "Comité d’Honneur", "Our Team"],
    introHeadline: "A professional platform for collaboration, knowledge sharing and excellence.",
    introBody: "BIJAL connects members and stakeholders, promotes best practices, and supports sustainable community development.",
    missionLabel: "Our mission",
    mission: ["Connect professionals and stakeholders", "Promote innovation and best practices", "Facilitate knowledge exchange", "Support sustainable development"],
    visionLabel: "Our vision",
    vision: "To be a trusted reference for excellence, collaboration and positive community impact.",
    govEyebrow: "Framework",
    govTitle: "Governance",
    govLead: "A transparent framework supports accountability, clear direction and effective decisions.",
    principlesLabel: "Governance principles",
    principles: ["Transparency and integrity", "Member representation", "Strategic leadership", "Diverse perspectives", "Long-term sustainability"],
    structureLabel: "Governance structure",
    structure: [
      { name: "General Assembly", line: "Sets priorities and elects governing bodies" },
      { name: "Board of Directors", line: "Defines strategy and oversees implementation" },
      { name: "Executive Management", line: "Leads daily operations and stakeholder engagement" },
      { name: "Comité d’Honneur", line: "Advises on strategy and contributes to BIJAL’s reputation and reach" },
    ],
    govNote: "Board and advisory profiles will be published once confirmed.",
    honourEyebrow: "Advisory",
    honourTitle: "Comité d’Honneur",
    honourLead: "Distinguished leaders lend their experience and reputation in support of BIJAL’s mission.",
    roleLabel: "Role",
    roles: ["Provide strategic guidance", "Promote BIJAL internationally", "Build credibility and visibility", "Support initiatives and partnerships"],
    compositionLabel: "Composition",
    composition1: "Respected professionals from business, academia, public institutions and civil society, united by BIJAL’s values and objectives.",
    composition2: "Their expertise supports BIJAL’s growth and recognition.",
    honourStatus: "Honorary members will be announced here once confirmed.",
    teamEyebrow: "People",
    teamTitle: "Our Team",
    teamLead: "A dedicated team serves members, partners and the wider community.",
    areas: [
      { name: "Leadership", line: "Strategy and stakeholder relations" },
      { name: "Operations", line: "Membership services and event coordination" },
      { name: "Communications & Partnerships", line: "External relations and strategic partnerships" },
      { name: "Projects & Development", line: "Programs, innovation and community engagement" },
    ],
    commitmentLabel: "Commitment",
    commitment: "Excellence, collaboration and meaningful impact.",
    ctaTitle: "Want to know more about BIJAL?",
    ctaBody: "The secretariat answers questions about membership, governance and partnerships.",
  },
  fr: {
    metaTitle: "À propos de BIJAL : présentation, gouvernance, Comité d’honneur et équipe",
    metaDescription: "BIJAL est une plateforme professionnelle qui favorise la collaboration, le partage des connaissances et l’excellence entre le Japon et le Luxembourg. Sa mission, sa gouvernance, son Comité d’honneur et son équipe.",
    crumbHome: "Accueil",
    crumbAbout: "À propos de BIJAL",
    cta: "En savoir plus sur BIJAL",
    chips: ["Présentation", "Gouvernance", "Comité d’honneur", "Notre équipe"],
    introHeadline: "Une plateforme professionnelle qui favorise la collaboration, le partage des connaissances et l’excellence.",
    introBody: "BIJAL relie les membres et les parties prenantes, promeut les bonnes pratiques et soutient le développement durable de la communauté.",
    missionLabel: "Notre mission",
    mission: ["Relier les professionnels et les parties prenantes", "Promouvoir l’innovation et les bonnes pratiques", "Faciliter le partage des connaissances", "Soutenir un développement durable"],
    visionLabel: "Notre vision",
    vision: "Devenir une référence reconnue pour l’excellence, la collaboration et son impact positif sur la communauté.",
    govEyebrow: "Cadre",
    govTitle: "Gouvernance",
    govLead: "Un cadre transparent favorise la responsabilité, une orientation claire et des décisions efficaces.",
    principlesLabel: "Principes de gouvernance",
    principles: ["Transparence et intégrité", "Représentation des membres", "Leadership stratégique", "Diversité des points de vue", "Durabilité à long terme"],
    structureLabel: "Structure de gouvernance",
    structure: [
      { name: "Assemblée générale", line: "Organe décisionnel des membres ; élit le Conseil." },
      { name: "Conseil d’administration", line: "Définit la stratégie et supervise sa mise en œuvre." },
      { name: "Direction exécutive", line: "Gère les activités quotidiennes et les relations avec les parties prenantes." },
      { name: "Comité d’honneur", line: "Conseille sur la stratégie et contribue au rayonnement de BIJAL." },
    ],
    govNote: "Les profils du conseil d’administration et du conseil consultatif seront publiés après confirmation.",
    honourEyebrow: "Conseil consultatif",
    honourTitle: "Comité d’honneur",
    honourLead: "Des personnalités reconnues mettent leur expérience et leur réputation au service de la mission de BIJAL.",
    roleLabel: "Rôle",
    roles: ["Fournir des conseils stratégiques", "Promouvoir BIJAL à l’international", "Renforcer sa crédibilité et sa visibilité", "Soutenir les initiatives et les partenariats"],
    compositionLabel: "Composition",
    composition1: "Des professionnels reconnus du monde des affaires, du milieu universitaire, des institutions publiques et de la société civile, réunis autour des valeurs et des objectifs de BIJAL.",
    composition2: "Leur expertise contribue au développement et au rayonnement de BIJAL.",
    honourStatus: "Les membres d’honneur seront annoncés ici après confirmation.",
    teamEyebrow: "Équipe",
    teamTitle: "Notre équipe",
    teamLead: "Une équipe engagée accompagne les membres, les partenaires et l’ensemble de la communauté.",
    areas: [
      { name: "Direction", line: "Orientation stratégique et relations avec les parties prenantes" },
      { name: "Opérations", line: "Services aux membres et coordination des événements" },
      { name: "Communication et partenariats", line: "Relations externes et partenariats stratégiques" },
      { name: "Projets et développement", line: "Gestion des programmes, innovation et engagement communautaire" },
    ],
    commitmentLabel: "Engagement",
    commitment: "Excellence, collaboration et impact concret.",
    ctaTitle: "Une question sur BIJAL ?",
    ctaBody: "Le secrétariat répond aux questions sur l’adhésion, la gouvernance et les partenariats.",
  },
  ja: {
    metaTitle: "BIJALについて：はじめに、ガバナンス、名誉委員会、チーム",
    metaDescription: "BIJALは、日本とルクセンブルクの間で協働、知識共有、卓越性を支えるプロフェッショナルのためのプラットフォームです。ミッション、ガバナンス、名誉委員会（Comité d’Honneur）、チームをご紹介します。",
    crumbHome: "ホーム",
    crumbAbout: "BIJALについて",
    cta: "BIJALについて詳しく見る",
    chips: ["はじめに", "ガバナンス", "名誉委員会", "私たちのチーム"],
    introHeadline: "協働、知識共有、卓越性を支える、プロフェッショナルのためのプラットフォーム。",
    introBody: "BIJALは、会員と関係者をつなぎ、ベストプラクティスを広め、持続可能なコミュニティの発展を支えます。",
    missionLabel: "ミッション",
    mission: ["専門家と関係者をつなぐ", "イノベーションとベストプラクティスを推進する", "知識の交換を促す", "持続可能な発展を支える"],
    visionLabel: "ビジョン",
    vision: "卓越性、協働、そして地域社会への好影響において、信頼される存在になること。",
    govEyebrow: "枠組み",
    govTitle: "ガバナンス",
    govLead: "透明性のある枠組みが、説明責任、明確な方向性、効果的な意思決定を支えます。",
    principlesLabel: "ガバナンスの原則",
    principles: ["透明性と誠実さ", "会員の代表性", "戦略的リーダーシップ", "多様な視点", "長期的な持続可能性"],
    structureLabel: "ガバナンス体制",
    structure: [
      { name: "会員総会", line: "優先事項を決定し、運営機関を選出します。" },
      { name: "理事会", line: "戦略を定め、その実行を監督します。" },
      { name: "執行部", line: "日常の運営と関係者との対話を担います。" },
      { name: "名誉委員会（Comité d’Honneur）", line: "戦略について助言し、BIJALの評価と認知の向上に貢献します。" },
    ],
    govNote: "理事会およびアドバイザリーボードの構成は、確定後に掲載します。",
    honourEyebrow: "アドバイザリー",
    honourTitle: "名誉委員会（Comité d’Honneur）",
    honourLead: "著名なリーダーたちが、その経験と信望をもってBIJALの使命を支えます。",
    roleLabel: "役割",
    roles: ["戦略的な助言を行う", "BIJALを国際的に発信する", "信頼性と認知度を高める", "取り組みとパートナーシップを支える"],
    compositionLabel: "構成",
    composition1: "ビジネス、学術界、公的機関、市民社会の尊敬される専門家で構成され、BIJALの価値観と目的のもとに集います。",
    composition2: "その専門性が、BIJALの成長と認知を後押しします。",
    honourStatus: "名誉委員は、確認でき次第こちらに掲載します。",
    teamEyebrow: "メンバー",
    teamTitle: "私たちのチーム",
    teamLead: "献身的なチームが、会員、パートナー、そして広く地域社会に応えます。",
    areas: [
      { name: "リーダーシップ", line: "戦略と関係者との関係" },
      { name: "運営", line: "会員サービスとイベントの調整" },
      { name: "広報・パートナーシップ", line: "対外関係と戦略的パートナーシップ" },
      { name: "プロジェクト・開発", line: "プログラム、イノベーション、地域との連携" },
    ],
    commitmentLabel: "コミットメント",
    commitment: "卓越性、協働、そして意味のあるインパクト。",
    ctaTitle: "BIJALについてご質問はありますか。",
    ctaBody: "会員制度、ガバナンス、パートナーシップについて、事務局がお答えします。",
  },
};
