/**
 * StoreContexts.js
 * Automatically stores context data when changed
 */

import { storage } from "./MMKV";
import { useEffect, useRef } from "react";
import { useQuizSettings } from "../context/QuizSettingsContext";

/**
 * This custom hook enabled autosaving for useContexts
 */
export const useAutosaveContexts = () => {
    // Grab the context variables
    const { numberOfRounds, questionsPerRound,
            useBonusQuestion, quizzersPerTeam,
            bonusQuestionFrequency, pointValue,
            bonusPointValue, rankPercentages,
            useGhosts, maxGhosts,
            ghostPercentage } = useQuizSettings();

    // Store QuizSettingsContext
    const storeQuizSettings = () => {
        storage.set('numberOfRounds', numberOfRounds);
        storage.set('questionsPerRound', questionsPerRound);
        storage.set('useBonusQuestion', useBonusQuestion);
        storage.set('bonusQuestionFrequency', bonusQuestionFrequency);
        storage.set('pointValue', pointValue);
        storage.set('bonusPointValue', bonusPointValue);
        storage.set('quizzersPerTeam', quizzersPerTeam);
        storage.set('rankPercentages', JSON.stringify(rankPercentages));
        storage.set('useGhosts', useGhosts);
        storage.set('maxGhosts', maxGhosts);
        storage.set('ghostPercentage', ghostPercentage);
    }

    // Store previous quiz settings to check for actual setting updates
    const previousQuizSettings = useRef({numberOfRounds,
                                        questionsPerRound,
                                        useBonusQuestion,
                                        bonusQuestionFrequency,
                                        quizzersPerTeam,
                                        pointValue,
                                        bonusPointValue,
                                        rankPercentages: JSON.stringify(rankPercentages),
                                        useGhosts,
                                        maxGhosts,
                                        ghostPercentage
                                    });

    // Autosave section
    useEffect(() => {
        // Check if settings actually changed
        const quizSettingsChanged = 
            previousQuizSettings.current.numberOfRounds !== numberOfRounds ||
            previousQuizSettings.current.questionsPerRound !== questionsPerRound ||
            previousQuizSettings.current.useBonusQuestion !== useBonusQuestion ||
            previousQuizSettings.current.bonusQuestionFrequency !== bonusQuestionFrequency ||
            previousQuizSettings.current.quizzersPerTeam !== quizzersPerTeam ||
            previousQuizSettings.current.pointValue !== pointValue ||
            previousQuizSettings.current.bonusPointValue !== bonusPointValue ||
            previousQuizSettings.current.rankPercentages !== JSON.stringify(rankPercentages) ||
            previousQuizSettings.current.useGhosts !== useGhosts ||
            previousQuizSettings.current.maxGhosts !== maxGhosts ||
            previousQuizSettings.current.ghostPercentage !== ghostPercentage;

        // Store new settings and update previousQuizSettings
        if (quizSettingsChanged) {
            storeQuizSettings();

            previousQuizSettings.current = {
                                        numberOfRounds,
                                        questionsPerRound,
                                        useBonusQuestion,
                                        bonusQuestionFrequency,
                                        quizzersPerTeam,
                                        pointValue,
                                        bonusPointValue,
                                        rankPercentages: JSON.stringify(rankPercentages),
                                        useGhosts,
                                        maxGhosts,
                                        ghostPercentage
                                    };
        }
        
    }, [
        numberOfRounds,
        questionsPerRound,
        useBonusQuestion,
        bonusQuestionFrequency,
        quizzersPerTeam,
        pointValue,
        bonusPointValue,
        rankPercentages,
        useGhosts,
        maxGhosts,
        ghostPercentage
    ]);
}