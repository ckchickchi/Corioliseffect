import { useState } from 'react';
import { LeftQuestionPanel, StepResponseState } from './components/LeftQuestionPanel';
import { RightMediaStage } from './components/RightMediaStage';
import { TopBar } from './components/TopBar';
import { CORIOLIS_STAGES } from './data/stages';
import { LessonStep } from './types/lesson';

const EMPTY_RESPONSE: StepResponseState = {
  selectedMultiIds: [],
  multiSubmitted: false,
  selectedSingleId: null,
  selectedGroupAnswers: {},
};

function checkStepCompleted(step: LessonStep, response: StepResponseState): boolean {
  if (step.question.kind === 'multi-select') {
    if (!response.multiSubmitted) return false;
    if (step.question.evaluationMode === 'overall') {
      return step.question.statements.every(
        (item) => response.selectedMultiIds.includes(item.id) === item.isTrueStatement
      );
    }
    return true;
  }
  if (step.question.kind === 'single-choice') {
    if (!response.selectedSingleId) return false;
    if (step.question.allowAnyAnswerToProceed) return true;
    const chosen = step.question.options.find((opt) => opt.id === response.selectedSingleId);
    return Boolean(chosen?.isCorrect);
  }
  if (step.question.kind === 'single-choice-group') {
    return step.question.questions.every((subQ) => {
      const chosenId = response.selectedGroupAnswers[subQ.id];
      return Boolean(subQ.options.find((opt) => opt.id === chosenId)?.isCorrect);
    });
  }
  return true;
}

export default function App() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [stepByStage, setStepByStage] = useState<Record<string, number>>({});
  const [responses, setResponses] = useState<Record<string, StepResponseState>>({});
  const [completedStageIds, setCompletedStageIds] = useState<Set<string>>(() => new Set());
  const [isRightExpanded, setIsRightExpanded] = useState(false);

  const currentStage = CORIOLIS_STAGES[activeStageIndex];
  const currentStepIndex = stepByStage[currentStage.id] ?? 0;
  const currentStep = currentStage.steps[currentStepIndex];
  const currentResponse = responses[currentStep.id] ?? EMPTY_RESPONSE;
  const isCurrentStepCompleted = checkStepCompleted(currentStep, currentResponse);

  const handleSelectStage = (index: number) => {
    setActiveStageIndex(index);
    setIsRightExpanded(false);
  };

  const handleSelectStep = (stepIndex: number) => {
    setStepByStage((prev) => ({
      ...prev,
      [currentStage.id]: stepIndex,
    }));
  };

  const updateStepResponse = (stepId: string, updater: (prev: StepResponseState) => StepResponseState) => {
    setResponses((prev) => {
      const existing = prev[stepId] ?? EMPTY_RESPONSE;
      return {
        ...prev,
        [stepId]: updater(existing),
      };
    });
  };

  const handleToggleMultiOption = (optionId: string) => {
    updateStepResponse(currentStep.id, (prev) => {
      const exists = prev.selectedMultiIds.includes(optionId);
      return {
        ...prev,
        multiSubmitted: false,
        selectedMultiIds: exists
          ? prev.selectedMultiIds.filter((id) => id !== optionId)
          : [...prev.selectedMultiIds, optionId],
      };
    });
  };

  const handleSubmitMulti = () => {
    updateStepResponse(currentStep.id, (prev) => ({
      ...prev,
      multiSubmitted: true,
    }));
  };

  const handleRetryMulti = () => {
    updateStepResponse(currentStep.id, () => ({
      ...EMPTY_RESPONSE,
    }));
  };

  const handleSelectSingleOption = (optionId: string) => {
    updateStepResponse(currentStep.id, (prev) => ({
      ...prev,
      selectedSingleId: optionId,
    }));
  };

  const handleSelectGroupOption = (questionId: string, optionId: string) => {
    updateStepResponse(currentStep.id, (prev) => ({
      ...prev,
      selectedGroupAnswers: {
        ...prev.selectedGroupAnswers,
        [questionId]: optionId,
      },
    }));
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      handleSelectStep(currentStepIndex - 1);
      return;
    }
    if (activeStageIndex > 0) {
      const prevStageIndex = activeStageIndex - 1;
      const prevStage = CORIOLIS_STAGES[prevStageIndex];
      setActiveStageIndex(prevStageIndex);
      setStepByStage((prev) => ({
        ...prev,
        [prevStage.id]: prevStage.steps.length - 1,
      }));
    }
  };

  const handleNext = () => {
    if (currentStepIndex < currentStage.steps.length - 1) {
      handleSelectStep(currentStepIndex + 1);
      return;
    }

    // Mark current stage completed when advancing past its final step
    setCompletedStageIds((prev) => {
      const next = new Set(prev);
      next.add(currentStage.id);
      return next;
    });

    if (activeStageIndex < CORIOLIS_STAGES.length - 1) {
      setActiveStageIndex(activeStageIndex + 1);
    } else {
      setActiveStageIndex(0);
    }
  };

  const handleResetProgress = () => {
    setActiveStageIndex(0);
    setStepByStage({});
    setResponses({});
    setCompletedStageIds(new Set());
    setIsRightExpanded(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:h-screen lg:overflow-hidden">
      <TopBar
        stages={CORIOLIS_STAGES}
        activeStageIndex={activeStageIndex}
        completedStageIds={completedStageIds}
        onSelectStage={handleSelectStage}
        onResetProgress={handleResetProgress}
      />

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col-reverse overflow-hidden lg:flex-row">
        {/* Left Panel: Guided Text, Multi-step Switcher & Interactive Q&A */}
        {!isRightExpanded && (
          <div className="w-full border-t border-slate-200 lg:h-full lg:w-[40%] lg:min-w-[380px] lg:max-w-[520px] lg:border-r lg:border-t-0">
            <LeftQuestionPanel
              stage={currentStage}
              allStages={CORIOLIS_STAGES}
              completedStageIds={completedStageIds}
              stageIndex={activeStageIndex}
              totalStages={CORIOLIS_STAGES.length}
              stepIndex={currentStepIndex}
              response={currentResponse}
              isStepCompleted={isCurrentStepCompleted}
              onSelectStage={handleSelectStage}
              onSelectStep={handleSelectStep}
              onToggleMultiOption={handleToggleMultiOption}
              onSubmitMulti={handleSubmitMulti}
              onRetryMulti={handleRetryMulti}
              onSelectSingleOption={handleSelectSingleOption}
              onSelectGroupOption={handleSelectGroupOption}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>
        )}

        {/* Right Panel: Embedded YouTube Video / External Simulation Webpages */}
        <div className="h-[46vh] min-h-[320px] w-full flex-1 lg:h-full">
          <RightMediaStage
            media={currentStage.rightMedia}
            isExpanded={isRightExpanded}
            onToggleExpand={() => setIsRightExpanded((prev) => !prev)}
          />
        </div>
      </main>
    </div>
  );
}
