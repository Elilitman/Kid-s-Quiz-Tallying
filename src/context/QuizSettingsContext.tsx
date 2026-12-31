/**
 * QuizSettingsContext.js
 * Provides the useContext for each match setting
 */

import React, { useState, useContext, createContext, Dispatch, SetStateAction } from 'react';

interface RankPercentage {
    id: number,
    name: string,
    minScore: number
}

interface ReturnedSettings {
    numberOfRounds: number;
    setNumberOfRounds: Dispatch<SetStateAction<number>>;
    questionsPerRound: number;
    setQuestionsPerRound: Dispatch<SetStateAction<number>>;
    useBonusQuestion: boolean;
    setUseBonusQuestion: Dispatch<SetStateAction<boolean>>;
    quizzersPerTeam: number;
    setQuizzersPerTeam: Dispatch<SetStateAction<number>>;
    bonusQuestionFrequency: number;
    setBonusQuestionFrequency: Dispatch<SetStateAction<number>>;
    pointValue: number;
    setPointValue: Dispatch<SetStateAction<number>>;
    bonusPointValue: number;
    setBonusPointValue: Dispatch<SetStateAction<number>>;
    rankPercentages: RankPercentage[];
    setRankPercentages: Dispatch<SetStateAction<RankPercentage[]>>;
    useGhosts: boolean;
    setUseGhosts: Dispatch<SetStateAction<boolean>>;
    maxGhosts: number;
    setMaxGhosts: Dispatch<SetStateAction<number>>;
    ghostPercentage: number;
    setGhostPercentage: Dispatch<SetStateAction<number>>;
    teamName: string;
    setTeamName: Dispatch<SetStateAction<string>>;
    numberOfLevels: number;
    setNumberOfLevels: Dispatch<SetStateAction<number>>;
    remapRankPercentagesIDs: () => void;
    resetQuizSettings: () => void;
}

type QuizzerSettingsProviderValue = ReturnedSettings | null

interface QuizzerProviderProps {
    children: React.ReactNode;
}

const INITIAL_RANK_PERCENTAGES: RankPercentage[] = [
    { id: 0, name: 'Gold All Star', minScore: 100 },
    { id: 1, name: 'Gold', minScore: 90 },
    { id: 2, name: 'Silver', minScore: 80 },
    { id: 3, name: 'Bronze', minScore: 70 },
];

const QuizSettingsContext = createContext<QuizzerSettingsProviderValue>(null);

export const QuizSettingsProvider = ({ children }: QuizzerProviderProps) => {
    /**
     * These initial settings are derived from official rules
     */
    const [numberOfRounds, setNumberOfRounds] = useState<number>(2);
    const [questionsPerRound, setQuestionsPerRound] = useState<number>(20);
    const [useBonusQuestion, setUseBonusQuestion] = useState<boolean>(true);
    const [bonusQuestionFrequency, setBonusQuestionFrequency] = useState<number>(5);
    const [pointValue, setPointValue] = useState<number>(1);
    const [bonusPointValue, setBonusPointValue] = useState<number>(1);
    
    const [rankPercentages, setRankPercentages] = useState<RankPercentage[]>(INITIAL_RANK_PERCENTAGES);

    const [quizzersPerTeam, setQuizzersPerTeam] = useState<number>(5);

    /**
     * This section of settings are district-specific settings
     */

    // SCO
    const [useGhosts, setUseGhosts] = useState<boolean>(false);
    const [maxGhosts, setMaxGhosts] = useState<number>(1);
    const [ghostPercentage, setGhostPercentage] = useState<number>(80);

    /**
     * Section for quiz data
     */
    const [teamName, setTeamName] = useState<string>('');
    const [numberOfLevels, setNumberOfLevels] = useState<number>(1);

    /**
     * Start of functions for settings
     */
    const remapRankPercentagesIDs = (): void => {
        setRankPercentages(prevItems => prevItems.map((rank, index) => ({
            ...rank,
            id: index
        })));
    }

    const resetQuizSettings = (): void => {
        setNumberOfRounds(2); 
        setQuestionsPerRound(20);
        setUseBonusQuestion(true);
        setBonusQuestionFrequency(5);
        setQuizzersPerTeam(5);
        setPointValue(1);
        setBonusPointValue(1);
        setUseGhosts(false);
        setMaxGhosts(1);
        setGhostPercentage(80);
        setRankPercentages(INITIAL_RANK_PERCENTAGES);
        setTeamName('');
    }

    const returnedSettings = {
        numberOfRounds, setNumberOfRounds,
        questionsPerRound, setQuestionsPerRound,
        useBonusQuestion, setUseBonusQuestion,
        quizzersPerTeam, setQuizzersPerTeam,
        bonusQuestionFrequency, setBonusQuestionFrequency,
        pointValue, setPointValue,
        bonusPointValue, setBonusPointValue,
        rankPercentages, setRankPercentages,
        useGhosts, setUseGhosts,
        maxGhosts, setMaxGhosts,
        ghostPercentage, setGhostPercentage,
        teamName, setTeamName,
        numberOfLevels, setNumberOfLevels,
        remapRankPercentagesIDs,
        resetQuizSettings,
    }

    return (
        <QuizSettingsContext.Provider value={returnedSettings}>
            {children}
        </QuizSettingsContext.Provider>
    )
}

export const useQuizSettings = () => {
    const quizSetting = useContext(QuizSettingsContext);

    if(!quizSetting) {
        throw new Error('Match setting does not exist with the provider');
    }

    return quizSetting;
}