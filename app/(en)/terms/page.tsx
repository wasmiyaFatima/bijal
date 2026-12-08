import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use: BIJAL",
  description: "The terms for using the Business Initiative Japan–Luxembourg website during the founding phase.",
  alternates: { canonical: "/terms/" },
  openGraph: { type: "website", url: "/terms/", siteName: "BIJAL", images: [{ url: "/bijal-logo-1200.jpg", width: 1200, height: 1200 }] },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of use">
      <p className="lead">BIJAL is in its founding phase. Nothing on this site is an offer or a contract.</p>
      <p>
        Membership tiers and contribution ranges are the starting point for consultations with founding members and
        may change before the association is incorporated. Membership begins only once both sides sign a membership
        agreement.
      </p>
      <p>The photographs and the BIJAL crest belong to the association and may not be reused without permission.</p>
    </LegalPage>
  );
}
