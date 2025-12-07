import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useMutation } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Store,
  Building2,
  MapPin,
  FileCheck,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  DollarSign,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "Electronics",
  "Machinery",
  "Textile",
  "FMCG",
  "Hardware",
  "Chemicals",
  "Agriculture",
  "Packaging",
  "Furniture",
  "Medical Equipment",
];

const steps = [
  { id: 1, title: "Business Info", icon: Building2 },
  { id: 2, title: "Address", icon: MapPin },
  { id: 3, title: "Bank Details", icon: DollarSign },
];

export default function SellerOnboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    companyLogo: "https://www.pexels.com/search/beautiful/",
    aboutUs: "",
    fullAddress: "",
    pincode: "",
    city: "",
    state: "",
    gstNumber: "",
    panNumber: "",
    companyType: "",
    businessType: "",
    yearOfEstablishment: "",
    gstCertificate: "https://www.pexels.com/search/beautiful/",
    panCard: "https://www.pexels.com/search/beautiful/",
    bankAccountName: "",
    bankAccountNumber: "",
    ifscCode: "",
  });
  const [fileInputs, setFileInputs] = useState({
    companyLogo: null,
    gstCertificate: null,
    panCard: null,
  });
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const createProfileMutation = useMutation({
    mutationFn: ({ userId, data }) =>
      base44.entities.Seller.createProfile(userId, data),
    onSuccess: async (response) => {
      console.log("✅ Profile creation success, updating localStorage");

      // Get current user from localStorage
      const userJson = localStorage.getItem("mih_user");
      const currentUser = userJson ? JSON.parse(userJson) : {};
      const userId = currentUser.id;

      // Update user with onboarding complete
      const updatedUser = {
        ...currentUser,
        onboardingComplete: true,
        onboarding: true,
      };

      localStorage.setItem("mih_user", JSON.stringify(updatedUser));
      console.log("✅ localStorage updated with onboarding: true");
      console.log("✅ Updated user object:", updatedUser);

      // Verify it was saved
      const verifyUser = JSON.parse(localStorage.getItem("mih_user"));
      console.log("✅ Verification - localStorage now contains:", verifyUser);

      // Attempt to mark seller as onboarded in backend (non-critical)
      if (userId) {
        try {
          await base44.entities.Seller.markOnboarded(userId);
          console.log("✅ Seller marked as onboarded in backend");
        } catch (err) {
          console.warn("⚠️ Backend onboarding update not available, but frontend is updated");
        }
      }

      // Always proceed to dashboard/submitted state regardless of backend update
      setSubmitted(true);
    },
    onError: (err) => {
      setError(err.message || "Failed to create profile");
    },
  });

  useEffect(() => {
    async function init() {
      setLoading(true);
      setError(null);
      try {
        const user = await base44.auth.me();
        if (user && user.id) {
          setUserId(user.id);
          setFormData((prev) => ({
            ...prev,
            owner_name: user.name || prev.owner_name,
            email: user.email || prev.email,
            phone: user.contactNumber || prev.phone,
          }));
        } else setError("User not found. Please login again.");
      } catch {
        setError("Failed to load user. Please login again.");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const handleChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));
  const handleFileChange = (field, file) => {
    setFileInputs((prev) => ({ ...prev, [field]: file }));
    if (file) {
      setFormData((prev) => ({ ...prev, [field]: file.name }));
    }
  };

  const nextStep = () => setCurrentStep((p) => Math.min(p + 1, 3));
  const prevStep = () => setCurrentStep((p) => Math.max(p - 1, 1));

  const handleSubmit = () => {
    if (!userId) return setError("User not found. Please login again.");

    // Validation check for required fields
    const requiredFields = [
      "companyName",
      "businessType",
      "gstNumber",
      "panNumber",
      "yearOfEstablishment",
      "fullAddress",
      "city",
      "state",
      "pincode",
      "bankAccountName",
      "bankAccountNumber",
      "ifscCode",
    ];

    const missingFields = requiredFields.filter((field) => !formData[field]);
    if (missingFields.length > 0) {
      console.error("❌ Missing required fields:", missingFields);
      return setError(`Please fill all required fields: ${missingFields.join(", ")}`);
    }

    // Prepare data - convert yearOfEstablishment to number
    const submitPayload = {
      ...formData,
      yearOfEstablishment: parseInt(formData.yearOfEstablishment, 10),
    };

    console.log("📋 Form Data State:", formData);
    console.log("📋 Submit Payload:", submitPayload);
    console.log("📁 File Inputs:", fileInputs);
    console.log("👤 User ID:", userId);

    // Create FormData for file uploads if files exist
    if (Object.values(fileInputs).some((file) => file !== null)) {
      console.log("📤 Using FormData (files detected)");
      const formDataObj = new FormData();
      Object.entries(submitPayload).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formDataObj.append(key, value);
          console.log(`  ✅ Added field: ${key} = ${value}`);
        }
      });
      Object.entries(fileInputs).forEach(([key, file]) => {
        if (file) {
          formDataObj.append(key, file);
          console.log(`  ✅ Added file: ${key} = ${file.name}`);
        }
      });
      console.log("🔹 Final FormData prepared");
      createProfileMutation.mutate({ userId, data: formDataObj });
    } else {
      // Send as JSON if no files
      console.log("📤 Using JSON (no files)");
      console.log("🔹 Final Payload:", submitPayload);
      createProfileMutation.mutate({ userId, data: submitPayload });
    }
  };

  if (loading)
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-red-600">
        {error}
      </div>
    );

  if (submitted)
    return (
      <section className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full bg-white border border-orange-100 shadow-md rounded-2xl p-8 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Registration Submitted!
          </h2>
          <p className="text-gray-600 mb-8">
            Your seller account is under review. We'll notify you once verified.
          </p>
          <Button
            onClick={() => navigate("/sellerdashboard")}
            className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
          >
            Go to Dashboard <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </section>
    );

  return (
    <section className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white border border-orange-100 shadow-md rounded-2xl p-8 md:p-10"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-xl bg-orange-500 flex items-center justify-center shadow-md">
              <Store className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Seller Onboarding</h1>
          <p className="text-gray-500 mt-2">
            Complete your registration to start selling on{" "}
            <span className="text-orange-600 font-semibold">My Industry House</span>
          </p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${isActive
                      ? "bg-orange-500 text-white shadow-md"
                      : isCompleted
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-500"
                      }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${isActive ? "text-orange-600" : "text-gray-400"
                      }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 md:w-20 h-1 mx-2 rounded-full ${isCompleted ? "bg-green-500" : "bg-gray-300"
                      }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <form onSubmit={(e) => e.preventDefault()}>
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <Label>Company Name *</Label>
                    <Input
                      placeholder="Your company name"
                      value={formData.companyName}
                      onChange={(e) => handleChange("companyName", e.target.value)}
                      className="h-11 border-orange-100 focus:border-orange-400"
                      required
                    />
                  </div>
                  <div>
                    <Label>Company Logo</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange("companyLogo", e.target.files[0])}
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                  <div>
                    <Label>About Us</Label>
                    <Textarea
                      placeholder="Tell us about your company"
                      value={formData.aboutUs}
                      onChange={(e) => handleChange("aboutUs", e.target.value)}
                      className="resize-none border-orange-100 focus:border-orange-400"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label>Company Type</Label>
                    <Select
                      value={formData.companyType}
                      onValueChange={(value) => handleChange("companyType", value)}
                    >
                      <SelectTrigger className="h-11 border-orange-100 focus:border-orange-400">
                        <SelectValue placeholder="Select company type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Private Limited">Private Limited</SelectItem>
                        <SelectItem value="Public Limited">Public Limited</SelectItem>
                        <SelectItem value="Partnership">Partnership</SelectItem>
                        <SelectItem value="Proprietorship">Proprietorship</SelectItem>
                        <SelectItem value="LLP">LLP</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Business Type *</Label>
                    <Input
                      placeholder="e.g. Manufacturer, Trader, Exporter"
                      value={formData.businessType}
                      onChange={(e) => handleChange("businessType", e.target.value)}
                      className="h-11 border-orange-100 focus:border-orange-400"
                      required
                    />
                  </div>
                  <div>
                    <Label>GST Number *</Label>
                    <Input
                      placeholder="22AAAAA0000A1Z5"
                      value={formData.gstNumber}
                      onChange={(e) => handleChange("gstNumber", e.target.value)}
                      className="h-11 border-orange-100 focus:border-orange-400"
                      required
                    />
                  </div>
                  <div>
                    <Label>GST Certificate</Label>
                    <Input
                      type="file"
                      accept="application/pdf,image/*"
                      onChange={(e) => handleFileChange("gstCertificate", e.target.files[0])}
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                  <div>
                    <Label>PAN Number *</Label>
                    <Input
                      placeholder="AAAAA0000A"
                      value={formData.panNumber}
                      onChange={(e) => handleChange("panNumber", e.target.value)}
                      className="h-11 border-orange-100 focus:border-orange-400"
                      required
                    />
                  </div>
                  <div>
                    <Label>PAN Card</Label>
                    <Input
                      type="file"
                      accept="application/pdf,image/*"
                      onChange={(e) => handleFileChange("panCard", e.target.files[0])}
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                  <div>
                    <Label>Year of Establishment *</Label>
                    <Input
                      type="number"
                      placeholder="2020"
                      value={formData.yearOfEstablishment}
                      onChange={(e) => handleChange("yearOfEstablishment", e.target.value)}
                      className="h-11 border-orange-100 focus:border-orange-400"
                      required
                    />
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <Label>Full Address *</Label>
                    <Textarea
                      placeholder="Full business address"
                      value={formData.fullAddress}
                      onChange={(e) => handleChange("fullAddress", e.target.value)}
                      required
                      className="resize-none border-orange-100 focus:border-orange-400"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>City *</Label>
                      <Input
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        className="h-11 border-orange-100 focus:border-orange-400"
                        required
                      />
                    </div>
                    <div>
                      <Label>State *</Label>
                      <Input
                        placeholder="State"
                        value={formData.state}
                        onChange={(e) => handleChange("state", e.target.value)}
                        className="h-11 border-orange-100 focus:border-orange-400"
                        required
                      />
                    </div>
                    <div>
                      <Label>PIN Code *</Label>
                      <Input
                        placeholder="PIN code"
                        value={formData.pincode}
                        onChange={(e) => handleChange("pincode", e.target.value)}
                        className="h-11 border-orange-100 focus:border-orange-400"
                        required
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <Label>Account Holder Name *</Label>
                    <Input
                      placeholder="Name as per bank account"
                      value={formData.bankAccountName}
                      onChange={(e) =>
                        handleChange("bankAccountName", e.target.value)
                      }
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                  <div>
                    <Label>Bank Account Number *</Label>
                    <Input
                      placeholder="Your bank account number"
                      value={formData.bankAccountNumber}
                      onChange={(e) =>
                        handleChange("bankAccountNumber", e.target.value)
                      }
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                  <div>
                    <Label>IFSC Code *</Label>
                    <Input
                      placeholder="e.g., SBIN0001234"
                      value={formData.ifscCode}
                      onChange={(e) =>
                        handleChange("ifscCode", e.target.value)
                      }
                      className="h-11 border-orange-100 focus:border-orange-400"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              {currentStep > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="rounded-lg border-gray-300 text-gray-700 hover:bg-orange-50"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentStep < 3 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
                >
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={createProfileMutation.isPending}
                  className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
                >
                  {createProfileMutation.isPending ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Submit & Verify <CheckCircle className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}