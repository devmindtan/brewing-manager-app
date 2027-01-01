import { prisma } from "../lib/prisma";

// Số điểm tối đa trả về cho biểu đồ một mẻ (lấy các điểm mới nhất).
export const MAX_CHART_POINTS = 500;

// Lưu một số đo. batchId để trống khi cảm biến không gửi kèm mã mẻ.
export const recordTemperature = (temperature: number, batchId: number | null) =>
  prisma.temperatureLog.create({ data: { temperature, batchId } });

// Số đo mới nhất: của một mẻ, hoặc của cảm biến nói chung.
export const getLatestTemperature = (batchId?: number) =>
  prisma.temperatureLog.findFirst({
    where: batchId ? { batchId } : undefined,
    orderBy: [{ timestamp: "desc" }, { id: "desc" }],
  });

// Lịch sử nhiệt độ của một mẻ, theo thời gian tăng dần.
export const getTemperaturesByBatch = async (batchId: number) => {
  const latest = await prisma.temperatureLog.findMany({
    where: { batchId },
    orderBy: [{ timestamp: "desc" }, { id: "desc" }],
    take: MAX_CHART_POINTS,
  });
  return latest.reverse();
};

export const batchExists = async (batchId: number) =>
  (await prisma.batch.count({ where: { id: batchId } })) > 0;
