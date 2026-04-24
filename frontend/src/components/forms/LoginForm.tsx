import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/useToast";
import { ArrowRight, Bell, BusFront, Settings } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "driver" | "admin">("student");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password, role);
      toast({ title: "Login successful!", variant: "success" });
      const user = useAuthStore.getState().user;
      navigate(`/${user?.role || role}`);
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.response?.data?.message || "Invalid credentials",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-black/40 px-6 backdrop-blur-xl">
        <div className="font-display text-xl font-bold tracking-tight uppercase">SRM Drives</div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-white/70 hover:bg-white/10 hover:text-white">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white/70 hover:bg-white/10 hover:text-white">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="relative flex min-h-screen items-center justify-center px-4 pb-16 pt-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[140px]" />
          <div className="absolute -bottom-20 -left-20 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[90px]" />
        </div>

        <section className="glass-panel relative z-10 w-full max-w-[420px] rounded-xl p-8 md:p-10">
          <div className="mb-10 space-y-2">
            <h1 className="font-display text-3xl font-semibold text-white">Welcome back</h1>
            <p className="font-body text-sm text-white/55">
              Enter your credentials to access the transit control panel.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                University Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@srm.edu.in"
                className="input-glass h-11 rounded-lg border-white/10 bg-white/[0.02] text-white placeholder:text-white/20"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="........"
                className="input-glass h-11 rounded-lg border-white/10 bg-white/[0.02] text-white placeholder:text-white/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">Access Role</Label>
              <Tabs value={role} onValueChange={(v) => setRole(v as typeof role)}>
                <TabsList className="grid h-10 w-full grid-cols-3 bg-white/5 p-1">
                  <TabsTrigger value="student" className="font-display text-[10px] tracking-[0.12em] uppercase">Student</TabsTrigger>
                  <TabsTrigger value="driver" className="font-display text-[10px] tracking-[0.12em] uppercase">Driver</TabsTrigger>
                  <TabsTrigger value="admin" className="font-display text-[10px] tracking-[0.12em] uppercase">Admin</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/60">
                <input className="h-4 w-4 rounded border-white/20 bg-transparent" type="checkbox" />
                Remember me
              </label>
              <button type="button" className="text-white/60 transition-colors hover:text-white">
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-lg bg-white font-display font-bold tracking-[0.12em] text-black uppercase hover:bg-white/90"
              disabled={isLoading}
            >
              {isLoading ? "Authenticating..." : "Authenticate"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-white/50">
            Need an account?
            <Button variant="link" className="ml-1 px-0 text-white hover:text-white/80" onClick={() => navigate("/register")}>
              Register here
            </Button>
          </div>

          <div className="mt-6 flex justify-center">
            <BusFront className="h-5 w-5 text-white/30" />
          </div>
        </section>
      </main>

      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between px-6 py-4 font-display text-[10px] tracking-[0.2em] text-white/20 uppercase">
        <span>System v4.2.08 - Node 012</span>
        <span>All Rights Reserved SRM Drives 2024</span>
      </footer>
    </div>
  );
}