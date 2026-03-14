import { pgTable, text, serial, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  full_name: text("full_name").notNull(),
  email: text("email").notNull(),
  service_type: text("service_type").notNull(),
  preferred_date: date("preferred_date").notNull(),
  notes: text("notes"),
});

export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, created_at: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookingsTable.$inferSelect;
