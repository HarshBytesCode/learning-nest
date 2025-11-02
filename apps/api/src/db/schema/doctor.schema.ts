import { randomUUID } from "crypto";
import { relations } from "drizzle-orm";
import { varchar } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { users } from "./user.schema";
import { pgEnum } from "drizzle-orm/pg-core";
import { roleEnum } from "./enums";



export const doctors = pgTable('doctors', {
    id: uuid('id').default(randomUUID()).primaryKey(),
    email: varchar('email', {length: 250}).notNull().unique(),
    password: varchar('password', { length: 10}).notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    role: roleEnum('role').notNull().default('doctor')
})

export const doctorRelations = relations(doctors, ({many}) => ({
    users: many(users)
}))