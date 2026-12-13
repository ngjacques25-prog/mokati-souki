import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Scissors, Search } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { pageHead } from "@/lib/seo";
import heroImage from "@/assets/hero-braids.jpg";
import familyImg from "@/assets/family-afro.jpg";
import kidGirl from "@/assets/kid-girl-braids.jpg";
import kidBoy from "@/assets/kid-boy-fade.jpg";
import womanImg from "@/assets/style-knotless.jpg";
import manImg from "@/assets/style-fade-man.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "MOKATI SOUKI — Le plus grand salon de coiffure du monde… sans salon",
      "Bientôt : réserve ton coiffeur afro près de chez toi, à domicile ou en salon. Paris, Île-de-France et Lyon.",
    ),
  component: Home,
});

const specialties = ["Tresses", "Locks", "Perruques", "Barber / coupes homme", "Coloration", "Soins naturels"];

const steps = [
  { n: "1", t: "Choisis ta coiffure", d: "Tresses, locks, perruques, barber…" },
  { n: "2", t: "Trouve ton coiffeur·se", d: "Près de chez toi, à domicile ou en salon." },
  { n: "3", t: "Réserve", d: "En quelques clics." },
];

function Home() {
  return (
    <MobileShell>
      <header>
        <div className="relative h-[440px] overflow-hidden rounded-b-[2.5rem]">
          <img src={heroImage} alt="Femme afro aux tresses" className="absolute inset-0 w-full h-full object-cover object-[50%_30%]" width={1536} height={1920} />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
          <div className="absolute top-5 left-5 flex items-center gap-2 text-primary-foreground">
            <div className="size-8 rounded-full bg-gold flex items-center justify-center">
              <span className="font-serif text-gold-foreground text-sm">M</span>
            </div>
            <span className="font-serif text-sm tracking-[0.18em] uppercase">Mokati Souki</span>
          </div>
          <div className="absolute bottom-5 left-6 right-6 text-primary-foreground">
            <h1 className="font-serif text-[1.65rem] leading-[1.15] text-balance">
              Le plus grand salon de coiffure du monde… sans salon.
            </h1>
          </div>
        </div>

        <p className="px-6 mt-5 text-center text-sm text-foreground/80 leading-relaxed">
          Bientôt : réserve ton coiffeur afro près de chez toi en 3 clics, à domicile ou en salon. Paris, Île-de-France et Lyon.
        </p>

        <div className="px-5 mt-5 space-y-3">
          <Link to="/fondateurs" className="flex items-center gap-4 rounded-2xl bg-primary text-primary-foreground border border-gold/50 shadow-lift p-4 hover:bg-primary/90 transition">
            <div className="size-12 rounded-xl bg-gold text-gold-foreground flex items-center justify-center shrink-0">
              <Scissors className="size-5" aria-hidden />
            </div>
            <div className="flex-1">
              <p className="font-serif text-lg leading-tight">Je suis coiffeur·se</p>
              <p className="text-sm text-gold">Deviens fondateur</p>
            </div>
            <ArrowRight className="size-5" aria-hidden />
          </Link>
          <Link to="/liste-attente" className="flex items-center gap-4 rounded-2xl bg-card border border-border p-4 hover:border-caramel transition">
            <div className="size-12 rounded-xl bg-orange/15 text-brown flex items-center justify-center shrink-0">
              <Search className="size-5" aria-hidden />
            </div>
            <div className="flex-1">
              <p className="font-serif text-lg leading-tight">Je cherche un·e coiffeur·se</p>
              <p className="text-sm text-muted-foreground">Rejoins la liste d'attente</p>
            </div>
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </header>

      <section className="mt-10 px-5">
        <h2 className="font-serif text-xl mb-3">Spécialités</h2>
        <ul className="flex flex-wrap gap-2">
          {specialties.map((s) => (
            <li key={s} className="rounded-full px-4 py-2 text-xs font-medium border border-border bg-card">{s}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 px-5">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="font-serif text-2xl">Comment ça marchera</h2>
          <span className="rounded-full bg-orange/15 text-brown text-xs font-semibold px-2.5 py-1">Bientôt</span>
        </div>
        <ol className="space-y-3">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-3 rounded-2xl bg-card border border-border p-4">
              <span className="size-9 shrink-0 rounded-xl bg-brown text-brown-foreground font-serif flex items-center justify-center">{s.n}</span>
              <div>
                <p className="text-sm font-medium">{s.t}</p>
                <p className="text-xs text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 px-5">
        <p className="text-xs uppercase tracking-[0.25em] text-caramel mb-1">Toute la famille</p>
        <h2 className="font-serif text-2xl">Pensé pour chacun·e</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4">Femmes, hommes, enfants : tous les cheveux afro.</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { img: womanImg, label: "Femmes", tag: "Tresses · Perruques" },
            { img: manImg, label: "Hommes", tag: "Barber · Coupes" },
            { img: kidGirl, label: "Filles", tag: "Tresses · Perles" },
            { img: kidBoy, label: "Garçons", tag: "Coupes enfant" },
          ].map((c) => (
            <Link key={c.label} to="/liste-attente" className="group relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img src={c.img} alt={`Coiffure afro pour ${c.label.toLowerCase()}`} width={1024} height={1024} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-primary-foreground">
                <p className="font-serif text-lg leading-tight">{c.label}</p>
                <p className="text-xs text-gold">{c.tag}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-4 relative rounded-3xl overflow-hidden h-56">
          <img src={familyImg} alt="Famille afro souriante" width={1536} height={1024} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/30 to-transparent" />
          <div className="relative h-full flex flex-col justify-center p-6 max-w-[70%] text-primary-foreground">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-1">Famille</p>
            <h3 className="font-serif text-2xl leading-tight">Toute la famille, bientôt au même endroit.</h3>
            <Link to="/liste-attente" className="mt-3 inline-flex items-center gap-2 bg-gold text-gold-foreground rounded-full px-4 py-2 text-xs font-semibold w-fit">
              Rejoins la liste <ArrowRight className="size-3" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </MobileShell>
  );
}
