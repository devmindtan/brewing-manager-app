import express from "express";
const router = express.Router();

import { handleSendAlertEmail } from "../controllers/send_email";

router.post(
  "/send-email",
  handleSendAlertEmail
);

export default router;
