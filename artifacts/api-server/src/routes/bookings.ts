import { Router, type IRouter } from "express";
import { db, bookingsTable, insertBookingSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();
const fallbackBookings: Array<{
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  service_type: string;
  preferred_date: string;
  notes: string | null;
}> = [];
let nextFallbackBookingId = 1;

router.get("/bookings", async (_req, res) => {
  try {
    if (!db) {
      res.json(
        [...fallbackBookings].sort((left, right) =>
          right.created_at.localeCompare(left.created_at),
        ),
      );
      return;
    }

    const bookings = await db
      .select()
      .from(bookingsTable)
      .orderBy(desc(bookingsTable.created_at));
    res.json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/bookings", async (req, res) => {
  try {
    const parsed = insertBookingSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }

    if (!db) {
      const booking = {
        id: String(nextFallbackBookingId++),
        created_at: new Date().toISOString(),
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        service_type: parsed.data.service_type,
        preferred_date: parsed.data.preferred_date,
        notes: parsed.data.notes ?? null,
      };

      fallbackBookings.unshift(booking);
      res.status(201).json(booking);
      return;
    }

    const [booking] = await db
      .insert(bookingsTable)
      .values(parsed.data)
      .returning();
    res.status(201).json(booking);
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
