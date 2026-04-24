import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContactPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Have questions or feedback? Reach out to the SRM Drives team.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="text-center">
              <Mail className="h-8 w-8 mx-auto text-primary mb-2" />
              <CardTitle className="text-lg">Email</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-muted-foreground">
              support@srmdrives.in
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <Phone className="h-8 w-8 mx-auto text-primary mb-2" />
              <CardTitle className="text-lg">Phone</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-muted-foreground">
              +91 44 2745 2270
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <MapPin className="h-8 w-8 mx-auto text-primary mb-2" />
              <CardTitle className="text-lg">Address</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-muted-foreground">
              SRM University, Kattankulathur, Tamil Nadu 603203
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}