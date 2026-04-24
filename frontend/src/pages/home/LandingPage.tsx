import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bell,
  BusFront,
  CalendarClock,
  GraduationCap,
  LayoutDashboard,
  MapPinned,
  Route,
  Settings,
  ShieldCheck,
} from "lucide-react";

const roleCards = [
  {
    icon: GraduationCap,
    title: "Student",
    description: "Track your shuttle in real-time, view occupancy, and receive proximity alerts.",
    cta: "Enter Portal",
    to: "/student",
    highlight: false,
  },
  {
    icon: BusFront,
    title: "Driver",
    description: "Manage routes, monitor traffic density, and communicate with dispatch instantly.",
    cta: "Command Center",
    to: "/driver",
    highlight: true,
  },
  {
    icon: LayoutDashboard,
    title: "Admin",
    description: "Global fleet oversight, route optimization, and command-grade analytics.",
    cta: "Access HQ",
    to: "/admin",
    highlight: false,
  },
];

const stats = [
  { value: "12k+", label: "Daily Commutes" },
  { value: "0.8s", label: "Latent Sync" },
  { value: "24/7", label: "Fleet Support" },
  { value: "100%", label: "Electric Fleet" },
];

export function LandingPage() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/10 bg-black/40 px-6 backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between">
          <div className="font-display text-xl font-bold tracking-tight uppercase">SRM Drives</div>

          <nav className="hidden items-center gap-8 md:flex">
            <Link className="font-display text-xs font-bold tracking-[0.2em] text-white border-b-2 border-white pb-1" to="/">
              HOME
            </Link>
            <Link className="font-display text-xs tracking-[0.2em] text-white/50 transition-colors hover:text-white" to="/student/search">
              TRACK
            </Link>
            <Link className="font-display text-xs tracking-[0.2em] text-white/50 transition-colors hover:text-white" to="/about">
              ROUTES
            </Link>
            <Link className="font-display text-xs tracking-[0.2em] text-white/50 transition-colors hover:text-white" to="/contact">
              SUPPORT
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10 hover:text-white">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10 hover:text-white">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="pb-24 pt-16">
        <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 text-center">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[120px]" />
            <div className="absolute right-1/4 top-1/4 h-[280px] w-[280px] rounded-full bg-white/10 blur-[96px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="relative z-10 mx-auto max-w-4xl space-y-6"
          >
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-display text-[10px] tracking-[0.2em] text-white/60 uppercase">
              The Future Of Transit
            </span>

            <h1 className="font-display text-[56px] font-bold uppercase leading-[0.9] tracking-tight md:text-[96px]">
              SRM <br /> <span className="shimmer-text">Drives</span>
            </h1>

            <p className="mx-auto max-w-2xl font-body text-white/50">
              A hyper-efficient transportation ecosystem powered by precision tracking and seamless glass interfaces.
              Engineered for the next generation of campus mobility.
            </p>

            <div className="flex flex-col justify-center gap-4 pt-8 sm:flex-row">
              <Link to="/student/search">
                <Button className="h-12 min-w-[220px] rounded-lg bg-white px-8 font-display font-bold tracking-wider text-black uppercase hover:bg-white/90">
                  Initialize Tracking
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="h-12 min-w-[220px] rounded-lg border-white/20 bg-transparent px-8 font-display font-bold tracking-wider text-white uppercase hover:bg-white/10">
                  View Network Map
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {roleCards.map((card, idx) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`glass-panel group flex flex-col justify-between rounded-xl p-8 transition-all duration-500 hover:-translate-y-2 ${
                  card.highlight ? "border-white/30 bg-white/5" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-white/40">
                    <card.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight">{card.title}</h3>
                  <p className="font-body text-sm text-white/40">{card.description}</p>
                </div>

                <Link to={card.to} className="mt-12 block">
                  <Button
                    className={`h-12 w-full rounded-lg font-display text-xs font-bold tracking-[0.16em] uppercase ${
                      card.highlight
                        ? "bg-white text-black hover:bg-white/90"
                        : "border border-white/10 bg-transparent text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    {card.cta}
                  </Button>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid auto-rows-[220px] grid-cols-1 gap-6 md:grid-cols-12">
            <article className="glass-panel group relative overflow-hidden rounded-xl p-8 md:col-span-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_52%)]" />
              <div className="relative z-10 flex h-full flex-col justify-end">
                <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-display text-[10px] tracking-[0.16em] uppercase">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Live Precision
                </span>
                <h2 className="font-display text-3xl font-bold uppercase">Live Tracking</h2>
                <p className="mt-2 max-w-lg font-body text-sm text-white/50">
                  Sub-meter accuracy for every vehicle in the fleet. Know exactly where your ride is at all times.
                </p>
              </div>
            </article>

            <article className="glass-panel rounded-xl p-8 md:col-span-4">
              <CalendarClock className="h-10 w-10 text-white" />
              <h2 className="mt-4 font-display text-2xl font-bold uppercase">Dynamic Scheduling</h2>
              <p className="mt-3 font-body text-sm text-white/40">
                Sync routes with your calendar and receive departure reminders automatically.
              </p>
              <div className="mt-8 flex gap-2">
                <div className="h-1 flex-1 rounded-full bg-white/20">
                  <div className="h-full w-2/3 rounded-full bg-white" />
                </div>
                <div className="h-1 flex-1 rounded-full bg-white/20" />
                <div className="h-1 flex-1 rounded-full bg-white/20" />
              </div>
            </article>

            <article className="glass-panel flex flex-col items-center justify-center rounded-xl p-8 text-center md:col-span-4">
              <div className="flex flex-wrap justify-center gap-3">
                <span className="rounded-full border border-white/10 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-white/40 uppercase">
                  On Time
                </span>
                <span className="rounded-full border border-white px-4 py-2 font-display text-[10px] tracking-[0.2em] text-white uppercase">
                  Departing
                </span>
                <span className="rounded-full border border-white/10 px-4 py-2 font-display text-[10px] tracking-[0.2em] text-white/40 uppercase">
                  Boarding
                </span>
              </div>
              <p className="mt-6 font-body text-sm text-white/40">Instant status synchronization across all nodes.</p>
            </article>

            <article className="glass-panel flex items-center justify-between rounded-xl p-8 md:col-span-8">
              <div className="max-w-md space-y-3">
                <h2 className="font-display text-2xl font-bold uppercase">Universal Network</h2>
                <p className="font-body text-sm text-white/40">
                  Spanning all campus zones with optimized route density for near zero-wait rides.
                </p>
                <Link to="/about" className="inline-flex items-center gap-2 font-display text-xs tracking-[0.2em] text-white/80 uppercase">
                  View Nodes <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative hidden h-44 w-44 sm:block">
                <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border border-white/10" />
                <div className="absolute inset-4 animate-[spin_16s_linear_infinite_reverse] rounded-full border border-white/20" />
                <div className="absolute inset-8 animate-[spin_10s_linear_infinite] rounded-full border border-white/30" />
                <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[2px]" />
              </div>
            </article>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/5 px-6 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 text-center md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="font-display text-4xl font-bold">{stat.value}</p>
                <p className="font-display text-[10px] tracking-[0.2em] text-white/40 uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center justify-around border-t border-white/10 bg-black/70 px-4 backdrop-blur-2xl md:hidden">
        <Link className="flex flex-col items-center rounded-xl bg-white/10 px-4 py-2 text-white" to="/student/search">
          <MapPinned className="h-5 w-5" />
          <span className="mt-1 font-display text-[10px] tracking-[0.1em] uppercase">Map</span>
        </Link>
        <Link className="flex flex-col items-center px-4 py-2 text-white/40 transition-colors hover:text-white" to="/about">
          <Route className="h-5 w-5" />
          <span className="mt-1 font-display text-[10px] tracking-[0.1em] uppercase">Routes</span>
        </Link>
        <Link className="flex flex-col items-center px-4 py-2 text-white/40 transition-colors hover:text-white" to="/student/bookings">
          <CalendarClock className="h-5 w-5" />
          <span className="mt-1 font-display text-[10px] tracking-[0.1em] uppercase">Schedule</span>
        </Link>
        <Link className="flex flex-col items-center px-4 py-2 text-white/40 transition-colors hover:text-white" to="/login">
          <ShieldCheck className="h-5 w-5" />
          <span className="mt-1 font-display text-[10px] tracking-[0.1em] uppercase">Access</span>
        </Link>
      </nav>

      <footer className="border-t border-white/10 bg-black px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="font-display text-xl font-bold tracking-tight uppercase">SRM Drives</div>

          <div className="flex gap-8 font-display text-[10px] tracking-[0.2em] text-white/30 uppercase">
            <Link className="transition-colors hover:text-white" to="/about">Privacy</Link>
            <Link className="transition-colors hover:text-white" to="/about">Terms</Link>
            <Link className="transition-colors hover:text-white" to="/about">Security</Link>
            <Link className="transition-colors hover:text-white" to="/contact">API</Link>
          </div>

          <div className="font-display text-[10px] tracking-[0.2em] text-white/20 uppercase">2024 SRM Transit Systems</div>
        </div>
      </footer>
    </div>
  );
}