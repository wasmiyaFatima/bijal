// Frequently asked questions, shown on the home page and the About page and marked up as
// FAQPage structured data. Every answer restates facts already published elsewhere on the site
// (llms.txt, copy.ts, about.ts, contact.ts); nothing new is claimed here.
// Each page has its own questions, so the same answer is never marked up twice.
// The Japanese is our translation, to be reviewed by a native speaker.
import type { Lang } from "./copy";

export type Faq = { q: string; a: string };
export type FaqBlock = { eyebrow: string; title: string; items: Faq[] };

const ADDRESS = "24, boulevard des Scillas, L-2529 Howald, Luxembourg";
const PHONE = "+352 661 45 88 88";

export const homeFaq: Record<Lang, FaqBlock> = {
  en: {
    eyebrow: "FAQ",
    title: "Questions about BIJAL",
    items: [
      {
        q: "What is BIJAL?",
        a: "BIJAL, short for Business Initiative Japan–Luxembourg, is a non-profit association (association sans but lucratif) based in Howald, Luxembourg. It connects companies, startups, investors, institutions and professionals in Japan and Luxembourg through business, innovation, investment and cultural exchange.",
      },
      {
        q: "What does BIJAL do?",
        a: "BIJAL runs a membership network for Japan–Luxembourg business, organizes events, and offers a Japan desk and a Luxembourg desk for organizations exploring either market. A Business Hub for members and a knowledge center of articles, reports and guides are being launched.",
      },
      {
        q: "Who can join BIJAL?",
        a: "BIJAL has five membership categories: Corporate, SME, Startup, Individual and Institutional. To join, share your organization and interests through the contact form, discuss the right category with the team, then complete onboarding with BIJAL.",
      },
      {
        q: "Can BIJAL help my company enter the Japanese or Luxembourg market?",
        a: "Yes. The Japan desk is a starting point for organizations assessing the Japanese market and looking for trusted local connections. The Luxembourg desk helps companies explore Luxembourg as a base for European business, investment and innovation. BIJAL's content is general information and does not replace professional legal, tax or regulatory advice.",
      },
      {
        q: "Where is BIJAL based?",
        a: `BIJAL is registered in Luxembourg at ${ADDRESS}. It works in English, French and Japanese.`,
      },
      {
        q: "How do I contact BIJAL?",
        a: `Use the contact form on bijalconnect.com, or call or WhatsApp BIJAL on ${PHONE}. You can write in English, French or Japanese.`,
      },
    ],
  },
  fr: {
    eyebrow: "FAQ",
    title: "Questions sur BIJAL",
    items: [
      {
        q: "Qu’est-ce que BIJAL ?",
        a: "BIJAL, pour Business Initiative Japan–Luxembourg, est une association sans but lucratif établie à Howald, au Luxembourg. Elle relie entreprises, startups, investisseurs, institutions et professionnels du Japon et du Luxembourg par les affaires, l’innovation, l’investissement et les échanges culturels.",
      },
      {
        q: "Que fait BIJAL ?",
        a: "BIJAL anime un réseau de membres consacré aux relations d’affaires entre le Japon et le Luxembourg, organise des événements et propose une Japan Desk et une Luxembourg Desk aux organisations qui étudient l’un ou l’autre marché. Un Business Hub réservé aux membres et un centre de ressources (articles, rapports, guides) sont en cours de lancement.",
      },
      {
        q: "Qui peut adhérer à BIJAL ?",
        a: "BIJAL propose cinq catégories d’adhésion : entreprises, PME, startups, particuliers et institutions. Pour adhérer, présentez votre organisation et vos intérêts via le formulaire de contact, échangez avec l’équipe sur la catégorie adaptée, puis finalisez votre accueil avec BIJAL.",
      },
      {
        q: "BIJAL peut-elle aider mon entreprise à s’implanter au Japon ou au Luxembourg ?",
        a: "Oui. La Japan Desk est un point de départ pour évaluer le marché japonais et trouver des contacts locaux de confiance. La Luxembourg Desk aide à explorer le Luxembourg comme base européenne pour les affaires, l’investissement et l’innovation. Les informations de BIJAL sont générales et ne remplacent pas un conseil juridique, fiscal ou réglementaire.",
      },
      {
        q: "Où se trouve BIJAL ?",
        a: `BIJAL est établie au Luxembourg, au ${ADDRESS}. Elle travaille en français, en anglais et en japonais.`,
      },
      {
        q: "Comment contacter BIJAL ?",
        a: `Utilisez le formulaire de contact sur bijalconnect.com, ou appelez BIJAL ou écrivez-lui sur WhatsApp au ${PHONE}. Vous pouvez écrire en français, en anglais ou en japonais.`,
      },
    ],
  },
  ja: {
    eyebrow: "よくある質問",
    title: "BIJALについてのよくある質問",
    items: [
      {
        q: "BIJALとは何ですか？",
        a: "BIJAL（Business Initiative Japan–Luxembourg、日本・ルクセンブルク ビジネスイニシアティブ）は、ルクセンブルクのハワルドに拠点を置く非営利団体（association sans but lucratif）です。ビジネス、イノベーション、投資、文化交流を通じて、日本とルクセンブルクの企業、スタートアップ、投資家、機関、専門家をつなぎます。",
      },
      {
        q: "BIJALはどのような活動をしていますか？",
        a: "日本とルクセンブルクのビジネスのための会員ネットワークを運営し、イベントを企画するほか、それぞれの市場を検討する組織に向けて日本デスクとルクセンブルクデスクを設けています。会員向けのビジネスハブと、記事・レポート・ガイドをそろえたナレッジセンターも準備中です。",
      },
      {
        q: "誰がBIJALに入会できますか？",
        a: "会員区分は、企業、中小企業、スタートアップ、個人、機関の5つです。お問い合わせフォームから組織と関心分野をお知らせいただき、適切な会員区分をご相談のうえ、BIJALチームと入会手続きを進めます。",
      },
      {
        q: "BIJALは日本やルクセンブルクへの市場進出を支援できますか？",
        a: "はい。日本デスクは、日本市場を検討し信頼できる現地ネットワークを求める組織のための窓口です。ルクセンブルクデスクは、欧州のビジネス、投資、イノベーションの拠点としてルクセンブルクを検討する企業を支援します。BIJALの情報は一般的な内容であり、法務・税務・規制の専門家による助言に代わるものではありません。",
      },
      {
        q: "BIJALの所在地はどこですか？",
        a: `ルクセンブルクの ${ADDRESS} です。日本語、英語、フランス語で対応しています。`,
      },
      {
        q: "BIJALへの問い合わせ方法は？",
        a: `bijalconnect.com のお問い合わせフォーム、または電話・WhatsApp（${PHONE}）からご連絡ください。日本語、英語、フランス語でお問い合わせいただけます。`,
      },
    ],
  },
};

