import { GeistSans } from "geist/font";

const geistSans = GeistSans;
export default function Intro() {
  return (
    <section className={`${geistSans.className} pt-6`}>
      <p className="max-w-3xl text-[var(--text-secondary)] text-sm sm:text-[15px] leading-relaxed">
        I&apos;m{" "}
        <span className="text-[var(--text-primary)] font-medium">Adhavan</span>
        , a Software Engineer with 2+ years of experience building enterprise
        applications with Angular, TypeScript, C#, ASP.NET Core and Microsoft
        Azure.
      </p>
    </section>
  );
}
