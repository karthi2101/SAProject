import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import feedbacksRouter from "./feedbacks";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookingsRouter);
router.use(feedbacksRouter);

export default router;
