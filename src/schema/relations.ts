import { defineRelationsPart } from "drizzle-orm";
import { user } from "./auth-schema.js";
import { devices } from "./schema.js";

export const relations = defineRelationsPart({user, devices}, (r)=>({
    user: {
        devices: r.many.devices()
    },
    devices: {
        owner: r.one.user({
            from: r.devices.ownerId,
            to: r.user.id
        })
    }
}))