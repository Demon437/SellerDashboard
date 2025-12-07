// src/api/base44Client.js

const USER_KEY = "mih_user";

// ------------------------------------
// helpers
// ------------------------------------
function saveUser(user) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (err) {
    console.error("Error saving user:", err);
  }
}

function getUser() {
  try {
    const data = localStorage.getItem(USER_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading user:", err);
    return null;
  }
}

// ✅ normalize backend user → frontend format
function normalizeUser(raw) {
  if (!raw) return null;

  const full_name =
    raw.full_name ||
    raw.name ||
    `${raw.firstName || ""} ${raw.lastName || ""}`.trim();

  return {
    ...raw,
    id: raw.id || raw.userId || raw._id || 0,
    full_name,
    contact_number:
      raw.contact_number || raw.contactNumber || raw.phone || "",
    role: raw.role || "buyer",
  };
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

async function parseErrorResponse(res, defaultMsg) {
  try {
    const text = await res.text();
    console.log("📋 Raw error response text:", text);

    if (!text) return defaultMsg;

    try {
      const json = JSON.parse(text);
      console.log("📋 Parsed error JSON:", json);
      return (
        json.message ||
        json.error ||
        json.errors?.[0]?.message ||
        json.details ||
        JSON.stringify(json)
      );
    } catch (parseErr) {
      console.log("📋 Error parsing JSON:", parseErr, "returning raw text");
      return text;
    }
  } catch (err) {
    console.log("📋 Error reading response:", err);
    return defaultMsg;
  }
}

// ------------------------------------
// API client
// ------------------------------------
export const base44 = {
  auth: {
    // ✅ current user (header / account use)
    me: async () => {
      const user = getUser();
      if (!user) {
        return {
          id: 0,
          full_name: "Guest User",
          email: "guest@example.com",
          role: "guest",
        };
      }
      return user;
    },

    logout: async () => {
      try {
        localStorage.removeItem(USER_KEY);
      } catch (err) {
        console.error("Logout error:", err);
      }

      window.location.href = "/";
    },

    redirectToLogin: () => {
      window.location.href = "/login";
    },

    // ------------------------------------
    // REGISTER
    // ------------------------------------
    register: async (data) => {
      const payload = {
        name: data.name || data.full_name,
        email: data.email,
        contactNumber: data.contactNumber || data.contact_number,
        password: data.password,
        role: data.role || "buyer", // ✅ default buyer
      };

      console.log("🔹 /auth/register payload:", payload);

      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await parseErrorResponse(res, "Registration failed");
        throw new Error(msg);
      }

      const responseData = await res.json().catch(() => ({}));

      const user = normalizeUser(responseData.user || responseData);

      if (user?.id) {
        saveUser(user);
      }

      return { success: true, user };
    },

    // ------------------------------------
    // LOGIN
    // ------------------------------------
    login: async (data) => {
      console.log("🔹 /auth/login payload:", data);

      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const msg = await parseErrorResponse(res, "Login failed");
        throw new Error(msg);
      }

      const responseData = await res.json().catch(() => ({}));
      console.log("✅ /auth/login response:", responseData);

      const user = normalizeUser(
        responseData.user || responseData.data || responseData.profile || responseData
      );

      if (user?.id) {
        saveUser(user);
      } else {
        console.warn("⚠ Login response user id missing:", user);
      }

      return { success: true, user };
    },
  },

  // ------------------------------------
  // entities
  // ------------------------------------
  entities: {
    Product: {
      list: async () => [],
      filter: async () => [],
    },

    Lead: {
      list: async () => [],
      create: async (data) => console.log("Lead created:", data),
    },

    Seller: {
      create: async (data) => console.log("Seller created:", data),

      // 🔁 helper - Map form data to backend schema
      _mapFormToPayload: (data) => {
        const payload = {
          companyName: data.companyName || data.business_name || "",
          companyLogo: data.companyLogo || "",
          aboutUs: data.aboutUs || "",
          gstNumber: data.gstNumber || data.gst_number || "",
          gstCertificate: data.gstCertificate || "",
          panNumber: data.panNumber || data.pan_number || "",
          panCard: data.panCard || "",
          fullAddress: data.fullAddress || data.business_address || "",
          pincode: String(data.pincode || ""),
          city: data.city || "",
          state: data.state || "",
          companyType: data.companyType || "",
          businessType: data.businessType || data.business_category || "",
          yearOfEstablishment: data.yearOfEstablishment
            ? Number(data.yearOfEstablishment)
            : undefined,
          bankAccountName: data.bankAccountName || "",
          bankAccountNumber: data.bankAccountNumber || "",
          ifscCode: data.ifscCode || "",
        };

        console.log("🔍 Filtered payload (removed extra fields):", payload);
        return payload;
      },

      getProfile: async (userId) => {
        if (!userId) throw new Error("userId is required");

        const res = await fetch(`${API_URL}/seller/${userId}/profile`);

        if (!res.ok) {
          const msg = await parseErrorResponse(res, "Failed to fetch seller profile");
          throw new Error(msg);
        }

        return res.json();
      },

      createProfile: async (userId, data) => {
        if (!userId) throw new Error("userId is required");

        const payload = base44.entities.Seller._mapFormToPayload(data);

        // Add userId to payload for backend
        const fullPayload = {
          ...payload,
          userId: userId,
        };

        console.log("🔹 createProfile called");
        console.log("👤 userId:", userId);
        console.log("📥 Raw data received:", data);
        console.log("📤 Mapped payload:", payload);
        console.log("📤 Final payload with userId:", fullPayload);
        console.log("📤 JSON to be sent:", JSON.stringify(fullPayload, null, 2));

        const res = await fetch(`${API_URL}/seller/${userId}/profile`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(fullPayload),
        });

        console.log("📡 API Response Status:", res.status);
        console.log("📡 API Response StatusText:", res.statusText);
        console.log("📡 API Response OK:", res.ok);
        console.log("📡 API Response Headers:", Object.fromEntries(res.headers.entries()));

        if (!res.ok) {
          const msg = await parseErrorResponse(res, "Failed to create seller profile");
          console.error("❌ API Error Message:", msg);
          console.error("❌ Full error details - Status:", res.status, "Message:", msg);
          throw new Error(msg);
        }

        const result = await res.json();
        console.log("✅ API Success Response:", result);
        return result;
      },

      updateProfile: async (userId, data) => {
        if (!userId) throw new Error("userId is required");

        const payload = base44.entities.Seller._mapFormToPayload(data);

        const res = await fetch(`${API_URL}/seller/${userId}/profile`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const msg = await parseErrorResponse(res, "Failed to update seller profile");
          throw new Error(msg);
        }

        return res.json();
      },

      markOnboarded: async (userId) => {
        if (!userId) throw new Error("userId is required");

        console.log("📤 Marking seller as onboarded for userId:", userId);

        try {
          // Call auth service to update user's onboarding status
          const res = await fetch(`${API_URL}/users/${userId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ onboardingComplete: true }), // sirf onboardingComplete bhejo
          });

          if (res.ok) {
            console.log(`✅ Successfully marked seller as onboarded`);
            return res.json();
          } else {
            console.warn(`⚠️ Failed to update onboarding status: ${res.status}`);
            return null;
          }
        } catch (err) {
          console.error("❌ Error marking seller as onboarded:", err);
          return null;
        }
      },

    },
  },
};
