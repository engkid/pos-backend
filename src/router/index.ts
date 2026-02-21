import { Router } from "express";
import { posController } from "../controller/pos.controller";

const router: Router = Router();

router.get('/merchants', posController.getMerchants)

export default router;