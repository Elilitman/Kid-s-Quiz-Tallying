/** RankInput.js
 * Defines the RankInput component
 */

import React, { useState } from 'react';
import { StyleSheet, Pressable, Text, View, TextInput } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';
import { useQuizSettings } from '../context/QuizSettingsContext';
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";

/**
 * Rank Input
 * @param {*} settingData 
 * @returns three text inputs for controlling a rank's settings
 */
const RankInput = (settingData) => {
    const { rankPercentages, setRankPercentages, remapRankPercentagesIDs } = useQuizSettings();
    const [currentRankName, setCurrentRankName] = useState(settingData.name ?? "");
    const [currentMinScore, setCurrentMinScore] = useState(settingData.minScore.toString());
    const currentMaxScore = settingData.id == 0 ? '100' : 
        (rankPercentages[settingData.id - 1].minScore - 1).toString() ?? '';

    /**
     * Checks an inputted minScore for boundary violations
     * @param {*} minScore 
     * @returns a minScore that is a valid number
     */
    const checkBound = (minScore) => {
        if (Number.isNaN(minScore)) {
            minScore = 0;
        }

        if (minScore > 100) {
            minScore = 100;
        }

        if (minScore < 0) {
            minScore = 0;
        }

        if (settingData.id != rankPercentages.length - 1) {
            if (minScore <= rankPercentages[settingData.id + 1].minScore) {
                minScore = rankPercentages[settingData.id + 1].minScore + 1;
            }            
        }

        if (settingData.id != 0) {
            if (minScore >= rankPercentages[settingData.id - 1].minScore) {
                minScore = rankPercentages[settingData.id - 1].minScore - 1;
            }
        }

        return minScore;
    }

    /**
     * Updates a rank's name
     * @param {*} text
     */
    const onBlurName = (text) => {
        let rankName = text.trim();

        if (rankName == "") {
            rankName = "Rank Name";
        }

        setCurrentRankName(rankName);

        setRankPercentages(prevRanks => 
            prevRanks.map((rank, rankID) => {
                if (rankID == settingData.id) {
                    return { ...rank, name: rankName };
                }
                return rank;
            })
        );
    }

    /**
     * Updates a rank's minScore
     * @param {*} text 
     */
    const onBlurMinScore = (text) => {
        let rankMinScore = checkBound(Number(text));

        setCurrentMinScore(rankMinScore.toString());

        setRankPercentages(prevRanks => 
            prevRanks.map((rank, rankID) => {
                if (rankID == settingData.id) {
                    return { ...rank, minScore: rankMinScore };
                }
                return rank;
            })
        );
    }

    /**
     * Deletes a rank
     */
    const rankDeleteButtonPress = () => {
        setRankPercentages(prevItems => prevItems.filter(rank => rank.id != settingData.id));
        remapRankPercentagesIDs();
    }

    return (
        <View style={ComponentStyles.rankInputContainer}>
            <View style={ComponentStyles.rankInputSubContainer}>
                <Text style={ComponentStyles.numberSelectorText}>Rank Name</Text>
                <TextInput style={ComponentStyles.rankInputNameText}
                           value={currentRankName}
                           onChangeText={setCurrentRankName}
                           onBlur={() => onBlurName(currentRankName)}
                           accessibilityLabel={`Edit the name for ${currentRankName}`}/>
            </View>

            <View style={ComponentStyles.rankInputSubContainer}>
                <Text style={ComponentStyles.numberSelectorText}>Score Range</Text>

                <View style={{display: 'flex', flexDirection: 'row'}}>
                    <TextInput style={ComponentStyles.rankInputNumberText}
                            value={currentMinScore}
                            onChangeText={setCurrentMinScore}
                            onBlur={() => onBlurMinScore(currentMinScore)}
                            accessibilityLabel={`Edit the minimum score for ${currentRankName}`}
                            accessibilityValue={{number: currentMinScore}}/>
                    <Text style={ComponentStyles.numberSelectorText}> –&nbsp;&nbsp;{currentMaxScore}</Text>
                </View>
            </View>

            <View style={[ComponentStyles.rankInputSubContainer, {alignItems: 'flex-start', justifyContent: 'center'}]}>
                {settingData.id != 0 && (<Pressable style={ComponentStyles.rankInputDeleteRankButton}
                            onPress={rankDeleteButtonPress}
                            accessible={true}
                            accessibilityLabel={`Delete rank ${currentRankName}`}
                            accessibilityRole='button'
                        >
                    <FontAwesomeFreeSolid style={{textAlign: 'center'}} name='trash-can' size={40} color={'white'}/>
                </Pressable>)}
            </View>

        </View>
    )
};

export default RankInput;