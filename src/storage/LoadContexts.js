/**
 * LoadContexts.js
 * Loads the stored data into the contexts
 */
import { useEffect } from "react";
import { storage } from "./MMKV";
import { useQuizSettings } from "../context/QuizSettingsContext";

/**
 * Custom hook for loading stored data into Contexts
 */
export const useLoadContexts = () => {
    // Get setters
    const { setNumberOfRounds, setQuestionsPerRound,
            setUseBonusQuestion, setQuizzersPerTeam,
            setBonusQuestionFrequency, setPointValue,
            setBonusPointValue, setRankPercentages,
            setUseGhosts, setMaxGhosts,
            setGhostPercentage } = useQuizSettings();

    /**
     * Loads data into QuizSettingsContext
     * Uses a default value in the event of a missing stored setting
     */
    const loadQuizSettings = () => {
        storage.contains('numberOfRounds') ? setNumberOfRounds(storage.getNumber('numberOfRounds')) : setNumberOfRounds(2);
        storage.contains('questionsPerRound') ? setQuestionsPerRound(storage.getNumber('questionsPerRound')) : setQuestionsPerRound(20);
        storage.contains('useBonusQuestion') ? setUseBonusQuestion(storage.getBoolean('useBonusQuestion')) : setUseBonusQuestion(true);
        storage.contains('quizzersPerTeam') ? setQuizzersPerTeam(storage.getNumber('quizzersPerTeam')) : setQuizzersPerTeam(5);
        storage.contains('bonusQuestionFrequency') ? setBonusQuestionFrequency(storage.getNumber('bonusQuestionFrequency')) : setBonusQuestionFrequency(5);
        storage.contains('pointValue') ? setPointValue(storage.getNumber('pointValue')) : setPointValue(1);
        storage.contains('bonusPointValue') ? setBonusPointValue(storage.getNumber('bonusPointValue')) : setBonusPointValue(1);
        storage.contains('useGhosts') ? setUseGhosts(storage.getBoolean('useGhosts')) : setUseGhosts(false);
        storage.contains('maxGhosts') ? setMaxGhosts(storage.getNumber('maxGhosts')) : setMaxGhosts(1);
        storage.contains('ghostPercentage') ? setGhostPercentage(storage.getNumber('ghostPercentage')) : setGhostPercentage(80);
        storage.contains('rankPercentages') ? setRankPercentages(JSON.parse(storage.getString('rankPercentages'))) :
            setRankPercentages([
                    {
                        id: 0,
                        name: 'Gold All Star',
                        minScore: 100,
                    },
                    {
                        id: 1,
                        name: 'Gold',
                        minScore: 90,
                    },
                    {
                        id: 2,
                        name: 'Silver',
                        minScore: 80,
                    },
                    {
                        id: 3,
                        name: 'Bronze',
                        minScore: 70,
                    }
                ]);
    }

    useEffect(() => {
        if (storage.contains('numberOfRounds')) {
            loadQuizSettings();
        }
    }, []);
}