import { Ref } from 'react';
import { InferUIMessageChunk, InferUITools, TextUIPart, ReasoningUIPart, ToolUIPart, UIDataTypes, UIMessage, ModelMessage } from 'ai';
import type { tools } from './tools';
import type { cvFormats } from './constants';

/**
 * Describes all tools that
 * can be used by the LLM
 */
export type Tools = InferUITools<typeof tools>;

/**
 * Describes the message chunk
 * used for the LLM streams
 */
export type MessageChunk = InferUIMessageChunk<Message>;

/**
 * Describes the message part
 * that lives with the message
 */
export type MessagePart = TextUIPart | ReasoningUIPart | ToolUIPart<Tools>;

/**
 * Describes the message used to communicate
 * between the user and LLM
 */
export type Message = Omit<UIMessage<unknown, UIDataTypes, Tools>, 'parts'> & {
  readonly parts: MessagePart[];
};

/**
 * Describes the different
 * app statuses
 */
export type Status =
  {
    readonly id: 'idle' | 'loading' | 'streaming';
  }
  | ErrorStatus;

/**
 * Describes the app
 * error status
 */
export interface ErrorStatus {
  readonly id: 'error';
  readonly error: Error;
}

/**
 * Describes a format the
 * CV can be downloaded in
 */
export type CVFormat = (typeof cvFormats)[number]['extension'];

/**
 * The props that all component
 * props should `extends`
 *
 * - Generic type `T` for the `ref`
 */
export interface BaseProps<T extends HTMLElement = HTMLElement> {
  readonly ref?: Ref<T>;
  readonly className?: string;
}

/**
 * Describes the options which are passed
 * to the `streamMessage` helper
 */
export interface StreamMessageOptions {
  readonly messages: ModelMessage[];
  readonly mancMode?: boolean;
}
