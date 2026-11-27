import { Router } from "express";
import requireAuth from "../middlewares/requireAuth.js";
import { db } from "../db.js";

const router = Router();

router.use(requireAuth);

router.get("/get/root/:rootId", async (req, res) => {
    const device = await db.query.devices.findFirst({
        where: {
            ownerId: req.user?.id,
            rootId: req.params.rootId
        }
    })
    if (!device) {
        return res.status(404).json({ error: "Device not found" });
    }
    return res.status(200).json(device);
});

export default router;