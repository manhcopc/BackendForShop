import express, { Request, Response } from "express";
import access from "./access/index";
import { apiKey, permission } from "../auth/checkAuth";
// import { permission } from "process";
const router = express.Router();
//check apikey
router.use(apiKey);

// check permission
router.use(permission('0000'));
router.use('/v1/api', access);
export default router;