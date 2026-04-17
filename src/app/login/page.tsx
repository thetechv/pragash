"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { STYLES, ANIMATIONS } from "@/styles/styles";
import { apiService } from "@/services/api";
import { useRouter } from "next/navigation";
import { LogIn, Phone, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const phone = formData.get("phone") as string;
    const password = formData.get("password") as string;

    try {
      const res = await apiService.login({ phone, password });
      if (res.success) {
        router.push("/dashboard");
      } else {
        setError(res.message || "Invalid credentials");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={STYLES.mainGradient + " flex items-center justify-center p-4"}>
      <motion.div {...ANIMATIONS.slideUp} className="w-full max-w-md">
        <Card className={STYLES.card}>
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                <LogIn className="w-8 h-8 text-indigo-400" />
              </div>
            </div>
            <CardTitle className={STYLES.h2}>Welcome Back</CardTitle>
            <CardDescription className={STYLES.muted}>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4 px-8 pb-8">
              {error && (
                <div className="p-3 text-sm bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-slate-300">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <Input
                    id="phone"
                    name="phone"
                    type="text"
                    placeholder="+91 00000 00000"
                    required
                    className={STYLES.input + " pl-10"}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className={STYLES.input + " pl-10"}
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full mt-6 py-6 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 transition-all rounded-xl shadow-lg shadow-indigo-600/20"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </CardContent>
          </form>
        </Card>
        
        <p className="mt-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Pragash. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
