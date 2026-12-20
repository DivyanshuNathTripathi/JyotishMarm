import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = { title: "Contact – JyotishMarm" };

export default function ContactPage() {
  return (
    <InfoPage title="Contact us" intro="Questions, feedback or a problem with a report? We'd love to hear from you.">
      <section>
        {SUPPORT_EMAIL ? (
          <p>Email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We usually reply within two working days.</p>
        ) : (
          <p>Our support inbox is being set up. Please check back soon.</p>
        )}
      </section>
      <section>
        <h2>Before you write</h2>
        <p>Many common questions are answered in our <Link href="/faq">FAQ</Link>.</p>
      </section>
    </InfoPage>
  );
}
