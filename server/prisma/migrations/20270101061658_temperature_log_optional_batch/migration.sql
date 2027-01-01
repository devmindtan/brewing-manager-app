-- DropForeignKey
ALTER TABLE "TemperatureLog" DROP CONSTRAINT "TemperatureLog_batchId_fkey";

-- AlterTable
ALTER TABLE "TemperatureLog" ALTER COLUMN "batchId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "TemperatureLog_batchId_timestamp_idx" ON "TemperatureLog"("batchId", "timestamp");

-- CreateIndex
CREATE INDEX "TemperatureLog_timestamp_idx" ON "TemperatureLog"("timestamp");

-- AddForeignKey
ALTER TABLE "TemperatureLog" ADD CONSTRAINT "TemperatureLog_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "Batch"("id") ON DELETE SET NULL ON UPDATE CASCADE;
