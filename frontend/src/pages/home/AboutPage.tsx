import { motion } from "framer-motion";
import { Bus, Users, Cpu } from "lucide-react";

export function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-center mb-4">About SRM Drives</h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          A smart transport management system built for SRM University by the TSRCT team.
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              <Bus className="h-6 w-6 text-primary" /> Our Mission
            </h2>
            <p className="text-muted-foreground">
              SRM Drives aims to revolutionize campus commuting by providing real-time bus tracking,
              intelligent route planning, and seamless ride booking for over 40,000 students and staff
              at SRM University, Kattankulathur.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              <Cpu className="h-6 w-6 text-primary" /> Technology
            </h2>
            <p className="text-muted-foreground mb-4">
              Built with modern web technologies for performance, scalability, and reliability:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {["React.js", "TypeScript", "Tailwind CSS", "Bun.js", "Hono", "MySQL", "Leaflet Maps", "Framer Motion", "Zustand"].map(
                (tech) => (
                  <div key={tech} className="rounded-lg border p-3 text-center text-sm font-medium">
                    {tech}
                  </div>
                )
              )}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3 flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" /> Three User Roles
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border p-4">
                <h3 className="font-semibold mb-2">Students</h3>
                <p className="text-sm text-muted-foreground">
                  Search buses, track live, book rides, view routes.
                </p>
              </div>
              <div className="rounded-xl border p-4">
                <h3 className="font-semibold mb-2">Drivers</h3>
                <p className="text-sm text-muted-foreground">
                  Start trips, update location, mark stops, emergency alerts.
                </p>
              </div>
              <div className="rounded-xl border p-4">
                <h3 className="font-semibold mb-2">Admins</h3>
                <p className="text-sm text-muted-foreground">
                  Manage buses, routes, drivers, analytics, and reports.
                </p>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}