"use client";

import { useState } from "react";
import Dashboard from "./dashboard/page";
import Sidebar from "@/components/Sidebar";

const inputClass =
  "nexora-control w-full rounded-xl px-4 py-3 text-white outline-none transition placeholder:text-gray-400 focus:border-cyan-300 focus:ring-2 focus:ring-violet-400/30";
const accountsStorageKey = "nexora.demo.accounts";
const lastEmailStorageKey = "nexora.demo.last-email";

function readAccounts() {
  const savedAccounts = window.localStorage.getItem(accountsStorageKey);
  if (!savedAccounts) return [];

  const accounts = JSON.parse(savedAccounts);
  if (
    !Array.isArray(accounts) ||
    accounts.some(
      (account) =>
        !account ||
        typeof account.name !== "string" ||
        typeof account.email !== "string" ||
        typeof account.passwordSalt !== "string" ||
        typeof account.passwordHash !== "string"
    )
  ) {
    throw new Error("Saved account data is invalid.");
  }

  return accounts;
}

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
}

async function derivePasswordHash(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error("Secure browser cryptography is unavailable.");
  }

  const passwordKey = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const saltBytes = salt ?? window.crypto.getRandomValues(new Uint8Array(16));
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2   hello",
      salt: saltBytes,
      iterations: 120000,
      hash: "SHA-256",
    },
    passwordKey,
    256
  );

  return { salt: bytesToHex(saltBytes), hash: bytesToHex(new Uint8Array(hash)) };
}

const sectionDescriptions = {
  Products: "Manage your product catalog and review product performance.",
  Clients: "View client activity and customer relationship information.",
  Sales: "Review revenue trends and sales performance.",
  Orders: "Track delivered, pending, processing, and cancelled orders.",
  Settings: "Manage your Nexora workspace preferences.",
  Messages: "Keep track of conversations and customer messages.",
  Notifications: "Review recent updates and important alerts.",
  Help: "Find guidance and support for using Nexora.",
};

