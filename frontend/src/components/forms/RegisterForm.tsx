import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/useToast";
import { ArrowRight, BusFront, ShieldCheck, Radar } from "lucide-react";
import type { Role } from "@/types";

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const { toast } = useToast();
  const [role, setRole] = useState<Role>("student");
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    registrationNumber: "",
    department: "",
    year: "",
    licenseNumber: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast({ title: "Passwords don't match", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role,
        phone: form.phone,
        ...(role === "student" && {
          registrationNumber: form.registrationNumber,
          department: form.department,
          year: form.year ? parseInt(form.year) : undefined,
        }),
        ...(role === "driver" && {
          licenseNumber: form.licenseNumber,
        }),
      });
      toast({ title: "Registration successful!", variant: "success" });
      navigate(`/${role}`);
    } catch (error: any) {
      toast({
        title: "Registration failed",
        description: error.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <main className="relative mx-auto grid min-h-screen w-full max-w-[1100px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-[620px] w-[620px] rounded-full bg-white/[0.03] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-white/[0.02] blur-[90px]" />

        <section className="relative z-10 hidden space-y-8 lg:flex lg:flex-col">
          <div className="space-y-4">
            <span className="font-display text-[11px] tracking-[0.3em] text-white/40 uppercase">Enterprise Transit</span>
            <h1 className="font-display text-6xl font-bold tracking-tight">SRM Drives</h1>
            <p className="max-w-md font-body text-lg text-white/60">
              Join the next generation of campus mobility with precision tracking and intelligent routing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <article className="glass-panel rounded-xl p-6">
              <Radar className="mb-4 h-6 w-6 text-white" />
              <h3 className="font-display text-xl font-semibold">Real-time</h3>
              <p className="mt-2 text-sm text-white/55">Live telemetry for every fleet vehicle in the ecosystem.</p>
            </article>
            <article className="glass-panel rounded-xl p-6">
              <ShieldCheck className="mb-4 h-6 w-6 text-white" />
              <h3 className="font-display text-xl font-semibold">Secure</h3>
              <p className="mt-2 text-sm text-white/55">Encrypted university identity integration across roles.</p>
            </article>
          </div>
        </section>

        <section className="relative z-10 w-full max-w-md justify-self-center">
          <div className="glass-panel relative overflow-hidden rounded-xl p-8 lg:p-10">
            <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

            <div className="mb-8">
              <h2 className="font-display text-3xl font-semibold text-white">Create Account</h2>
              <p className="mt-2 text-sm text-white/60">Initialize your transit profile</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                  Full Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                  University Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                  placeholder="you@srm.edu.in"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">Account Role</Label>
                <Tabs value={role} onValueChange={(v) => setRole(v as Role)}>
                  <TabsList className="grid h-10 w-full grid-cols-3 bg-white/5 p-1">
                    <TabsTrigger value="student" className="font-display text-[10px] tracking-[0.12em] uppercase">Student</TabsTrigger>
                    <TabsTrigger value="driver" className="font-display text-[10px] tracking-[0.12em] uppercase">Driver</TabsTrigger>
                    <TabsTrigger value="admin" className="font-display text-[10px] tracking-[0.12em] uppercase">Admin</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {role === "student" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="registrationNumber" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                      University ID
                    </Label>
                    <Input
                      id="registrationNumber"
                      name="registrationNumber"
                      value={form.registrationNumber}
                      onChange={handleChange}
                      className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                      placeholder="SRM-XXXXX"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="department" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                        Department
                      </Label>
                      <Input
                        id="department"
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                        placeholder="CSE"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                        Year
                      </Label>
                      <Input
                        id="year"
                        name="year"
                        type="number"
                        min="1"
                        max="5"
                        value={form.year}
                        onChange={handleChange}
                        className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                        placeholder="2"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {role === "driver" && (
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                    License Number
                  </Label>
                  <Input
                    id="licenseNumber"
                    name="licenseNumber"
                    value={form.licenseNumber}
                    onChange={handleChange}
                    className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                    placeholder="TN-XX-YYYY"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                  placeholder="........"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="font-display text-[11px] tracking-[0.16em] text-white/60 uppercase">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="input-glass h-11 border-0 border-b border-white/15 bg-white/[0.03] px-0 text-white placeholder:text-white/20 focus-visible:ring-0"
                  placeholder="........"
                  required
                />
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-lg bg-white font-display font-bold tracking-[0.12em] text-black uppercase hover:bg-white/90"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Initialize Account"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-center text-sm text-white/60">
                Already registered? {" "}
                <Link to="/login" className="font-semibold text-white hover:underline">
                  Log in
                </Link>
              </p>
            </form>

            <div className="mt-8 flex justify-center gap-6 border-t border-white/10 pt-6">
              <Link to="/about" className="font-display text-[10px] tracking-[0.16em] text-white/35 uppercase hover:text-white/70">
                Privacy Protocol
              </Link>
              <Link to="/contact" className="font-display text-[10px] tracking-[0.16em] text-white/35 uppercase hover:text-white/70">
                System Status
              </Link>
            </div>

            <div className="mt-4 flex justify-center">
              <BusFront className="h-5 w-5 text-white/30" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}