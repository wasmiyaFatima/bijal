import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy notice: BIJAL",
  description: "How the Business Initiative Japan–Luxembourg handles the details sent through its membership enquiry form.",
  alternates: { canonical: "/privacy/" },
  openGraph: { type: "website", url: "/privacy/", siteName: "BIJAL", images: [{ url: "/bijal-logo-1200.jpg", width: 1200, height: 1200 }] },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy notice">
      <p className="lead">This site sets no tracking cookies and runs no analytics.</p>
      <p>
        The membership enquiry form sends your name, company, work email, country and tier to the BIJAL secretariat
        in Luxembourg. The secretariat uses them only to answer your enquiry and to prepare the founding
        consultations, and deletes them on request.
      </p>
      <p>
        The association&rsquo;s registered details and its data protection contact are published here once
        BIJAL is incorporated.
      </p>
    </LegalPage>
  );
}
