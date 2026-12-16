import { Check, RotateCcw } from 'lucide-react';
import { LessonStage } from '../types/lesson';

interface TopBarProps {
  stages: LessonStage[];
  activeStageIndex: number;
  completedStageIds: Set<string>;
  onSelectStage: (index: number) => void;
  onResetProgress: () => void;
}

export function TopBar({
  stages,
  activeStageIndex,
  completedStageIds,
  onSelectStage,
  onResetProgress,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line brand title */}
        <div className="shrink-0">
          <h1 className="whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            科氏力學習站 － 竹科實中陳其昌
          </h1>
        </div>

        {/* Zone 2: Stage navigation links */}
        <nav
          aria-label="學習階段導覽"
          className="flex min-w-0 flex-1 items-center justify-start gap-2 overflow-x-auto sm:justify-center sm:gap-6"
        >
          {stages.map((stage, index) => {
            const isActive = index === activeStageIndex;
            const isCompleted = completedStageIds.has(stage.id);

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(index)}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isActive
                    ? 'border-sky-600 text-sky-700'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {isCompleted && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                )}
                <span>{stage.navLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:px-4"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>重設進度</span>
          </button>
        </div>
      </div>
    </header>
  );
}
