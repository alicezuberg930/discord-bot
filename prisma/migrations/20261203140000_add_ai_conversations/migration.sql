-- CreateTable
CREATE TABLE "ai_conversations" (
    "id" UUID NOT NULL,
    "guild_id" VARCHAR(32) NOT NULL,
    "discord_user_id" VARCHAR(32) NOT NULL,
    "summary" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ai_conversations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_conversation_turns" (
    "id" BIGSERIAL NOT NULL,
    "conversation_id" UUID NOT NULL,
    "user_message" TEXT NOT NULL,
    "assistant_message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ai_conversation_turns_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ai_conversations_guild_id_discord_user_id_key" ON "ai_conversations"("guild_id", "discord_user_id");

-- CreateIndex
CREATE INDEX "ai_conversation_turns_conversation_id_id_idx" ON "ai_conversation_turns"("conversation_id", "id");

-- AddForeignKey
ALTER TABLE "ai_conversation_turns" ADD CONSTRAINT "ai_conversation_turns_conversation_id_fkey" FOREIGN KEY ("conversation_id") REFERENCES "ai_conversations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
