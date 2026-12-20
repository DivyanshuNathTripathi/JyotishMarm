import Link from "next/link";
import AccountButton from "@/components/AccountButton";

/** Header used on inner pages: logo, a link home and the account button. */
export default function PageHeader() {
  return (
    <header className="border-b border-gold/10 px-6 py-4 bg-[#030712]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-8 h-8 border border-gold rounded-full bg-[#050B14] flex items-center justify-center">
            <span className="text-gold text-xs font-serif">✦</span>
          </div>
          <span className="font-serif text-sm font-bold tracking-[0.15em] text-white">JYOTISH MARM</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/" className="hidden sm:inline text-xs uppercase tracking-widest hover:text-gold text-slate-400 transition-colors">
            Back to Home
          </Link>
          <AccountButton />
        </div>
      </div>
    </header>
  );
}