const sectionOverviews = {
  Products: {
    metrics: [
      { label: "Total products", value: "2,486", detail: "+6.4% this month" },
      { label: "Active listings", value: "2,318", detail: "93% of catalog" },
      { label: "Low stock", value: "42", detail: "Requires restocking" },
      { label: "Inventory value", value: "$384,920", detail: "+8.1% this month" },
    ],
    trendTitle: "Product sales trend",
    trend: [
      { label: "Jan", height: 40 },
      { label: "Feb", height: 48 },
      { label: "Mar", height: 44 },
      { label: "Apr", height: 59 },
      { label: "May", height: 63 },
      { label: "Jun", height: 58 },
      { label: "Jul", height: 74 },
      { label: "Aug", height: 69 },
      { label: "Sep", height: 83 },
      { label: "Oct", height: 79 },
      { label: "Nov", height: 92 },
      { label: "Dec", height: 100 },
    ],
    breakdownTitle: "Sales by category",
    breakdown: [
      { label: "Smartphones", value: 29, color: "#8b5cf6" },
      { label: "Laptops", value: 25, color: "#38bdf8" },
      { label: "Furniture", value: 18, color: "#fbbf24" },
      { label: "Beauty", value: 15, color: "#10b981" },
      { label: "Gaming", value: 13, color: "#fb7185" },
    ],
  },
  Clients: {
    metrics: [
      { label: "Total clients", value: "7,670", detail: "+15.3% this month" },
      { label: "New clients", value: "486", detail: "+9.2% this month" },
      { label: "Active clients", value: "6,218", detail: "+12.0% this month" },
      { label: "Retention rate", value: "86.4%", detail: "+2.4% this month" },
    ],
    trendTitle: "Client growth",
    trend: [
      { label: "Jan", height: 38 },
      { label: "Feb", height: 46 },
      { label: "Mar", height: 42 },
      { label: "Apr", height: 54 },
      { label: "May", height: 61 },
      { label: "Jun", height: 58 },
      { label: "Jul", height: 72 },
      { label: "Aug", height: 67 },
      { label: "Sep", height: 82 },
      { label: "Oct", height: 76 },
      { label: "Nov", height: 90 },
      { label: "Dec", height: 100 },
    ],
    breakdownTitle: "Client segments",
    breakdown: [
      { label: "Returning clients", value: 44, color: "#8b5cf6" },
      { label: "New clients", value: 32, color: "#38bdf8" },
      { label: "VIP clients", value: 24, color: "#10b981" },
    ],
  },
  Sales: {
    metrics: [
      { label: "Total revenue", value: "$128,430", detail: "+12.5% this month" },
      { label: "Sales", value: "1,249", detail: "+8.2% this month" },
      { label: "Average order value", value: "$102.83", detail: "+4.1% this month" },
      { label: "Total profit", value: "$42,890", detail: "+6.8% this month" },
    ],
    trendTitle: "Revenue trend",
    trend: [
      { label: "Jan", height: 38 },
      { label: "Feb", height: 44 },
      { label: "Mar", height: 42 },
      { label: "Apr", height: 53 },
      { label: "May", height: 61 },
      { label: "Jun", height: 57 },
      { label: "Jul", height: 72 },
      { label: "Aug", height: 66 },
      { label: "Sep", height: 81 },
      { label: "Oct", height: 76 },
      { label: "Nov", height: 89 },
      { label: "Dec", height: 100 },
    ],
    breakdownTitle: "Revenue by channel",
    breakdown: [
      { label: "Online store", value: 54, color: "#8b5cf6" },
      { label: "Retail", value: 31, color: "#38bdf8" },
      { label: "Partners", value: 15, color: "#10b981" },
    ],
  },
  Orders: {
    metrics: [
      { label: "Total orders", value: "8,549", detail: "+8.2% this month" },
      { label: "Delivered", value: "6,238", detail: "73% of all orders" },
      { label: "In progress", value: "1,124", detail: "13% of all orders" },
      { label: "Needs attention", value: "1,187", detail: "Pending or cancelled" },
    ],
    trendTitle: "Orders by month",
    trend: [
      { label: "Jan", height: 42 },
      { label: "Feb", height: 49 },
      { label: "Mar", height: 45 },
      { label: "Apr", height: 58 },
      { label: "May", height: 64 },
      { label: "Jun", height: 60 },
      { label: "Jul", height: 73 },
      { label: "Aug", height: 68 },
      { label: "Sep", height: 84 },
      { label: "Oct", height: 77 },
      { label: "Nov", height: 92 },
      { label: "Dec", height: 100 },
    ],
    breakdownTitle: "Order status",
    breakdown: [
      { label: "Delivered", value: 73, color: "#10b981" },
      { label: "Processing", value: 13, color: "#38bdf8" },
      { label: "Pending", value: 8, color: "#fbbf24" },
      { label: "Cancelled", value: 6, color: "#fb7185" },
    ],
  },
  Settings: {
    metrics: [
      { label: "Profile completion", value: "92%", detail: "2 items left to complete" },
      { label: "Team members", value: "8 / 10", detail: "2 seats available" },
      { label: "Connected apps", value: "4", detail: "All connections active" },
      { label: "Two-factor auth", value: "Enabled", detail: "Workspace protected" },
    ],
    trendTitle: "Workspace setup",
    trend: [
      { label: "Profile", height: 92 },
      { label: "Team", height: 80 },
      { label: "Security", height: 100 },
      { label: "Billing", height: 100 },
      { label: "Apps", height: 80 },
      { label: "Alerts", height: 75 },
    ],
    breakdownTitle: "Workspace preferences",
    breakdown: [
      { label: "Email updates", value: 85, color: "#8b5cf6" },
      { label: "Security checks", value: 100, color: "#10b981" },
      { label: "Team access", value: 80, color: "#38bdf8" },
    ],
  },
  Messages: {
    metrics: [
      { label: "Unread messages", value: "12", detail: "4 received today" },
      { label: "Conversations", value: "86", detail: "Across all channels" },
      { label: "Average response", value: "2h 14m", detail: "Under your 4h goal" },
      { label: "Resolution rate", value: "94%", detail: "+3.2% this month" },
    ],
    trendTitle: "Messages this week",
    trend: [
      { label: "Mon", height: 44 },
      { label: "Tue", height: 62 },
      { label: "Wed", height: 53 },
      { label: "Thu", height: 78 },
      { label: "Fri", height: 68 },
      { label: "Sat", height: 38 },
      { label: "Sun", height: 48 },
    ],
    breakdownTitle: "Conversation status",
    breakdown: [
      { label: "Resolved", value: 40, color: "#10b981" },
      { label: "Open", value: 38, color: "#8b5cf6" },
      { label: "Waiting for reply", value: 22, color: "#fbbf24" },
    ],
  },
  Notifications: {
    metrics: [
      { label: "This week", value: "24", detail: "Across all categories" },
      { label: "Unread", value: "6", detail: "2 marked as important" },
      { label: "Important alerts", value: "2", detail: "No urgent issues" },
      { label: "Delivery rate", value: "99.8%", detail: "All channels healthy" },
    ],
    trendTitle: "Notifications this week",
    trend: [
      { label: "Mon", height: 42 },
      { label: "Tue", height: 56 },
      { label: "Wed", height: 38 },
      { label: "Thu", height: 72 },
      { label: "Fri", height: 60 },
      { label: "Sat", height: 34 },
      { label: "Sun", height: 48 },
    ],
    breakdownTitle: "Notification categories",
    breakdown: [
      { label: "Orders", value: 46, color: "#8b5cf6" },
      { label: "Sales", value: 28, color: "#38bdf8" },
      { label: "Clients", value: 16, color: "#10b981" },
      { label: "System", value: 10, color: "#fbbf24" },
    ],
  },
  Help: {
    metrics: [
      { label: "Help articles", value: "24", detail: "Guides for your workspace" },
      { label: "Open support requests", value: "3", detail: "All requests are being reviewed" },
      { label: "Average response", value: "2h 14m", detail: "Within our response target" },
      { label: "Helpful rating", value: "96%", detail: "Based on recent feedback" },
    ],
    trendTitle: "Support activity",
    trend: [
      { label: "Mon", height: 45 },
      { label: "Tue", height: 62 },
      { label: "Wed", height: 54 },
      { label: "Thu", height: 76 },
      { label: "Fri", height: 68 },
      { label: "Sat", height: 37 },
      { label: "Sun", height: 48 },
    ],
    breakdownTitle: "Popular help topics",
    breakdown: [
      { label: "Dashboard and reports", value: 38, color: "#8b5cf6" },
      { label: "Orders and delivery", value: 29, color: "#38bdf8" },
      { label: "Account settings", value: 18, color: "#10b981" },
      { label: "Billing", value: 15, color: "#fbbf24" },
    ],
  },
};

