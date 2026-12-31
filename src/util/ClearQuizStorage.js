/**
 * ClearQuizStorage.js
 */

import { storage } from "../storage/MMKV";

const clearQuizStorage = () => {
    const keysToClear = ["quizzerSeats",
                        "ghostPercentage",
                        "maxGhosts",
                        "bonusPointValue",
                        "useGhosts",
                        "rankPercentages",
                        "quizzersInRow",
                        "quizzersPerTeam",
                        "pointValue",
                        "bonusQuestionFrequency",
                        "useBonusQuestion",
                        "questionsPerRound",
                        "numberOfRounds",
                        "currentScreen",
                        "quizzers",
                        "bonusQuestionAnswers",
                        "selections",
                        "isEndOfRound"];

    keysToClear.forEach(key => storage.remove(key));
}

export default clearQuizStorage;