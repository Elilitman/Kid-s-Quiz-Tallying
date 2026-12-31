/**
 * Mappings.ts
 * Defines mappings between enums
 */

import { Selection, Answers } from "./Enums";

/**
 * Maps an Answer enum to a Selection enum
 */
export const AnswerToSelection = Object.freeze({
    [Answers.CORRECT]: Selection.CORRECT,
    [Answers.INCORRECT]: Selection.INCORRECT,
    [Answers.UNANSWERED]: Selection.DEFAULT,
    [Answers.BONUS_RULE_INCORRECT]: Selection.CORRECT
})