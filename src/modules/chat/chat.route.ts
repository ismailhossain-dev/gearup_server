import { Router } from "express";
import { chatController } from "./chat.controller";

const router = Router();
router.get("/general", chatController.chat)

router.get("/stream",chatController.stream )
export const chatRoute = router; 