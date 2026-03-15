import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Copy, Check, Calendar, MessageSquare, Star, LogOut, Eye, EyeOff } from "lucide-react";
import { useAdminBookings } from "@/hooks/use-admin";
import { useListFeedbacks } from "@workspace/api-client-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const ADMIN_USERNAME = "SK@21";
const ADMIN_PASSWORD = "SK1234";

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem("sk_admin_auth", "true");
        onLogin();
      } else {
        setError("Invalid username or password. Please try again.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-xl">
            <img src="/auto-rickshaw.png" alt="SK Auto" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-white">SK Auto Service</h1>
          <p className="text-white/60 mt-1">Admin Portal</p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl p-8">
          <h2 className="text-xl font-bold text-foreground mb-6 text-center">Sign In to Continue</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                placeholder="Enter username"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-border bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary text-secondary font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              ← Back to Website
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  const isAuthed = sessionStorage.getItem("sk_admin_auth") === "true";
  const [authed, setAuthed] = useState(isAuthed);
  const { data: bookings = [], isLoading: loadingBookings } = useAdminBookings();
  const { data: feedbacks = [], isLoading: loadingFeedbacks } = useListFeedbacks();

  const [activeTab, setActiveTab] = useState<"bookings" | "feedbacks">("bookings");
  const [copiedType, setCopiedType] = useState<"bookings" | "feedbacks" | null>(null);

  if (!authed) {
    return <LoginScreen onLogin={() => setAuthed(true)} />;
  }

  const handleLogout = () => {
    sessionStorage.removeItem("sk_admin_auth");
    setAuthed(false);
  };

  const copyToClipboard = (type: "bookings" | "feedbacks") => {
    const data = type === "bookings" ? bookings : feedbacks;
    if (!data || data.length === 0) return;
    const headers = Object.keys(data[0]).join('\t');
    const rows = data.map((row: any) =>
      Object.values(row).map(val => String(val).replace(/\t/g, ' ')).join('\t')
    ).join('\n');
    navigator.clipboard.writeText(`${headers}\n${rows}`).then(() => {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2000);
    });
  };

  if (loadingBookings || loadingFeedbacks) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

      {/* Top bar */}
      <div className="bg-secondary text-white px-4 sm:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <img src="/auto-rickshaw.png" alt="SK Auto" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <div className="font-bold text-sm">SK Auto Service</div>
            <div className="text-xs text-white/60">Admin Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-white/70 hover:text-primary transition-colors flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Website
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-white/70 hover:text-red-400 transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage bookings and customer feedback</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-5 mb-8">
          <div className="bg-white rounded-2xl border border-border p-6 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-black text-secondary">{bookings.length}</div>
              <div className="text-sm text-muted-foreground font-medium">Total Bookings</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-6 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-black text-secondary">{feedbacks.length}</div>
              <div className="text-sm text-muted-foreground font-medium">Total Feedbacks</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all text-sm ${
              activeTab === "bookings"
                ? "bg-secondary text-white shadow-md"
                : "bg-white text-muted-foreground border border-border hover:border-primary hover:text-primary"
            }`}
          >
            <Calendar className="w-4 h-4" />
            Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab("feedbacks")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all text-sm ${
              activeTab === "feedbacks"
                ? "bg-secondary text-white shadow-md"
                : "bg-white text-muted-foreground border border-border hover:border-primary hover:text-primary"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Feedback ({feedbacks.length})
          </button>
        </div>

        <div className="bg-white rounded-[2rem] shadow-lg border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex justify-between items-center bg-stone-50/50">
            <h2 className="text-xl font-bold text-foreground">
              {activeTab === "bookings" ? "Recent Bookings" : "Customer Feedback"}
            </h2>
            <button
              onClick={() => copyToClipboard(activeTab)}
              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-border rounded-xl text-sm font-medium hover:border-primary hover:text-primary transition-all active:scale-95"
            >
              {copiedType === activeTab ? (
                <><Check className="w-4 h-4 text-green-600" /> Copied!</>
              ) : (
                <><Copy className="w-4 h-4" /> Export to Excel</>
              )}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                  {activeTab === "bookings" ? (
                    <>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Name</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Service</th>
                      <th className="px-6 py-4 font-semibold">Travel Date</th>
                      <th className="px-6 py-4 font-semibold">Notes</th>
                    </>
                  ) : (
                    <>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Name</th>
                      <th className="px-6 py-4 font-semibold">Service Used</th>
                      <th className="px-6 py-4 font-semibold">Rating</th>
                      <th className="px-6 py-4 font-semibold">Review</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {activeTab === "bookings" && bookings.length > 0 && bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm text-muted-foreground whitespace-nowrap">
                      {format(new Date(b.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">{b.full_name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{b.email}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1.5 bg-primary/10 text-secondary rounded-lg text-xs font-bold border border-primary/20">
                        {b.service_type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{b.preferred_date}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate" title={b.notes ?? ""}>{b.notes || '—'}</td>
                  </tr>
                ))}

                {activeTab === "feedbacks" && feedbacks.length > 0 && feedbacks.map((f) => (
                  <tr key={f.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm text-muted-foreground whitespace-nowrap">
                      {format(new Date(f.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">{f.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {(f as any).service_type || '—'}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-0.5">
                        {[...Array(f.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground max-w-md">{f.content}</td>
                  </tr>
                ))}

                {((activeTab === "bookings" && bookings.length === 0) ||
                  (activeTab === "feedbacks" && feedbacks.length === 0)) && (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center text-muted-foreground">
                      <div className="flex flex-col items-center gap-3">
                        {activeTab === "bookings" ? <Calendar className="w-10 h-10 text-border" /> : <MessageSquare className="w-10 h-10 text-border" />}
                        <span className="text-lg font-medium">No {activeTab} yet</span>
                        <span className="text-sm">Records will appear here once submitted.</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
