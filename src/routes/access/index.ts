import express, { Request, Response } from "express";
import { AccessController } from "../../controllers/access.controller";
import { asyncHandler } from "../../auth/checkAuth";
const router = express.Router();
const accessController = new AccessController();

// sign-up route
router.post('/signup', asyncHandler(accessController.signUp));
router.post('/login', asyncHandler(accessController.login));


export default router;