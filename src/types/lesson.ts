export type RightMediaType = 'youtube' | 'webpage' | 'preview-diagram' | 'summary-sheet';

export interface SummarySheetSubItem {
  label: string;
  text: string;
  formula?: string;
}

export interface SummarySheetPoint {
  number: string;
  title: string;
  subItems?: SummarySheetSubItem[];
}

export interface RightMediaConfig {
  type: RightMediaType;
  title: string;
  subtitle: string;
  url?: string;
  /** Optional aspect ratio hint for embedded webpages designed for full-screen desktop */
  preferredWidth?: number;
  preferredHeight?: number;
  summaryPoints?: SummarySheetPoint[];
}

export interface MultiSelectStatement {
  id: string;
  text: string;
  /** Whether this statement is scientifically true */
  isTrueStatement: boolean;
  /** Explanation shown after submission when the user answered accurately */
  correctFeedback?: string;
  /** Explanation shown when the user misclassified this statement */
  incorrectFeedback?: string;
  /** Which upcoming stage will clarify this concept */
  clarifiedInStage?: string;
}

export interface SingleChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface SingleChoiceGroupItem {
  id: string;
  prompt: string;
  options: SingleChoiceOption[];
}

export type StepQuestion =
  | {
      kind: 'multi-select';
      prompt: string;
      helperText?: string;
      submitLabel?: string;
      evaluationMode?: 'per-item' | 'overall';
      showDetailedFeedback?: boolean;
      correctOverallFeedback?: string;
      incorrectOverallFeedback?: string;
      statements: MultiSelectStatement[];
    }
  | {
      kind: 'single-choice';
      prompt: string;
      helperText?: string;
      allowAnyAnswerToProceed?: boolean;
      options: SingleChoiceOption[];
    }
  | {
      kind: 'single-choice-group';
      helperText?: string;
      layout?: 'horizontal' | 'vertical';
      questions: SingleChoiceGroupItem[];
    }
  | {
      kind: 'summary';
      keyTakeaways: string[];
      nextPreview?: string;
    }
  | {
      kind: 'stage-review';
      prompt?: string;
      stageIds: string[];
    };

export interface LessonStep {
  id: string;
  stepTitle: string;
  description: string;
  observationPrompt?: string;
  summaryBlock?: {
    title: string;
    items: string[];
  };
  question: StepQuestion;
}

export interface LessonStage {
  id: string;
  stageNumber: number;
  navLabel: string;
  title: string;
  rightMedia: RightMediaConfig;
  steps: LessonStep[];
  isDraft?: boolean;
}
