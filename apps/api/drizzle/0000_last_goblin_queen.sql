CREATE TYPE "public"."role" AS ENUM('doctor', 'user');--> statement-breakpoint
CREATE TABLE "doctors" (
	"id" uuid PRIMARY KEY DEFAULT '7f6531e7-13b2-45ff-ad78-69a21a1c3466' NOT NULL,
	"email" varchar(250) NOT NULL,
	"password" varchar(10) NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"role" "role" DEFAULT 'doctor' NOT NULL,
	CONSTRAINT "doctors_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT '3b9389c9-37b2-4330-a7c8-e43a33828081' NOT NULL,
	"email" varchar(250) NOT NULL,
	"password" varchar(10) NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"doctor_id" uuid NOT NULL,
	"role" "role" DEFAULT 'user' NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_doctor_id_doctors_id_fk" FOREIGN KEY ("doctor_id") REFERENCES "public"."doctors"("id") ON DELETE cascade ON UPDATE no action;