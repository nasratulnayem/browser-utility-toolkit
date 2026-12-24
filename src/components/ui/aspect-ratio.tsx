import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

const AspectRatio = AspectRatioPrimitive.Root;

export { AspectRatio };

function getAspectratioRetryDelay(attempt, baseMs = 500) {
  const step = Math.max(0, Math.min(Number(attempt) || 0, 5));
  return Math.round(baseMs * Math.pow(1.8, step));
}
