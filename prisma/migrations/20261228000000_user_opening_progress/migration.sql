-- Opening Teacher mastery tracking per user
-- Idempotent so it can be applied safely on existing databases.
CREATE TABLE IF NOT EXISTS "UserOpeningProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "openingSlug" TEXT NOT NULL,
    "lineId" TEXT NOT NULL,
    "masteredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserOpeningProgress_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "UserOpeningProgress_userId_openingSlug_lineId_key"
    ON "UserOpeningProgress"("userId", "openingSlug", "lineId");

CREATE INDEX IF NOT EXISTS "UserOpeningProgress_userId_idx"
    ON "UserOpeningProgress"("userId");

CREATE INDEX IF NOT EXISTS "UserOpeningProgress_userId_openingSlug_idx"
    ON "UserOpeningProgress"("userId", "openingSlug");

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'UserOpeningProgress_userId_fkey'
    ) THEN
        ALTER TABLE "UserOpeningProgress"
            ADD CONSTRAINT "UserOpeningProgress_userId_fkey"
            FOREIGN KEY ("userId") REFERENCES "User"("id")
            ON DELETE CASCADE ON UPDATE CASCADE;
    END IF;
END $$;
