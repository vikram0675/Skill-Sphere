import { Router } from "express";
import {
  recommend,
  prerequisites,
  search,
} from "../controllers/recommendationController";

const router = Router();

router.get("/recommend/:skill", recommend);
router.get("/learning-path/:skill", prerequisites);
router.get("/search", search);

export default router;