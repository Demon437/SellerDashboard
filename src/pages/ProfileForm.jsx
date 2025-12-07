import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { User, Mail, Phone, Lock, Loader2, Save } from "lucide-react";
import { toast } from "sonner";

export default function ProfileForm() {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("buyer");
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    contact_number: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    let digitsOnly = formData.contact_number.replace(/\D/g, "");
    if (digitsOnly.length >= 10) digitsOnly = digitsOnly.slice(-10);
    if (digitsOnly.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        full_name: formData.full_name,
        email: formData.email,
        contact_number: digitsOnly,
        password: formData.password,
        role,
      };

      await base44.auth.register(payload);
      toast.success("Registration successful!");
      window.location.href = "/login";
    } catch (error) {
      toast.error(error.message || "Failed to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-12">
      <Card className="w-full max-w-md bg-white border border-orange-100 shadow-md rounded-2xl p-8">
        <CardHeader className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-xl bg-orange-500 flex items-center justify-center shadow-md">
              <User className="w-7 h-7 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">Create Account</CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Join Industry House to buy & sell smarter
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Account Type */}
            <div>
              <Label className="text-gray-700 font-medium">Account Type</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["buyer", "seller"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRole(type)}
                    className={`flex flex-col items-center justify-center rounded-lg px-3 py-2 text-sm font-medium border transition-all ${role === type
                        ? "border-orange-500 bg-orange-100 text-orange-700"
                        : "border-gray-200 bg-white hover:bg-orange-50 text-gray-700"
                      }`}
                  >
                    {type === "buyer" ? "Buyer" : "Seller"}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            {[
              { name: "full_name", label: "Full Name", icon: <User /> },
              { name: "email", label: "Email", icon: <Mail /> },
              { name: "contact_number", label: "Contact Number", icon: <Phone /> },
              { name: "password", label: "Password", icon: <Lock /> },
              { name: "confirm_password", label: "Confirm Password", icon: <Lock /> },
            ].map(({ name, label, icon }, i) => (
              <div key={i} className="space-y-1">
                <Label className="text-gray-700 font-medium">{label}</Label>
                <div className="relative">
                  <span className="absolute left-3 top-3 h-4 w-4 text-gray-400">{icon}</span>
                  <Input
                    name={name}
                    type={name.includes("password") ? "password" : "text"}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className="pl-9 border-orange-100 focus:border-orange-400 focus:ring-orange-200"
                    value={formData[name]}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            ))}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 text-base font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition-all mt-4"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Register as {role === "buyer" ? "Buyer" : "Seller"}
                </>
              )}
            </Button>

            {/* Already have account */}
            <p className="text-center text-sm text-gray-600 mt-3">
              Already have an account?{" "}
              <a href="/login" className="text-orange-600 font-semibold hover:underline">
                Login
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}