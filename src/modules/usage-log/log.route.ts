import { Router } from "express";
import { logController } from "./log.controller";
import auth from "../../middleware/auth";
import { Role } from "../../generated/prisma/enums";

export const logRouter = Router()


logRouter.post("/",auth(), logController.createdUsageLog)
logRouter.get("/", logController.getUsageLogs)
logRouter.patch("/:id",auth(), logController.updateUsageLog)