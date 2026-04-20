"use client";

import { useState } from "react";
import {
  FileUp,
  Brain,
  UserCheck,
  ArrowRight,
  Clock,
  AlertTriangle,
  Shield,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Lock,
  Server,
  Eye,
  Menu,
  X,
  Zap,
  BarChart3,
  DollarSign,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  NAV                                                                */
/* ------------------------------------------------------------------ */
function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 text-xl font-bold text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400">
            <Eye className="h-4 w-4 text-slate-900" />
          </div>
          BL-READER
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#probleme" className="text-sm text-slate-400 transition hover:text-white">
            Problème
          </a>
          <a href="#solution" className="text-sm text-slate-400 transition hover:text-white">
            Solution
          </a>
          <a href="#roi" className="text-sm text-slate-400 transition hover:text-white">
            ROI
          </a>
          <a href="#securite" className="text-sm text-slate-400 transition hover:text-white">
            Sécurité
          </a>
          <a
            href="#demo"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            Demander une Démo
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/5 bg-slate-950 px-6 pb-6 md:hidden">
          <div className="flex flex-col gap-4 pt-4">
            <a href="#probleme" onClick={() => setOpen(false)} className="text-sm text-slate-400">
              Problème
            </a>
            <a href="#solution" onClick={() => setOpen(false)} className="text-sm text-slate-400">
              Solution
            </a>
            <a href="#roi" onClick={() => setOpen(false)} className="text-sm text-slate-400">
              ROI
            </a>
            <a href="#securite" onClick={() => setOpen(false)} className="text-sm text-slate-400">
              Sécurité
            </a>
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-white px-5 py-2 text-center text-sm font-semibold text-slate-900"
            >
              Demander une Démo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-44 lg:pb-32">
      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400">
          <Zap className="h-3.5 w-3.5" />
          IA Agentique pour la Logistique
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Récupérez le cash{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            perdu dans vos factures
          </span>{" "}
          transport
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          BL-Reader détecte automatiquement les écarts entre vos bons de livraison et vos factures
          transporteurs. Récupérez jusqu&apos;à 3&nbsp;% de votre budget logistique.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#demo"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:shadow-emerald-500/40"
          >
            Demander une Démo
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#solution"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-8 py-3.5 text-base font-semibold text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            Découvrir la Solution
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Social proof */}
        <div className="mx-auto mt-16 flex max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/5 pt-8">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">+2M€</p>
            <p className="text-xs text-slate-500">Cash récupéré</p>
          </div>
          <div className="hidden h-8 w-px bg-white/10 sm:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">50K+</p>
            <p className="text-xs text-slate-500">BL analysés</p>
          </div>
          <div className="hidden h-8 w-px bg-white/10 sm:block" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">98%</p>
            <p className="text-xs text-slate-500">Précision IA</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROBLÈME                                                           */
/* ------------------------------------------------------------------ */
function Probleme() {
  const pain = [
    {
      icon: DollarSign,
      title: "Surfacturations non détectées",
      desc: "Les erreurs de poids, de tarifs ou de surcharges carburant passent inaperçues et érodent vos marges mois après mois.",
    },
    {
      icon: Clock,
      title: "Vérification manuelle chronophage",
      desc: "Vos équipes passent des heures à comparer manuellement les BL et les factures — un travail répétitif et source d'erreurs.",
    },
    {
      icon: AlertTriangle,
      title: "Impact direct sur l'EBITDA",
      desc: "En moyenne, 1 à 5 % du budget transport est perdu à cause d'écarts non réclamés. Sur des millions d'euros, l'impact est considérable.",
    },
  ];

  return (
    <section id="probleme" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
            Le problème
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Vos factures transport contiennent des erreurs.{" "}
            <span className="text-slate-500">Personne ne les voit.</span>
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
          {pain.map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition hover:border-red-500/20 hover:bg-red-500/[0.03]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400 transition group-hover:bg-red-500/20">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{p.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SOLUTION                                                           */
/* ------------------------------------------------------------------ */
function Solution() {
  const steps = [
    {
      icon: FileUp,
      step: "01",
      title: "Upload de vos documents",
      desc: "Déposez vos bons de livraison et factures au format PDF. Notre pipeline d'extraction OCR traite tous les formats du marché.",
      color: "emerald",
    },
    {
      icon: Brain,
      step: "02",
      title: "Analyse par IA Agentique",
      desc: "Nos agents IA croisent automatiquement chaque ligne : poids, tarifs, surcharges, remises. Chaque écart est qualifié et chiffré.",
      color: "cyan",
    },
    {
      icon: UserCheck,
      step: "03",
      title: "Validation humaine (HITL)",
      desc: "Votre équipe valide les écarts détectés via une interface intuitive. Vous gardez le contrôle, l'IA accélère le travail.",
      color: "violet",
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    emerald: {
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/20",
    },
    cyan: { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20" },
    violet: { bg: "bg-violet-500/10", text: "text-violet-400", border: "border-violet-500/20" },
  };

  return (
    <section id="solution" className="relative py-24 lg:py-32">
      {/* subtle bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            La solution
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            De l&apos;upload au cash récupéré,{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              en 3 étapes
            </span>
          </h2>
          <p className="mt-4 text-slate-400">
            BL-Reader combine extraction intelligente, IA agentique et validation humaine pour un
            audit 100&nbsp;% fiable.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 lg:grid-cols-3">
          {steps.map((s) => {
            const c = colorMap[s.color];
            return (
              <div
                key={s.step}
                className={`relative rounded-2xl border ${c.border} bg-white/[0.02] p-8 transition hover:bg-white/[0.04]`}
              >
                <span className={`text-5xl font-black ${c.text} opacity-20`}>{s.step}</span>
                <div
                  className={`mt-4 mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${c.bg} ${c.text}`}
                >
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ROI                                                                */
/* ------------------------------------------------------------------ */
function ROI() {
  const metrics = [
    {
      icon: Clock,
      value: "90 %",
      label: "Gain de temps",
      desc: "sur la vérification des factures transport vs. audit manuel",
    },
    {
      icon: TrendingUp,
      value: "3 %",
      label: "Écarts détectés",
      desc: "du budget transport récupéré en moyenne sur la première année",
    },
    {
      icon: BarChart3,
      value: "< 4 sem.",
      label: "Temps de déploiement",
      desc: "pour être opérationnel avec un ROI visible dès le premier mois",
    },
    {
      icon: CheckCircle2,
      value: "100 %",
      label: "Traçabilité",
      desc: "chaque écart est documenté, chaque décision est auditée",
    },
  ];

  return (
    <section id="roi" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Retour sur investissement
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Des résultats mesurables,{" "}
            <span className="text-slate-500">dès le premier mois</span>
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-center transition hover:border-emerald-500/20 hover:bg-emerald-500/[0.03]"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition group-hover:bg-emerald-500/20">
                <m.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-bold text-white">{m.value}</p>
              <p className="mt-1 text-sm font-semibold text-emerald-400">{m.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SÉCURITÉ                                                           */
/* ------------------------------------------------------------------ */
function Securite() {
  const items = [
    {
      icon: Shield,
      title: "Conformité RGPD",
      desc: "Vos données sont hébergées en Europe et traitées conformément au Règlement Général sur la Protection des Données.",
    },
    {
      icon: Lock,
      title: "Chiffrement de bout en bout",
      desc: "Toutes les communications et le stockage sont chiffrés (TLS 1.3 en transit, AES-256 au repos).",
    },
    {
      icon: Server,
      title: "Infrastructure souveraine",
      desc: "Hébergement sur des serveurs certifiés en France. Aucune donnée ne quitte le territoire européen.",
    },
    {
      icon: Eye,
      title: "Auditabilité complète",
      desc: "Chaque action est tracée. Logs d'accès, historique des validations et exports pour vos audits internes.",
    },
  ];

  return (
    <section id="securite" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Sécurité &amp; Conformité
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Vos données sont{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              notre priorité absolue
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-cyan-500/20 hover:bg-cyan-500/[0.02]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                                */
/* ------------------------------------------------------------------ */
function CTA() {
  return (
    <section id="demo" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-cyan-500/10 px-8 py-16 text-center sm:px-16 lg:py-24">
          {/* Glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Prêt à récupérer votre cash&nbsp;?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              Réservez une démo personnalisée de 30&nbsp;minutes. Nous analyserons un échantillon
              de vos factures en direct.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:contact@bl-reader.com"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100"
              >
                Demander une Démo
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <p className="text-sm text-slate-500">Gratuit &middot; Sans engagement</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400">
            <Eye className="h-3.5 w-3.5 text-slate-900" />
          </div>
          BL-READER
        </a>
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} BL-Reader. Tous droits réservés.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-slate-500 transition hover:text-white">
            Mentions légales
          </a>
          <a href="#" className="text-sm text-slate-500 transition hover:text-white">
            Politique de confidentialité
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white antialiased">
      <Nav />
      <Hero />
      <Probleme />
      <Solution />
      <ROI />
      <Securite />
      <CTA />
      <Footer />
    </main>
  );
}
