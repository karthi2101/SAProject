import { useQuery } from "@tanstack/react-query";
import type { Booking } from "@workspace/api-client-react";

// The generated Orval hooks might missing GET /api/bookings for admin
// So we provide a custom fallback hook here.
export function useAdminBookings() {
  return useQuery({
    queryKey: ["/api/bookings", "admin"],
    queryFn: async () => {
      const res = await fetch("/api/bookings");
      if (!res.ok) {
        // If the endpoint is completely missing, we return empty array to prevent crashing UI
        if (res.status === 404) return [] as Booking[];
        throw new Error("Failed to fetch bookings");
      }
      return res.json() as Promise<Booking[]>;
    },
  });
}
