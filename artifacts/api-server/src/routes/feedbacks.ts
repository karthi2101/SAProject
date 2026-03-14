import { Router, type IRouter } from "express";
import { db, feedbacksTable, insertFeedbackSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/feedbacks", async (_req, res) => {
  try {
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
