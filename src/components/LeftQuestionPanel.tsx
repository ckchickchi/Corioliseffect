import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LessonStage } from '../types/lesson';

export interface StepResponseState {
  /** Selected checkbox IDs for multi-select questions */
  selectedMultiIds: string[];
  /** Whether multi-select answers have been submitted */
  multiSubmitted: boolean;
  /** Selected option ID for single-choice questions */
  selectedSingleId: string | null;
  /** Selected option IDs keyed by sub-question ID for single-choice-group */
  selectedGroupAnswers: Record<string, string>;
}

interface LeftQuestionPanelProps {
  stage: LessonStage;
  allStages: LessonStage[];
  completedStageIds: Set<string>;
  stageIndex: number;
  totalStages: number;
  stepIndex: number;
  response: StepResponseState;
  isStepCompleted: boolean;
  onSelectStage: (index: number) => void;
  onSelectStep: (index: number) => void;
  onToggleMultiOption: (optionId: string) => void;
  onSubmitMulti: () => void;
  onRetryMulti: () => void;
  onSelectSingleOption: (optionId: string) => void;
  onSelectGroupOption: (questionId: string, optionId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LeftQuestionPanel({
  stage,
  allStages,
  completedStageIds,
  stageIndex,
  totalStages,
  stepIndex,
  response,
  isStepCompleted,
  onSelectStage,
  onSelectStep,
  onToggleMultiOption,
  onSubmitMulti,
  onRetryMulti,
  onSelectSingleOption,
  onSelectGroupOption,
  onPrev,
  onNext,
}: LeftQuestionPanelProps) {
  const currentStep = stage.steps[stepIndex];
  const hasMultipleSteps = stage.steps.length > 1;
  const isLastStepInStage = stepIndex === stage.steps.length - 1;
  const isLastStage = stageIndex === totalStages - 1;
  const canGoPrev = stageIndex > 0 || stepIndex > 0;

  const nextButtonLabel = !isLastStepInStage
    ? '下一步（切換左側引導）'
    : isLastStage
      ? '返回階段 0'
      : `前往階段 ${stage.stageNumber + 1}`;

  // Compute multi-select summary stats when submitted
  const multiStats =
    currentStep.question.kind === 'multi-select' && response.multiSubmitted
      ? (() => {
          const statements = currentStep.question.statements;
          const correctCount = statements.filter((item) => {
            const isChecked = response.selectedMultiIds.includes(item.id);
            return isChecked === item.isTrueStatement;
          }).length;
          return { correctCount, total: statements.length };
        })()
      : null;

  const selectedSingleOption =
    currentStep.question.kind === 'single-choice' && response.selectedSingleId
      ? currentStep.question.options.find((opt) => opt.id === response.selectedSingleId) ?? null
      : null;

  return (
    <aside className="flex h-full flex-col bg-white">
      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
        {/* Stage Header & Metadata */}
        <div className="mb-5 border-b border-slate-200 pb-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
            <span>
              階段 {stage.stageNumber} / {totalStages - 1}
            </span>
            {hasMultipleSteps && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  左側步驟 {stepIndex + 1} / {stage.steps.length}
                </span>
              </>
            )}
            {stage.isDraft && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-amber-700">規劃中預留頁</span>
              </>
            )}
          </div>

          <h2 className="text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {stage.title}
          </h2>

          {/* Multi-step internal switcher (Left side changes while Right iframe stays intact) */}
          {hasMultipleSteps && (
            <div
              className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-0.5"
              role="tablist"
              aria-label="階段內部步驟"
            >
              {stage.steps.map((step, idx) => {
                const active = idx === stepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectStep(idx)}
                    className={`min-w-[54px] flex-1 shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 tabular-nums ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    步驟 {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Step Title & Explanatory Prose */}
        {(currentStep.stepTitle ||
          currentStep.description ||
          currentStep.observationPrompt ||
          currentStep.summaryBlock) && (
          <div className="mb-6 space-y-4 border-b border-slate-200 pb-6">
            {currentStep.stepTitle && (
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                {currentStep.stepTitle}
              </h3>
            )}
            {currentStep.description && (
              <p className="text-[15px] leading-relaxed text-slate-600">
                {currentStep.description}
              </p>
            )}

            {currentStep.observationPrompt && (
              <div className="flex items-start gap-2.5 rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-3 text-sm leading-relaxed text-sky-900">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span>{currentStep.observationPrompt}</span>
              </div>
            )}

            {currentStep.summaryBlock && (
              <div className="space-y-2.5 pt-1">
                <p className="text-sm font-semibold text-slate-900">
                  {currentStep.summaryBlock.title}
                </p>
                <ol className="space-y-2">
                  {currentStep.summaryBlock.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Question Interaction Section */}
        <div>
          {currentStep.question.kind === 'multi-select' && (() => {
            const evaluationMode = currentStep.question.evaluationMode ?? 'per-item';
            const showDetailedFeedback = currentStep.question.showDetailedFeedback ?? true;
            const isOverallMode = evaluationMode === 'overall';
            const isOverallCorrect = Boolean(
              multiStats && multiStats.correctCount === multiStats.total
            );
            const lockCheckboxes = isOverallMode
              ? response.multiSubmitted && isOverallCorrect
              : response.multiSubmitted;

            return (
              <div>
                <div className="mb-3">
                  <p className="text-sm font-semibold text-slate-900">
                    {currentStep.question.prompt}
                  </p>
                  {currentStep.question.helperText && (
                    <p className="mt-1 text-xs text-slate-500">
                      {currentStep.question.helperText}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  {currentStep.question.statements.map((item) => {
                    const isChecked = response.selectedMultiIds.includes(item.id);
                    const isEvaluatedPerItem = !isOverallMode && response.multiSubmitted;
                    const userWasRight = isEvaluatedPerItem && isChecked === item.isTrueStatement;
                    const feedbackText = userWasRight
                      ? item.correctFeedback
                      : item.incorrectFeedback;

                    let containerClasses =
                      'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60';
                    if (!isEvaluatedPerItem && isChecked) {
                      containerClasses = 'border-sky-500 bg-sky-50/50';
                    } else if (isEvaluatedPerItem && userWasRight) {
                      containerClasses = 'border-emerald-300 bg-emerald-50/50';
                    } else if (isEvaluatedPerItem && !userWasRight) {
                      containerClasses = 'border-amber-300 bg-amber-50/50';
                    }

                    return (
                      <div
                        key={item.id}
                        className={`rounded-lg border transition-colors ${containerClasses}`}
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          disabled={lockCheckboxes}
                          onClick={() => onToggleMultiOption(item.id)}
                          className="flex w-full items-start gap-3 px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:cursor-default"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              isChecked
                                ? isEvaluatedPerItem
                                  ? userWasRight
                                    ? 'border-emerald-600 bg-emerald-600 text-white'
                                    : 'border-amber-600 bg-amber-600 text-white'
                                  : 'border-sky-600 bg-sky-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isChecked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </span>
                          <span className="text-sm leading-relaxed text-slate-800">{item.text}</span>
                        </button>

                        {/* Per-statement immediate feedback after submission (per-item mode only) */}
                        {isEvaluatedPerItem && (
                          <div className="border-t border-slate-200/70 px-4 py-2.5 text-xs leading-relaxed">
                            <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                              {userWasRight ? (
                                <>
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-600"
                                    aria-hidden="true"
                                  />
                                  <span className="text-emerald-800">
                                    判斷正確（此敘述為{item.isTrueStatement ? '正確' : '不正確'}）
                                  </span>
                                </>
                              ) : (
                                <>
                                  <XCircle
                                    className="h-4 w-4 shrink-0 text-amber-700"
                                    aria-hidden="true"
                                  />
                                  <span className="text-amber-900">
                                    判斷不正確（此敘述實際為{item.isTrueStatement ? '正確' : '不正確'}）
                                  </span>
                                </>
                              )}

                              {!userWasRight && item.clarifiedInStage && (
                                <>
                                  <span className="text-slate-400" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="text-sky-700">
                                    將於「{item.clarifiedInStage}」說明
                                  </span>
                                </>
                              )}
                            </div>
                            {showDetailedFeedback && feedbackText && (
                              <p className="mt-1 text-slate-700">{feedbackText}</p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Overall feedback banner when evaluationMode === 'overall' */}
                {isOverallMode && response.multiSubmitted && (
                  <div
                    className={`mt-4 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${
                      isOverallCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    {isOverallCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>
                          {currentStep.question.correctOverallFeedback ?? '完全正確，請點選下一步繼續。'}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>
                          {currentStep.question.incorrectOverallFeedback ??
                            '似乎有些地方不對喔，再多觀察一下。'}
                        </span>
                      </>
                    )}
                  </div>
                )}

                {/* Action bar for Multi-Select */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {!response.multiSubmitted || (isOverallMode && !isOverallCorrect) ? (
                    <button
                      type="button"
                      onClick={onSubmitMulti}
                      className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      {currentStep.question.submitLabel ?? '送出檢查'}
                    </button>
                  ) : isOverallMode ? (
                    <button
                      type="button"
                      onClick={onRetryMulti}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>重新作答</span>
                    </button>
                  ) : (
                    <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-slate-700 tabular-nums">
                        核對結果：共 {multiStats?.total} 題，判斷正確 {multiStats?.correctCount} 題
                      </span>
                      <button
                        type="button"
                        onClick={onRetryMulti}
                        className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>重新作答</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {currentStep.question.kind === 'single-choice' && (
            <div>
              <div className="mb-3">
                <p className="text-sm font-semibold text-slate-900">
                  {currentStep.question.prompt}
                </p>
                {currentStep.question.helperText && (
                  <p className="mt-1 text-xs text-slate-500">
                    {currentStep.question.helperText}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {currentStep.question.options.map((opt) => {
                  const isSelected = response.selectedSingleId === opt.id;
                  let btnStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-slate-50';
                  if (isSelected && opt.isCorrect) {
                    btnStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                  } else if (isSelected && !opt.isCorrect) {
                    btnStyle = 'border-amber-500 bg-amber-50/70 text-amber-950';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectSingleOption(opt.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${btnStyle}`}
                    >
                      <span className="leading-relaxed">{opt.label}</span>
                      {isSelected && (
                        opt.isCorrect ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertCircle
                            className="h-4 w-4 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                        )
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Diagnostic Feedback Box */}
              {selectedSingleOption && (
                <div
                  className={`mt-4 rounded-lg border px-4 py-3.5 text-sm leading-relaxed ${
                    selectedSingleOption.isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    {selectedSingleOption.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>回答正確</span>
                      </>
                    ) : currentStep.question.allowAnyAnswerToProceed ? (
                      <>
                        <AlertCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                        <span>
                          觀念解析（正確答案為「
                          {currentStep.question.options.find((opt) => opt.isCorrect)?.label}」）
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                        <span>提示說明 — 再試著點選其他選項</span>
                      </>
                    )}
                  </div>
                  <p>{selectedSingleOption.feedback}</p>
                </div>
              )}
            </div>
          )}

          {currentStep.question.kind === 'single-choice-group' && (() => {
            const subQuestions = currentStep.question.questions;
            const groupLayout = currentStep.question.layout ?? 'horizontal';
            const solvedCount = subQuestions.filter((subQ) => {
              const selectedId = response.selectedGroupAnswers[subQ.id];
              return Boolean(subQ.options.find((opt) => opt.id === selectedId)?.isCorrect);
            }).length;

            return (
              <div className="space-y-6">
                {currentStep.question.helperText && (
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span>{currentStep.question.helperText}</span>
                    <span className="shrink-0 font-medium text-slate-700">
                      已完成 {solvedCount} / {subQuestions.length}
                    </span>
                  </div>
                )}

                {subQuestions.map((subQ, qIdx) => {
                  const selectedId = response.selectedGroupAnswers[subQ.id] ?? null;
                  const selectedOpt =
                    selectedId ? subQ.options.find((opt) => opt.id === selectedId) ?? null : null;

                  return (
                    <div
                      key={subQ.id}
                      className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0"
                    >
                      <p className="mb-3 text-sm font-semibold leading-relaxed text-slate-900">
                        <span className="mr-1.5 font-mono text-xs text-sky-700 tabular-nums">
                          Q{qIdx + 1}.
                        </span>
                        {subQ.prompt}
                      </p>

                      {/* Option buttons (vertical list or horizontal grid) */}
                      {groupLayout === 'vertical' ? (
                        <div className="space-y-2">
                          {subQ.options.map((opt) => {
                            const isSelected = selectedId === opt.id;
                            let btnStyle =
                              'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-slate-50';
                            if (isSelected && opt.isCorrect) {
                              btnStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                            } else if (isSelected && !opt.isCorrect) {
                              btnStyle = 'border-amber-500 bg-amber-50/70 text-amber-950';
                            }

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => onSelectGroupOption(subQ.id, opt.id)}
                                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${btnStyle}`}
                              >
                                <span className="leading-relaxed">{opt.label}</span>
                                {isSelected &&
                                  (opt.isCorrect ? (
                                    <CheckCircle2
                                      className="h-4 w-4 shrink-0 text-emerald-600"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <AlertCircle
                                      className="h-4 w-4 shrink-0 text-amber-600"
                                      aria-hidden="true"
                                    />
                                  ))}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div
                          className={`grid gap-2 ${
                            subQ.options.length === 2
                              ? 'grid-cols-2'
                              : subQ.options.length === 3
                                ? 'grid-cols-3'
                                : 'grid-cols-2 sm:grid-cols-4'
                          }`}
                        >
                          {subQ.options.map((opt) => {
                            const isSelected = selectedId === opt.id;
                            let btnStyle =
                              'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-slate-50';
                            if (isSelected && opt.isCorrect) {
                              btnStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
                            } else if (isSelected && !opt.isCorrect) {
                              btnStyle = 'border-amber-500 bg-amber-50/70 text-amber-950';
                            }

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => onSelectGroupOption(subQ.id, opt.id)}
                                className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2.5 text-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${btnStyle}`}
                              >
                                <span>{opt.label}</span>
                                {isSelected &&
                                  (opt.isCorrect ? (
                                    <CheckCircle2
                                      className="h-4 w-4 shrink-0 text-emerald-600"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <AlertCircle
                                      className="h-4 w-4 shrink-0 text-amber-600"
                                      aria-hidden="true"
                                    />
                                  ))}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {selectedOpt && (
                        <div
                          className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                            selectedOpt.isCorrect
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                              : 'border-amber-200 bg-amber-50 text-amber-900'
                          }`}
                        >
                          <div className="mb-0.5 flex items-center gap-1.5 font-semibold">
                            {selectedOpt.isCorrect ? (
                              <>
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                                <span>回答正確</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle
                                  className="h-3.5 w-3.5 shrink-0 text-amber-600"
                                  aria-hidden="true"
                                />
                                <span>提示說明</span>
                              </>
                            )}
                          </div>
                          <p>{selectedOpt.feedback}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {currentStep.question.kind === 'summary' && (
            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-900">本階段重點整理</p>
              <ol className="space-y-2.5">
                {currentStep.question.keyTakeaways.map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
              {currentStep.question.nextPreview && (
                <p className="text-xs leading-relaxed text-slate-500">
                  {currentStep.question.nextPreview}
                </p>
              )}
            </div>
          )}

          {currentStep.question.kind === 'stage-review' && (() => {
            const reviewIds = currentStep.question.stageIds;
            const reviewEntries = reviewIds
              .map((id) => {
                const idx = allStages.findIndex((s) => s.id === id);
                if (idx === -1) return null;
                return { idx, stageItem: allStages[idx] };
              })
              .filter((entry): entry is { idx: number; stageItem: LessonStage } => entry !== null);

            return (
              <div className="space-y-3">
                {currentStep.question.prompt && (
                  <p className="text-sm font-semibold text-slate-900">
                    {currentStep.question.prompt}
                  </p>
                )}

                <div className="space-y-2.5">
                  {reviewEntries.map(({ idx, stageItem }) => {
                    const isDone = completedStageIds.has(stageItem.id);
                    return (
                      <button
                        key={stageItem.id}
                        type="button"
                        onClick={() => onSelectStage(idx)}
                        className="group flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-left transition-colors hover:border-sky-400 hover:bg-sky-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                            <span>階段 {stageItem.stageNumber}</span>
                            <span aria-hidden="true">·</span>
                            <span>共 {stageItem.steps.length} 個步驟</span>
                            {isDone && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  已完成
                                </span>
                              </>
                            )}
                          </div>
                          <div className="mt-1 truncate text-sm font-semibold text-slate-900 group-hover:text-sky-800">
                            {stageItem.title}
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                          <span>回顧</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* 暫時性外部超連結 */}
                <div className="pt-2">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSeQT3AJex6eH6LauRZnJTehuEjZLT9ivFDBQnIkxHBqB0Br-w/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-100"
                  >
                    <span>使用者回饋表單</span>
                  </a>
                </div>
      
      {/* Bottom Progression Bar */}
      <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-3.5 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>上一步</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              isStepCompleted
                ? 'bg-sky-600 text-white hover:bg-sky-700'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <span>{isStepCompleted ? nextButtonLabel : `略過並${nextButtonLabel}`}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
