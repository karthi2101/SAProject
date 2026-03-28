import { Router, type IRouter } from "express";
import { db, feedbacksTable, insertFeedbackSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();
const fallbackFeedbacks: Array<{
  id: string;
  created_at: string;
  name: string;
  content: string;
  rating: number;
  service_type: string | null;
}> = [];
let nextFallbackFeedbackId = 1;

router.get("/feedbacks", async (_req, res) => {
  try {
    if (!db) {
      res.json(
        [...fallbackFeedbacks]
          .sort((left, right) => right.created_at.localeCompare(left.created_at))
          .slice(0, 20),
      );
      return;
    }

    const feedbacks = await db
      .select()
      .from(feedbacksTable)
      .orderBy(desc(feedbacksTable.created_at))
      .limit(20);
    res.json(feedbacks);
  } catch (err) {
    console.error("Error fetching feedbacks:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/feedbacks", async (req, res) => {
  try {
    const parsed = insertFeedbackSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.message });
      return;
    }

    if (!db) {
      const feedback = {
        id: String(nextFallbackFeedbackId++),
        created_at: new Date().toISOString(),
        name: parsed.data.name,
        content: parsed.data.content,
        rating: parsed.data.rating,
        service_type: parsed.data.service_type ?? null,
      };

      fallbackFeedbacks.unshift(feedback);
      res.status(201).json(feedback);
      return;
    }

    const [feedback] = await db
      .insert(feedbacksTable)
      .values(parsed.data)
      .returning();
    res.status(201).json(feedback);
  } catch (err) {
    console.error("Error creating feedback:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
