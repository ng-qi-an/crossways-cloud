import { pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { user } from "./auth-schema.js"
export const devices = pgTable("devices", {
    id: text("id").primaryKey(),
    ownerId: text("owner_id").notNull().references(()=> user.id, { onDelete: 'cascade' }),
    name: text("name").notNull(),
    type: text("type").notNull(),
    rootId: text("root_id").notNull(),
    icon: text("icon").notNull(),
    colour: text("colour").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})