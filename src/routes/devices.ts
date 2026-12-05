import { Router } from "express";
import requireAuth from "../middlewares/requireAuth.js";
import { db } from "../db.js";
import { devices } from "../schema/schema.js";
import { generateId } from "better-auth";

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

router.post("/create", async (req, res) => {
    const body = req.body;
    const device = await db.insert(devices).values({
        id: generateId(32),
        ownerId: req.user!.id,
        name: body.name,
        type: body.type,
        rootId: body.rootId,
        icon: body.icon,
        colour: body.colour,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    })
    return res.status(200).json(device);
});

export default router;