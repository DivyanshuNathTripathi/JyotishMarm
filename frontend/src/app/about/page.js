import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata = { title: "About – JyotishMarm" };

export default function AboutPage() {
  return (
    <InfoPage title="About JyotishMarm" intro="Ancient Vedic wisdom, made easy to explore.">
      <section>
        <p>
          JyotishMarm brings Vedic astrology (Jyotish) to everyone. Generate your Kundli, explore planetary placements,
          check compatibility, learn your numerology and try AI palm reading, all in one place.
        </p>
      </section>
      <section>
        <h2>How it works</h2>
        <ul>
          <li>Charts are calculated from your exact birth date, time and place, using the Lahiri ayanamsa and whole-sign houses.</li>
          <li>Your birth time is converted using the time zone that applied at your birth place on that date.</li>
          <li>AI reports interpret your chart in plain language. They are guidance, not certainty.</li>
        </ul>
      </section>
      <section>
        <h2>Get started</h2>
        <p>
          <Link href="/birth-chart">Generate your birth chart</Link> or <Link href="/ai-predictions">get an AI prediction</Link>.
        </p>
      </section>
    </InfoPage>
  );
}
