import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Mail, Lock, Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { createPageUrl } from "@/utils";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await base44.auth.login({
        email: formData.email,
        password: formData.password,
      });

      console.log("✅ Login response:", res);
      toast.success("Login successful!");

      // Check if user role is seller
      if (res.user?.role === "seller") {
        // Check onboarding status from user object
        const onboardingComplete = res.user?.onboardingComplete || res.user?.onboarding;

        console.log("👤 Seller user detected");
        console.log("📋 Onboarding status:", {
          onboardingComplete: onboardingComplete,
          userFields: res.user
        });

        if (onboardingComplete) {
          // Onboarding complete - redirect to dashboard
          console.log("✅ Onboarding complete - redirecting to dashboard");
          navigate("/sellerdashboard");
        } else {
          // Onboarding not complete - redirect to onboarding
          console.log("⏳ Onboarding pending - redirecting to onboarding form");
          navigate("/selleronboarding");
        }
      } else {
        // Non-seller users redirect to home
        console.log("👤 Non-seller user - redirecting to home");
        navigate("/");
      }
    } catch (error) {
      console.error("❌ Login Error:", error);
      toast.error("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white border border-orange-100 shadow-md rounded-2xl p-8"
      >
        <Card className="bg-transparent border-0 shadow-none">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-xl bg-orange-500 flex items-center justify-center shadow-md">
                <LogIn className="w-7 h-7 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-sm text-gray-500">
              Sign in to continue your journey
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <Label className="text-gray-700 font-medium">Email</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-9 border-orange-100 focus:border-orange-400 focus:ring-orange-200"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <Label className="text-gray-700 font-medium">Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    className="pl-9 border-orange-100 focus:border-orange-400 focus:ring-orange-200"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 text-base font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition-all mt-6"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>

              {/* Register Link */}
              <div className="text-center mt-4">
                <p className="text-sm text-gray-600">
                  Don’t have an account?{" "}
                  <Link
                    to="/register"
                    className="text-orange-600 font-semibold hover:underline"
                  >
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}