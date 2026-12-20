import InfoPage from "@/components/InfoPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = { title: "Privacy Policy – JyotishMarm" };

// Draft written to match what the app does. Have it reviewed by a lawyer before launch
// (for India, against the Digital Personal Data Protection Act, 2023).
export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy" updated="20 December 2026">
      <section>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Birth details</strong> you enter (name, date, time and place of birth) to calculate charts and reports.</li>
          <li><strong>Mobile number</strong>, if you create an account, to sign you in with a one-time code.</li>
          <li><strong>Saved birth profiles</strong>, if you choose to save them to your account.</li>
          <li><strong>Palm photos</strong> you upload for a reading. These are not stored on our servers.</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>Only to provide the features you ask for: calculating charts, generating reports and readings, and keeping you signed in. We do not sell your data.</p>
      </section>
      <section>
        <h2>Services we share data with</h2>
        <p>Charts, dashas and matching are calculated on our own servers. We use these services for the rest:</p>
        <ul>
          <li>Groq and Google (Gemini): chart details or palm photos, to write AI reports and readings.</li>
          <li>OpenStreetMap (Nominatim): the place names you search for.</li>
          <li>Our SMS provider: your mobile number, to deliver sign-in codes.</li>
        </ul>
      </section>
      <section>
        <h2>Cookies</h2>
        <p>We use one essential cookie to keep you signed in. We do not use advertising cookies.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>You can edit or delete saved profiles at any time from My birth profiles. To delete your account, contact us{SUPPORT_EMAIL ? <> at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></> : null}.</p>
      </section>
    </InfoPage>
  );
}
