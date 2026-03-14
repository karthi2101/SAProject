import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Copy, Check, Calendar, MessageSquare } from "lucide-react";
import { useAdminBookings } from "@/hooks/use-admin";
import { useListFeedbacks } from "@workspace/api-client-react";
import { format } from "date-fns";

export default function AdminPage() {
  const { data: bookings = [], isLoading: loadingBookings } = useAdminBookings();
  const { data: feedbacks = [], isLoading: loadingFeedbacks } = useListFeedbacks();
  
  const [activeTab, setActiveTab] = useState<"bookings" | "feedbacks">("bookings");
  const [copiedType, setCopiedType] = useState<"bookings" | "feedbacks" | null>(null);

  const copyToClipboard = (type: "bookings" | "feedbacks") => {
    const data = type === "bookings" ? bookings : feedbacks;
    if (!data || data.length === 0) return;

    // Create TSV for easy Excel pasting
    const headers = Object.keys(data[0]).join('\t');
    const rows = data.map((row: any) => 
      Object.values(row).map(val => String(val).replace(/\t/g, ' ')).join('\t')
    ).join('\n');
    
    const fullText = `${headers}\n${rows}`;
    
    navigator.clipboard.writeText(fullText).then(() => {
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
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Website
          </Link>
          <h1 className="text-4xl font-serif font-bold text-foreground">Admin Portal</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage your bookings and visitor feedback</p>
        </div>

        {/* Custom Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              activeTab === "bookings" 
                ? "bg-foreground text-white shadow-md" 
                : "bg-white text-muted-foreground border border-border hover:border-primary"
            }`}
          >
            <Calendar className="w-5 h-5" />
            Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab("feedbacks")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              activeTab === "feedbacks" 
                ? "bg-foreground text-white shadow-md" 
                : "bg-white text-muted-foreground border border-border hover:border-primary"
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Feedback ({feedbacks.length})
          </button>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl shadow-stone-200/40 border border-border overflow-hidden">
          <div className="p-8 border-b border-border flex justify-between items-center bg-stone-50/50">
            <h2 className="text-2xl font-serif font-bold">
              {activeTab === "bookings" ? "Recent Bookings" : "User Feedback"}
            </h2>
            <button 
              onClick={() => copyToClipboard(activeTab)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-border rounded-xl font-medium hover:border-primary hover:text-primary transition-all active:scale-95"
            >
              {copiedType === activeTab ? (
                <><Check className="w-4 h-4 text-green-600" /> Copied</>
              ) : (
                <><Copy className="w-4 h-4" /> Export Excel</>
              )}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 text-muted-foreground text-xs uppercase tracking-wider border-b border-border">
                  {activeTab === "bookings" ? (
                    <>
                      <th className="px-8 py-5 font-semibold">Created</th>
                      <th className="px-8 py-5 font-semibold">Name</th>
                      <th className="px-8 py-5 font-semibold">Contact</th>
                      <th className="px-8 py-5 font-semibold">Service</th>
                      <th className="px-8 py-5 font-semibold">Travel Date</th>
                      <th className="px-8 py-5 font-semibold">Notes</th>
                    </>
                  ) : (
                    <>
                      <th className="px-8 py-5 font-semibold">Date</th>
                      <th className="px-8 py-5 font-semibold">Name</th>
                      <th className="px-8 py-5 font-semibold">Rating</th>
                      <th className="px-8 py-5 font-semibold">Review</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {activeTab === "bookings" && bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="px-8 py-5 text-sm text-muted-foreground whitespace-nowrap">
                      {format(new Date(b.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-8 py-5 text-sm font-semibold text-foreground">{b.full_name}</td>
                    <td className="px-8 py-5 text-sm text-muted-foreground">{b.email}</td>
                    <td className="px-8 py-5 text-sm">
                      <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-bold border border-primary/20">
                        {b.service_type}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm font-medium">{b.preferred_date}</td>
                    <td className="px-8 py-5 text-sm text-muted-foreground max-w-xs truncate" title={b.notes}>{b.notes || '-'}</td>
                  </tr>
                ))}

                {activeTab === "feedbacks" && feedbacks.map((f) => (
                  <tr key={f.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="px-8 py-5 text-sm text-muted-foreground whitespace-nowrap">
                      {format(new Date(f.created_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-8 py-5 text-sm font-semibold text-foreground">{f.name}</td>
                    <td className="px-8 py-5 text-sm">
                      <div className="flex gap-1">
                        {[...Array(f.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-muted-foreground max-w-md">{f.content}</td>
                  </tr>
                ))}

                {((activeTab === "bookings" && bookings.length === 0) || 
                  (activeTab === "feedbacks" && feedbacks.length === 0)) && (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center text-muted-foreground text-lg">
                      No records found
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
