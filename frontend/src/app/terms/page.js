import InfoPage from "@/components/InfoPage";

export const metadata = { title: "Terms of Use – JyotishMarm" };

// Draft. Have it reviewed by a lawyer before launch.
export default function TermsPage() {
  return (
    <InfoPage title="Terms of Use" updated="20 December 2026">
      <section>
        <h2>Guidance, not advice</h2>
        <p>
          Astrology, numerology and palm readings on JyotishMarm are for spiritual guidance and entertainment. They are not
          medical, legal, financial or psychological advice. Please consult a qualified professional for such matters.
        </p>
      </section>
      <section>
        <h2>AI-generated content</h2>
        <p>Reports and readings are produced with AI and may contain mistakes. Use your own judgement.</p>
      </section>
      <section>
        <h2>Your account</h2>
        <p>Keep your sign-in codes private. You are responsible for activity on your account. Enter only details you have the right to share, such as those of family members who agree.</p>
      </section>
      <section>
        <h2>Fair use</h2>
        <p>Don&apos;t misuse the service, for example by automated bulk requests or attempts to break its security. We may limit or suspend access that harms the service.</p>
      </section>
    </InfoPage>
  );
}
