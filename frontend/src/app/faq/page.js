import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata = { title: "FAQ – JyotishMarm" };

const FAQS = [
  ["Why do you need my exact birth time and place?",
    "Your ascendant (Lagna) changes about every two hours and house positions depend on where you were born. An accurate time and place gives an accurate chart. If you don't know your birth time we use 12:00 noon, so treat house-based results with caution."],
  ["Why should I pick my birth place from the suggestions?",
    "Picking a suggestion gives us the exact coordinates, which also tells us the correct time zone for your birth date, including daylight saving and historical changes."],
  ["Which system do you use?",
    "Sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsa and whole-sign houses, the most common choices in Vedic astrology."],
  ["Are AI predictions accurate?",
    "They are an AI's interpretation of your chart, written for reflection and guidance. They are not guarantees, and not medical, legal or financial advice."],
  ["Do you keep my palm photo?",
    "No. The photo is sent to our AI provider to produce the reading and is not stored on our servers."],
  ["Do I need an account?",
    "No. All tools work without signing in. An account lets you save birth profiles for you and your family."],
];

export default function FaqPage() {
  return (
    <InfoPage title="Frequently asked questions">
      {FAQS.map(([q, a]) => (
        <section key={q}>
          <h2>{q}</h2>
          <p>{a}</p>
        </section>
      ))}
      <p>Still have a question? <Link href="/contact">Contact us</Link>.</p>
    </InfoPage>
  );
}
