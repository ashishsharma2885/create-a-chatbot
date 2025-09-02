import express from 'express'
import { message } from '../controller/chat.message.js';

const router = express.Router();

router.post("/message", message)

export default router