/**
 * Enums.ts
 * Defines enums used in the program
 */

/**
 * Used for tracking the state of YesNoButtons for quizzers
 */
export const Selection = Object.freeze({
    DEFAULT: 'default',
    CORRECT: 'correct',
    INCORRECT: 'incorrect',
});

/**
 * Used for scoring
 */
export const Answers = Object.freeze({
    UNANSWERED: 'unanswered',
    BONUS_RULE_INCORRECT: 'bonus_rule_incorrect',
    INCORRECT: 'incorrect',
    CORRECT: 'correct'
});