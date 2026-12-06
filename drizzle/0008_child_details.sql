-- Session 14: birthday, diagnosis and medication on the child profile. Safe to run more than once (Neon SQL Editor).
ALTER TABLE "child" ADD COLUMN IF NOT EXISTS "birth_date" date;
ALTER TABLE "child" ADD COLUMN IF NOT EXISTS "diagnosed_by" text;
ALTER TABLE "child" ADD COLUMN IF NOT EXISTS "diagnosis" text;
ALTER TABLE "child" ADD COLUMN IF NOT EXISTS "takes_medication" text;
ALTER TABLE "child" ADD COLUMN IF NOT EXISTS "medications" text;
