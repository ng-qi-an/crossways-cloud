import { pgTable, text } from "drizzle-orm/pg-core"
import { user } from "./auth-schema.js"
export const devices = pgTable("devices", {
    id: text("id").primaryKey(),
    ownerId: text("owner_id").notNull().references(()=> user.id, { onDelete: 'cascade' }),
    name: text("name").notNull(),
    type: text("type").notNull(),
    rootId: text("root_id").notNull(),
    icon: text("icon").notNull(),
    createdAt: text("created_at").notNull(),
    updatedAt: text("updated_at").notNull(),
})