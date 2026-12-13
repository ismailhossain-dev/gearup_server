import { Router } from "express";
import { chatController } from "./chat.controller";

const router = Router();
router.get("/general", chatController.chat)
export const chatRoute = router; 