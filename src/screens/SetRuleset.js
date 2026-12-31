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
import { ReactNativeLegal } from 'react-native-legal';
import { useFocusEffect } from '@react-navigation/native';
import { storage } from "../storage/MMKV";

const SetRuleset = (props) => {
    // Update the current screen in MMKV storage
    useFocusEffect(
        useCallback(() => {
            storage.set('currentScreen', 'SetRuleset');
        }, [])
    );

    const [ruleset, setRuleset] = useState(null);
    const [rulesetLevel, setRulesetLevel] = useState(null);
    const [isRulesetSelected, setIsRulesetSelected] = useState(false);
    const rulesetData = useRef(null);
    const { setNumberOfRounds, setQuestionsPerRound,
            setUseBonusQuestion, setQuizzersPerTeam,
            quizzersInRow, setQuizzersInRow,
            setBonusQuestionFrequency, setPointValue,
            setBonusPointValue, setRankPercentages,
            resetQuizSettings, setUseGhosts,
            setMaxGhosts, setGhostPercentage } = useQuizSettings();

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
     * Attempts to load the chosen level specific ruleset and go to SeqQuizzerNames
     */
    const nextButtonPress = () => {
        if (ruleset && rulesetLevel) {
            try {
                rulesetData.current = getRulesetJSON(ruleset + rulesetLevel);
                loadRuleset();

                props.navigation.navigate('SetQuizzerNames');
            } catch (e) {
                console.log(e);
            }
        }
    }

    // Goes back to the initial ruleset selection screen and clears previous selections
    const goBackButtonPress = () => {
        if (isRulesetSelected) {
            setRuleset(null);
            setRulesetLevel(null);
            setIsRulesetSelected(false);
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

    const legalButtonPress = () => {
        props.navigation.navigate('Legal')
    }

    // Defines the options for the SwitchSelector
    const levelOptions = [
        { label: "Blue Level", value: 'Blue' },
        { label: "Red Level", value: 'Red' }
    ];

    /**
     * Shows an initial screen that allows the user to seelct a district, default, or custom rules
     * Shows a secondary screen allowing the user to indicate how many quizzers they have and their level
     */
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.PrimaryBackground,}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                {
                    isRulesetSelected ? (
                        <View style={{flex: 1, flexDirection: 'column'}}>
                            <View style={styles.levelSelectContainer}>
                                <Text style={[styles.text, {fontSize: 30, marginBottom: 15}]}>Ruleset: {ruleset} Rules</Text>

                                <View style={styles.numberSelector}>
                                    <NumberSelector message={'Quizzers in Your Row'}
                                                    number={quizzersInRow}
                                                    setNumber={setQuizzersInRow}/>
                                </View>

                                <Text style={[styles.text, {fontSize: 25}]}>Select Level</Text>
                                <SwitchSelector
                                    options={levelOptions}
                                    onPress={value => setRulesetLevel(value)}
                                    borderColor={'#000000'}
                                    borderWidth={1}
                                    borderRadius={10}
                                    hasPadding={true}
                                    selectedColor={'#FFFFFF'}
                                    buttonColor={'#1E3A8A'}
                                    height={75}
                                    textStyle={{fontSize: 24}}
                                    selectedTextStyle={{fontSize: 24}}
                                    style={{width: '75%'}}
                                    accessibilityLabel='Select the desired level for the quiz'
                                    accessibilityRole='button'
                                    accessibilityValue={rulesetLevel}

                                />
                            </View>

                            <View style={styles.nextAndBackButtonsContainer}>
                                <GoBackButtom onPress={goBackButtonPress}/>
                                <NextButton onPress={nextButtonPress}/>
                            </View>
                        </View>
                    ) : (
                    <View>
                        <View style={styles.mainContainer}>
                            <View style={styles.dropdownContainer}>
                                <Text style={styles.text}>Select Your District:</Text>
                                <Dropdown
                                    style={styles.districtDropdown}
                                    value={ruleset}
                                    data={rulesets}
                                    labelField="label"
                                    valueField="value"
                                    placeholder="Select your district"
                                    onChange={e => {
                                        setRuleset(e.value);
                                        setIsRulesetSelected(true);
                                    }}
                                    accessibilityLabel='Select a district-specific ruleset'
                                    accessibilityValue={ruleset ?? 'No district-specific ruleset specified'}
                                />
                            </View>

                            <Text style={[styles.text, {margin: 25}]}>OR SELECT</Text>

                            <Pressable
                                style={styles.defaultRulesButtonBase}
                                onPress={defaultRulesButtonPress}
                                accessible={true}
                                accessibilityLabel='Use default rules'
                                accessibilityRole='button'
                            >
                                <Text style={styles.buttonText}>Default Rules</Text>
                            </Pressable>

                            <Pressable
                                style={styles.customRulesButtonBase}
                                onPress={customRulesButtonPress}
                                accessible={true}
                                accessibilityLabel='Use custom rules'
                                accessibilityRole='button'
                            >
                                <Text style={styles.buttonText}>Custom Rules</Text>
                            </Pressable>

                            <View style={{flex: 1, width: '100%'}}>
                                <GoBackButtom onPress={goBackButtonPress}/>                           
                            </View>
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
        justifyContent: 'center',
        alignItems: 'center',
    },

    levelSelectContainer: {
        flex: 3,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },

    dropdownContainer: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        rowGap: 10,
        marginTop: 20,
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
        color: Colors.ButtonText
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
    },

    legalButton: {
        paddingHorizontal: 7,
        paddingVertical: 7,
        width: 125,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '1%'
    }
});

export default SetRuleset;