function SectionOverview({ overview }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overview.metrics.map((metric, index) => (
          <article
            key={metric.label}
            className="nexora-panel animate-fade-up rounded-2xl p-5"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="text-sm text-gray-400">{metric.label}</p>
            <p className="mt-4 text-2xl font-bold">{metric.value}</p>
            <p className="mt-2 text-xs text-gray-400">{metric.detail}</p>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="nexora-panel rounded-2xl p-5">
          <h2 className="mb-6 text-lg font-semibold">{overview.trendTitle}</h2>
          <div className="flex h-56 items-end justify-between gap-2 sm:gap-3">
            {overview.trend.map((item) => (
              <div
                key={item.label}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  title={`${item.label}: ${item.height}%`}
                  className="w-full max-w-10 origin-bottom animate-grow rounded-t bg-gradient-to-t from-violet-700 to-violet-400 transition-all duration-300 hover:brightness-125"
                  style={{ height: `${item.height}%` }}
                />
                <span className="text-[10px] text-gray-500 sm:text-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="nexora-panel rounded-2xl p-5">
          <h2 className="mb-6 text-lg font-semibold">{overview.breakdownTitle}</h2>
          <div className="space-y-6">
            {overview.breakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-300">{item.label}</span>
                  <span className="font-medium text-white">{item.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState("login");
  const [showDashboard, setShowDashboard] = useState(false);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [savedEmails, setSavedEmails] = useState([]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleEmailFocus() {
    try {
      const accounts = readAccounts();
      setSavedEmails(accounts.map((account) => account.email));
      const savedEmail = window.localStorage.getItem(lastEmailStorageKey);
      if (!email && savedEmail) setEmail(savedEmail);
    } catch (storageError) {
      console.error("Could not load the saved Nexora email:", storageError);
      setError("Could not load the saved account email from this browser.");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (screen === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (screen === "register" && !fullName.trim()) {
      setError("Please enter your name.");
      return;
    }

    setIsSubmitting(true);

    try {
      const accounts = readAccounts();
      const normalizedEmail = email.trim().toLowerCase();

      if (screen === "register") {
        if (accounts.some((account) => account.email === normalizedEmail)) {
          setError("An account with this email already exists. Please sign in.");
          return;
        }

        const { salt, hash } = await derivePasswordHash(password);
        accounts.push({
          name: fullName.trim(),
          email: normalizedEmail,
          passwordSalt: salt,
          passwordHash: hash,
        });
        window.localStorage.setItem(accountsStorageKey, JSON.stringify(accounts));
        window.localStorage.setItem(lastEmailStorageKey, normalizedEmail);
        setScreen("login");
        setPassword("");
        setConfirmPassword("");
        setFullName("");
        setNotice("Account created. Sign in with your email and password.");
        return;
      }

      const account = accounts.find((savedAccount) => savedAccount.email === normalizedEmail);
      if (!account) {
        setError("No account found for this email. Create an account first.");
        return;
      }

      const { hash } = await derivePasswordHash(password, hexToBytes(account.passwordSalt));
      if (hash !== account.passwordHash) {
        setError("Incorrect password. Please try again.");
        return;
      }

      window.localStorage.setItem(lastEmailStorageKey, normalizedEmail);
      setActiveSection("Dashboard");
      setShowDashboard(true);
    } catch (accountError) {
      console.error("Nexora demo sign-in failed:", accountError);
      setError("Could not access saved accounts in this browser. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleLogout() {
    setShowDashboard(false);
    setScreen("login");
    setActiveSection("Dashboard");
    setNotice("");
    setPassword("");
    setConfirmPassword("");
  }

  if (showDashboard) {
    return (
      <div className="nexora-ambient min-h-screen text-white md:flex">
        <Sidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          onLogout={handleLogout}
        />
        <main className="min-w-0 flex-1 p-4 md:p-8">
          {activeSection === "Dashboard" ? (
            <Dashboard />
          ) : (
            <section className="animate-fade-up space-y-6">
              <header>
                <p className="text-sm text-violet-400">Nexora workspace</p>
                <h1 className="mt-2 text-3xl font-bold">{activeSection}</h1>
                <p className="mt-2 text-gray-400">
                  Nexora {activeSection} Management
                </p>
              </header>
              <div className="nexora-panel rounded-2xl p-8">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 text-3xl text-violet-400">
                  ◈
                </div>
                <h2 className="text-2xl font-semibold">
                  {activeSection} Overview
                </h2>
                <p className="mt-3 text-gray-400">
                  {sectionDescriptions[activeSection]}
                </p>
              </div>
              {sectionOverviews[activeSection] && (
                <SectionOverview overview={sectionOverviews[activeSection]} />
              )}
            </section>
          )}
        </main>
      </div>
    );
  }

  const isRegister = screen === "register";

  return (
    <main className="nexora-ambient flex min-h-screen items-center justify-center px-4 py-10 text-white">
      <div className="nexora-panel w-full max-w-md animate-fade-up rounded-3xl p-8">
        <h1 className="text-center text-4xl font-extrabold">
          Nex<span className="text-violet-500">ora</span>
        </h1>
        <h2 className="mt-7 text-2xl font-bold">
          {isRegister ? "Create your account" : "Welcome back"}
        </h2>
        <p className="mt-2 text-gray-400">
          {isRegister
            ? "Create an account to explore your dashboard."
            : "Sign in to continue to your dashboard."}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {isRegister && (
            <input
              required
              type="text"
              autoComplete="name"
              placeholder="Full name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className={inputClass}
            />
          )}
          <input
            required
            type="email"
            autoComplete="email"
            placeholder="Email address"
            list="nexora-saved-emails"
            value={email}
            onFocus={handleEmailFocus}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
          <datalist id="nexora-saved-emails">
            {savedEmails.map((savedEmail) => (
              <option key={savedEmail} value={savedEmail} />
            ))}
          </datalist>
          <input
            required
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={6}
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
          {isRegister && (
            <input
              required
              type="password"
              autoComplete="new-password"
              minLength={6}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={inputClass}
            />
          )}

          {error && <p className="text-sm text-red-400">{error}</p>}
          {notice && <p className="text-sm text-emerald-300">{notice}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 py-3 font-semibold shadow-lg shadow-violet-950/30 transition-all duration-300 hover:scale-[1.02] hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          {isRegister ? "Already have an account?" : "New to Nexora?"}{" "}
          <button
            type="button"
            onClick={() => {
              setScreen(isRegister ? "login" : "register");
              setError("");
              setNotice("");
            }}
            className="font-medium text-violet-400 hover:underline"
          >
            {isRegister ? "Sign in" : "Create account"}
          </button>
        </p>
        <p className="mt-5 text-center text-xs text-gray-500">
          Demo only — accounts are saved in this browser; this is not production authentication.
        </p>
      </div>
    </main>
  );
}