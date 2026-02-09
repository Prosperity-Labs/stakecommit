"use client";

interface WeekProgressProps {
  totalWeeks: number;
  completedWeeks: number;
  failedWeeks: number;
  currentWeek?: number;
}

export default function WeekProgress({
  totalWeeks,
  completedWeeks,
  failedWeeks,
  currentWeek,
}: WeekProgressProps) {
  // Calculate current week based on completed + failed
  const evaluatedWeeks = completedWeeks + failedWeeks;
  const activeWeek = currentWeek || evaluatedWeeks + 1;

  return (
    <div className="brutal-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-black uppercase tracking-tight">
          Weekly Progress
        </h3>
        <span className="text-sm font-mono">
          {completedWeeks}/{totalWeeks} weeks passed
        </span>
      </div>

      <div className="flex gap-2">
        {Array.from({ length: totalWeeks }).map((_, i) => {
          const weekNum = i + 1;
          const isCompleted = weekNum <= completedWeeks;
          const isFailed =
            weekNum > completedWeeks && weekNum <= completedWeeks + failedWeeks;
          const isCurrent = weekNum === activeWeek && !isCompleted && !isFailed;
          const isLocked = weekNum > activeWeek;

          return (
            <div
              key={weekNum}
              className={`
                flex-1 aspect-square flex flex-col items-center justify-center
                border-2 border-black font-bold transition-all
                ${
                  isCompleted
                    ? "bg-green-600 text-white"
                    : isFailed
                    ? "bg-red-600 text-white"
                    : isCurrent
                    ? "bg-black text-white brutal-pulse"
                    : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                }
              `}
            >
              <span className="text-2xl">
                {isCompleted ? "✓" : isFailed ? "✗" : isLocked ? "🔒" : weekNum}
              </span>
              <span className="text-xs mt-1">Week {weekNum}</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mt-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-600 border border-black"></div>
          <span>Passed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 border border-black"></div>
          <span>Failed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-black border border-black"></div>
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[var(--muted)] border border-black"></div>
          <span>Locked</span>
        </div>
      </div>
    </div>
  );
}
