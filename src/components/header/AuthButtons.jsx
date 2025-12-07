import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { LogIn, Store, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function AuthButtons() {

  // ✅ current logged-in user
  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  // --------------------------------------------------------
  // ✅ USER LOGGED IN → SHOW NAME + MY ACCOUNT BUTTON
  // --------------------------------------------------------
  if (user && user.id && user.id !== 0) {
    return (
      <Link
        to="/myaccount"
        className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-accent transition-all text-foreground font-medium"
      >
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <User className="w-4 h-4" />
        </div>

        {/* ✅ user ka naam */}
        <span className="hidden sm:block">
          {user.full_name || "My Account"}
        </span>
      </Link>
    );
  }

  // --------------------------------------------------------
  // ❌ GUEST USER → SHOW LOGIN / SIGNUP
  // --------------------------------------------------------
  return (
    <div className="flex items-center gap-3">
      {/* LOGIN */}
      <Button
        variant="outline"
        className="hidden sm:flex items-center gap-2 text-foreground hover:text-primary hover:bg-accent font-medium border-border"
        asChild
      >
        <Link to={createPageUrl("login")}>
          <LogIn className="w-4 h-4" />
          Log In
        </Link>
      </Button>

      {/* SIGNUP */}
      <Button
        className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-black shadow-orange-shine hover:shadow-orange-shine-lg font-semibold px-5 rounded-xl transition-all"
        asChild
      >
        <Link to={createPageUrl("register")}>
          <Store className="w-4 h-4 mr-2" />
          SIGN UP
        </Link>
      </Button>
    </div>
  );
}
  