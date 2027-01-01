export interface BatchSteps {
  batchId: number;
  recipeStepId: number;
  stepOrder: number;
  startedAt: string | Date | null;
  scheduledEndAt: string | Date | null;
}

// Trạng thái mẻ suy ra từ lịch các bước so với giờ hiện tại (không lưu trong DB).
export const getBatchStatus = (
  batchSteps: BatchSteps[],
  isCancelled: boolean
): string => {
  if (isCancelled) return "Đã hủy";

  const now = new Date();
  const sortedSteps = [...batchSteps].sort((a, b) => a.stepOrder - b.stepOrder);

  for (const step of sortedSteps) {
    const start = step.startedAt ? new Date(step.startedAt) : null;
    const end = step.scheduledEndAt ? new Date(step.scheduledEndAt) : null;

    if (start && now < start) {
      return `Sắp tới: Bước ${step.stepOrder}`;
    }

    if (start && end && now >= start && now <= end) {
      return `Đang thực hiện: Bước ${step.stepOrder}`;
    }
  }

  const allStarted = sortedSteps.every((step) => !!step.startedAt);
  if (allStarted) return "Đã hoàn thành";

  const noneStarted = sortedSteps.every((step) => !step.startedAt);
  if (noneStarted) return "Chưa bắt đầu";

  return "Đang chờ bước tiếp theo";
};
