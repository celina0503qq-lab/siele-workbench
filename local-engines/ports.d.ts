/** Application boundaries. Implementations live in their corresponding application layers. */
export type Transcript = {
  text: string;
  confidence?: number;
  duration?: { ms: number; source: 'decoded-audio' };
  timingSource?: 'asr-word';
  wordTimes?: { text: string; startMs: number; endMs: number }[];
};
export interface AsrPort {
  transcribe(audio: Blob, signal?: AbortSignal): Promise<Transcript>;
}
export type DeferredPractice = {
  kind: 'specialistAssessment' | 'writingPractice' | 'oralTopic';
  taskId: string;
  text: string;
};
export type ApiTask =
  | { kind: 'openEssay'; taskId: string; text: string }
  | { kind: 'freeDialogue'; text: string; conversationId?: string }
  | { kind: 'translationPolish'; text: string; targetLanguage: string };
export interface PracticeApiPort {
  run<T extends ApiTask['kind']>(
    task: Extract<ApiTask, { kind: T }>, signal?: AbortSignal,
  ): Promise<{ text: string }>;
}

/** Optional wording adapter. The local score and evidence never pass through its response. */
export interface SpeechFeedbackPolishPort {
  polish(feedback: unknown, signal?: AbortSignal): Promise<string>;
}
