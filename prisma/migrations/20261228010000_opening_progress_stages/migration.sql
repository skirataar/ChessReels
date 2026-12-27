-- Add 3-stage mastery column to UserOpeningProgress
-- Existing mastered rows receive stage = 3; future rows default to 0.
ALTER TABLE "UserOpeningProgress"
    ADD COLUMN IF NOT EXISTS "stage" INTEGER NOT NULL DEFAULT 3;

ALTER TABLE "UserOpeningProgress"
    ALTER COLUMN "stage" SET DEFAULT 0;