export const aboutFaq: Record<Lang, FaqBlock> = {
  en: {
    eyebrow: "FAQ",
    title: "About the association",
    items: [
      {
        q: "What does BIJAL stand for?",
        a: "BIJAL stands for Business Initiative Japan–Luxembourg. The name is always written in capitals, and the association's legal name is Business Initiative Japan-Luxembourg, association sans but lucratif.",
      },
      {
        q: "What is BIJAL's mission?",
        a: "BIJAL's mission is to connect professionals and stakeholders, promote innovation and best practices, facilitate knowledge exchange and support sustainable development. Its vision is to be a trusted reference for excellence, collaboration and positive community impact.",
      },
      {
        q: "How is BIJAL governed?",
        a: "BIJAL is governed by a General Assembly, which sets priorities and elects the governing bodies; a Board of Directors, which defines strategy and oversees implementation; and Executive Management, which leads daily operations. A Comité d'Honneur advises the association. Board and advisory profiles will be published once confirmed.",
      },
      {
        q: "What is BIJAL's Comité d'Honneur?",
        a: "The Comité d'Honneur is a group of distinguished leaders who lend their experience and reputation to BIJAL's mission. They provide strategic guidance, promote BIJAL internationally, build its credibility and visibility, and support its initiatives and partnerships.",
      },
    ],
  },
  fr: {
    eyebrow: "FAQ",
    title: "À propos de l’association",
    items: [
      {
        q: "Que signifie BIJAL ?",
        a: "BIJAL signifie Business Initiative Japan–Luxembourg. Le nom s’écrit toujours en capitales ; la dénomination légale est Business Initiative Japan-Luxembourg, association sans but lucratif.",
      },
      {
        q: "Quelle est la mission de BIJAL ?",
        a: "BIJAL a pour mission de relier les professionnels et les parties prenantes, de promouvoir l’innovation et les bonnes pratiques, de faciliter le partage des connaissances et de soutenir un développement durable. Sa vision : devenir une référence reconnue pour l’excellence, la collaboration et son impact positif sur la communauté.",
      },
      {
        q: "Comment BIJAL est-elle gouvernée ?",
        a: "BIJAL est gouvernée par une Assemblée générale, qui fixe les priorités et élit les organes dirigeants ; un Conseil d’administration, qui définit la stratégie et en suit la mise en œuvre ; et une Direction exécutive, qui conduit les opérations courantes. Un Comité d’honneur conseille l’association. Les profils seront publiés après confirmation.",
      },
      {
        q: "Qu’est-ce que le Comité d’honneur de BIJAL ?",
        a: "Le Comité d’honneur réunit des personnalités reconnues qui mettent leur expérience et leur réputation au service de la mission de BIJAL. Elles fournissent des conseils stratégiques, promeuvent BIJAL à l’international, renforcent sa crédibilité et sa visibilité, et soutiennent ses initiatives et partenariats.",
      },
    ],
  },
  ja: {
    eyebrow: "よくある質問",
    title: "団体について",
    items: [
      {
        q: "BIJALは何の略ですか？",
        a: "BIJALは Business Initiative Japan–Luxembourg（日本・ルクセンブルク ビジネスイニシアティブ）の略で、常に大文字で表記します。正式名称は Business Initiative Japan-Luxembourg（association sans but lucratif、非営利団体）です。",
      },
      {
        q: "BIJALの使命は何ですか？",
        a: "専門家と関係者をつなぐこと、イノベーションとベストプラクティスを推進すること、知識の交換を促すこと、持続可能な発展を支えることです。卓越性、協働、そして地域社会への好影響において、信頼される存在になることを目指しています。",
      },
      {
        q: "BIJALはどのように運営されていますか？",
        a: "優先課題を定め役員を選出する総会、戦略を定め実行を監督する理事会、日々の運営を担う執行部によって運営され、名誉委員会（Comité d'Honneur）が助言を行います。理事会およびアドバイザリーボードの構成は、確定後に掲載します。",
      },
      {
        q: "BIJALの名誉委員会とは何ですか？",
        a: "名誉委員会（Comité d'Honneur）は、その経験と信望をもってBIJALの使命を支える著名なリーダーで構成されます。戦略的な助言、BIJALの国際的な発信、信頼性と認知度の向上、取り組みとパートナーシップの支援を担います。",
      },
    ],
  },
};
