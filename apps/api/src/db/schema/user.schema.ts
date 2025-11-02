import { char } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { varchar } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { doctors } from "./doctor.schema";
import { relations } from "drizzle-orm";
import { roleEnum } from "./enums";
import { randomUUID } from "crypto";



export const users = pgTable('users', {
    id: uuid('id').default(randomUUID()).primaryKey(),
    email: varchar("email", { length: 250 }).notNull().unique(),
    password: varchar("password", { length: 10}).notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    doctorId: uuid("doctor_id").notNull().references(
        () => doctors.id, { onDelete: 'cascade'}
    ),
    role: roleEnum('role').notNull().default('user')
});

export const usersRelations = relations(users, ({ one }) => ({
    doctor: one(doctors, {
        fields: [users.doctorId],
        references: [doctors.id]
    })
}))


