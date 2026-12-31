/** SetRuleset.js
 * Gets user input to determine the ruleset used
 */
import { useCallback, useRef, useState } from 'react';
import {Text, View, StyleSheet, Pressable, ScrollView, Appearance } from 'react-native';
import NextButton from '../components/NextButton';
import GoBackButtom from '../components/GoBackButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dropdown } from 'react-native-element-dropdown';
import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';
import { useQuizSettings } from '../context/QuizSettingsContext';
import NumberSelector from '../components/NumberSelector';
import SwitchSelector from "react-native-switch-selector";
import getRulesetJSON from '../util/RulesetBundler';
import { useFocusEffect } from '@react-navigation/native';
import { storage } from "../storage/MMKV";
import LevelNameInput from '../components/LevelNameInput';

const SetRuleset = (props) => {
    // Update the current screen in MMKV storage
    useFocusEffect(
        useCallback(() => {
            storage.set('currentScreen', 'SetRuleset');
        }, [])
    );

    const [ruleset, setRuleset] = useState(null);
    const [rulesetLevel, setRulesetLevel] = useState(null);
    const [isNumLevelsObtained, setIsNumLevelsObtained] = useState(false);
    const [currentlevel, setCurrentLevel] = useState(1);
    const rulesetData = useRef(null);
    const { setNumberOfRounds, setQuestionsPerRound,
            setUseBonusQuestion, setQuizzersPerTeam,
            setBonusQuestionFrequency, setPointValue,
            setBonusPointValue, setRankPercentages,
            resetQuizSettings, setUseGhosts,
            setMaxGhosts, setGhostPercentage,
            numberOfLevels, setNumberOfLevels} = useQuizSettings();

    // Defines nondefault ruleset options
    const rulesets = [{label: 'South Central Ohio (SCO)', value: 'SCO'}];

    // Lodas a ruleset
    const loadRuleset = () => {
        setNumberOfRounds(rulesetData.current.numberOfRounds);
        setQuestionsPerRound(rulesetData.current.questionsPerRound);
        setUseBonusQuestion(rulesetData.current.useBonusQuestion);
        setQuizzersPerTeam(rulesetData.current.quizzersPerTeam);
        setBonusQuestionFrequency(rulesetData.current.bonusQuestionFrequency);
        setPointValue(rulesetData.current.pointValue);
        setBonusPointValue(rulesetData.current.bonusPointValue);
        setRankPercentages(rulesetData.current.rankPercentages);
        setUseGhosts(rulesetData.current.useGhosts);
        setMaxGhosts(rulesetData.current.maxGhosts);
        setGhostPercentage(rulesetData.current.ghostPercentage)
    }

    /**
     * Attempts to load the chosen level specific ruleset and go to SetQuizzerNames
     */
    const nextButtonPress = () => {
        setIsNumLevelsObtained(true);
    }

    // Goes back to the initial ruleset selection screen and clears previous selections
    const goBackButtonPress = () => {
        if (isNumLevelsObtained) {
            setRuleset(null);
            setRulesetLevel(null);
            setIsNumLevelsObtained(false);
            resetQuizSettings();
        } else {
            props.navigation.replace('Home');
        }
    }

    const defaultRulesButtonPress = () => {
        setIsRulesetSelected(true);
        setRuleset('Default');
    }

    // Go to the Settings screen for customization of rules
    const customRulesButtonPress = () => {
        props.navigation.navigate('Settings');
    }

    /**
     * Shows an initial screen that allows the user to seelct a district, default, or custom rules
     * Shows a secondary screen allowing the user to indicate how many quizzers they have and their level
     */
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.PrimaryBackground,}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                {
                    !isNumLevelsObtained ? (
                        <View style={{flex: 1, flexDirection: 'column'}}>
                            <View style={styles.levelSelectContainer}>
                                <Text style={[styles.text, {fontSize: 30, marginBottom: 15}]}>How Many Levels (e.g., Red, Blue)</Text>

                                <View style={styles.numberSelector}>
                                    <NumberSelector message={'Number of Levels'}
                                                    number={numberOfLevels}
                                                    setNumber={setNumberOfLevels}/>
                                </View>
                            </View>

                            <View style={styles.nextAndBackButtonsContainer}>
                                <GoBackButtom onPress={goBackButtonPress}/>
                                <NextButton onPress={nextButtonPress}/>
                            </View>
                        </View>
                    ) : (
                    <View style={{flex: 1}}>
                        <View style={styles.mainContainer}>
                            <Text style={[styles.text, {fontSize: 30}]}>Level {currentlevel}</Text>

                            <LevelNameInput />

                            <View style={{width: '100%', alignItems: 'center'}}>
                                <Text style={styles.text}>Select a Ruleset for the Level</Text>

                                <View style={{columnGap: 10, marginTop: 20, flexDirection: 'row'}}>
                                    <Dropdown
                                        style={styles.districtDropdown}
                                        value={ruleset}
                                        data={rulesets}
                                        labelField="label"
                                        valueField="value"
                                        placeholder="Select a Ruleset"
                                        onChange={e => {
                                            setRuleset(e.value);
                                            setIsRulesetSelected(true);
                                        }}
                                        accessibilityLabel='Select a ruleset'
                                        accessibilityValue={ruleset ?? 'No ruleset specified'}
                                    />

                                    <Text style={[styles.text, {alignSelf: 'center'}]}>OR</Text>

                                    <Pressable
                                        style={styles.customRulesButtonBase}
                                        onPress={customRulesButtonPress}
                                        accessible={true}
                                        accessibilityLabel='Use custom rules'
                                        accessibilityRole='button'
                                    >
                                        <Text style={styles.buttonText}>Custom Rules</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>

                        <View style={styles.nextAndBackButtonsContainer}>
                            <GoBackButtom onPress={goBackButtonPress} />
                            <NextButton onPress={goBackButtonPress} />              
                        </View>
                    </View>
                    )
                }
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 3,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },

    levelSelectContainer: {
        flex: 3,
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },

    textContainer: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        rowGap: 10,
        marginTop: 20,
        flexDirection: 'row',
    },

    districtDropdown: {
        height: 50,
        width: 250,
        backgroundColor: '#EEEEEE',
        borderRadius: 15,
        borderColor: '#000000',
        borderWidth: 1,
        paddingHorizontal: 10,
    },

    customRulesButtonBase: {
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center'
    },

    defaultRulesButtonBase: {
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    
    buttonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: Colors.ButtonText,
    },

    text: {
        fontSize: 20,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
        color: Colors.PrimaryText
    },

    nextButtonContainer: {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        paddingRight: 50,
    },

    nextAndBackButtonsContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingRight: 50,
    },
    
    numberSelector: {
        width: 250,
        alignItems: 'center',
        marginBottom: 20,
    }
});

export default SetRuleset;