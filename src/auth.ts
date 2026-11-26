import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { db } from "./db.js";
import { electron } from "@better-auth/electron";
import { webOrigins } from "./origins.js";
import * as schema from "./schema/auth-schema.js";

export const auth = betterAuth({
    emailAndPassword: { 
        enabled: true, 
    }, 
    trustedOrigins: [...webOrigins, "com.ngqian.crossways:/"],
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
    }),
    plugins: [electron()],
});