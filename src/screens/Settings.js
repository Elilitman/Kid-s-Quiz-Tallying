/** Setup.js
 * Gets user input to determine the setup of the quiz
 * Sends to SetQuizzerNames.js
 */

import React, { useCallback } from 'react';
import {Text, View, StyleSheet, FlatList, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NumberSelector from '../components/NumberSelector';
import NextButton from '../components/NextButton';
import GoBackButton from '../components/GoBackButton';
import YesNoButton from '../components/YesNoButton';
import { useQuizSettings } from '../context/QuizSettingsContext';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import CollapsibleView from '@eliav2/react-native-collapsible-view';
import RankInput from '../components/RankInput';
import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';
import { useFocusEffect } from '@react-navigation/native';
import { storage } from "../storage/MMKV";

const Tab = createMaterialTopTabNavigator();

/**
 * This returns the correct component for each setting in the flatlist
 * @param {object} settingData
 * @returns a component used for setting settings
 */
const getSettings = (settingData, customOnPress) => {
    if (settingData.type == 'numberSelector') {
        return <View style={styles.numberSelector}>
                    <NumberSelector message={settingData.message}
                                    number={settingData.setting}
                                    setNumber={settingData.setSetting} />
                </View>
    } else if (settingData.type == 'switch') {
        return <View style={[styles.numberSelector]}>
                    <Text style={styles.text}>{settingData.message}</Text>
                    <YesNoButton selection={settingData.setting} onPress={() => settingData.onPress()}/>
                </View>
    } else if (settingData.type == 'rank') {
        return <View style={{width: '100%'}}>
                    <RankInput id={settingData.id}/>
                </View>
    }
}

/**
 * Main setup function and is what is returned
 * @param {*} props
 * @returns a view with the different settings
 */
const BasicSettings = (props) => {
    // Get settings
    const { numberOfRounds, setNumberOfRounds,
            questionsPerRound, setQuestionsPerRound,
            useBonusQuestion, setUseBonusQuestion,
            quizzersPerTeam, setQuizzersPerTeam } = useQuizSettings();

    const toggleBonusQuestions = () => {
        if (useBonusQuestion == false) {
            setUseBonusQuestion(true);
        } else {
            setUseBonusQuestion(false);
        }
    }

    // Used for FlatList
    const basicSettingsData = [
        {id: '1', type: "numberSelector", message: 'Number of Rounds', setting: numberOfRounds, setSetting: setNumberOfRounds},
        {id: '1', type: "numberSelector", message: 'Quizzers per Team', setting: quizzersPerTeam, setSetting: setQuizzersPerTeam},
        {id: '3', type: "numberSelector", message: 'Questions per Round', setting: questionsPerRound, setSetting: setQuestionsPerRound},
        {id: '4', type: "switch", message: 'Bonus Questions', setting: useBonusQuestion, setSetting: setUseBonusQuestion, onPress: toggleBonusQuestions}
    ];

    // Returns three NumberSelectors for options
    // Uses FlatList for ease of display
    // Add way to enter quizzer names and go to QuestionLogic.js
    return (
        <View style={styles.container}>
            <FlatList
                data={basicSettingsData}
                numColumns={2}
                keyExtractor={item => item.id}
                columnWrapperStyle={styles.row}
                style={{width: '100%'}}
                scrollEnabled={false}
                renderItem={({item}) => (
                    getSettings(item)
                )}
            />
        </View>
    );
}

const AdvancedSettings = () => {
    // Get settings
    const { pointValue, setPointValue } = useQuizSettings();
    const { bonusPointValue, setBonusPointValue } = useQuizSettings();
    const { bonusQuestionFrequency, setBonusQuestionFrequency } = useQuizSettings();

    // Used for FlatLists
    const advancedPointSettingsData = [
        {id: '1', type: "numberSelector", message: 'Regular Point Value', setting: pointValue, setSetting: setPointValue},
        {id: '2', type: "numberSelector", message: 'Bonus Point Value', setting: bonusPointValue, setSetting: setBonusPointValue},
        {id: '3', type: "numberSelector", message: 'Bonus Question Frequency', setting: bonusQuestionFrequency, setSetting: setBonusQuestionFrequency},
    ];

    return (
        <View style={styles.container}>
            <FlatList
                data={advancedPointSettingsData}
                numColumns={2}
                keyExtractor={item => item.id}
                columnWrapperStyle={styles.row}
                style={{width: '100%', marginTop: '1%'}}
                scrollEnabled={false}
                renderItem={({item}) => (
                    getSettings(item)
                )}
            />
        </View>
    );
}

const RankingSettings = () => {
    // Get rank settings
    const { rankPercentages, setRankPercentages, remapRankPercentagesIDs } = useQuizSettings();

    const AddNewRankPress = () => {
        // Used for boundary checks and to set the default new rank lower bound value
        const previousMinScore = rankPercentages[rankPercentages.length - 1].minScore;

        if (previousMinScore > 0) {
            let newMinScore = previousMinScore - 10;

            if (newMinScore < 0) {
                newMinScore = 0;
            }

            // Create the new rank
            const newRank = {
                id: (rankPercentages[rankPercentages.length - 1].id + 1),
                name: 'New Rank',
                minScore: newMinScore
            }

            // Add the new rank and remap IDs in the event of a mixup
            setRankPercentages(prevItems => [...prevItems, newRank]);
            remapRankPercentagesIDs();
        }
    }

    return (
            <ScrollView style={styles.rankingsContainer}>
                <View style={{alignItems: 'center'}}>
                    <FlatList
                        data={rankPercentages}
                        numColumns={1}
                        keyExtractor={item => item.id}
                        style={{width: '100%', marginTop: '2%'}}
                        scrollEnabled={false}
                        renderItem={({item}) => (
                            <View style={{width: '100%'}}>
                                <RankInput
                                    id={item.id}
                                    name={item.name}
                                    minScore={item.minScore}/>
                            </View>
                        )}
                        extraData={rankPercentages}
                    />

                    <Pressable
                        style={styles.addRankButton}
                        onPress={AddNewRankPress}
                        accessible={true}
                        accessibilityLabel='Add a new rank'
                        accessibilityRole='button'
                    >
                        <Text style={styles.addRankText}>
                            Add New Rank
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
    );
}

const DistrictSettings = () => {
    // Get settings
    const { useGhosts, setUseGhosts,
            maxGhosts, setMaxGhosts,
            ghostPercentage, setGhostPercentage } = useQuizSettings();

    const toggleUseGhosts = () => {
        if (useGhosts == false) {
            setUseGhosts(true);
        } else {
            setUseGhosts(false);
        }
    }

    // Used for FlatLists
    const SCOSettings = [
        {id: '1', type: "switch", message: 'Use Ghosts', setting: useGhosts, setSetting: setUseGhosts, onPress: toggleUseGhosts},
        {id: '2', type: "numberSelector", message: 'Maximum Ghosts', setting: maxGhosts, setSetting: setMaxGhosts},
        {id: '3', type: "numberSelector", message: 'Ghost Percentage', setting: ghostPercentage, setSetting: setGhostPercentage},
    ];

    return (
        <View style={styles.container}>
            <ScrollView>
                <CollapsibleView style={{borderWidth: 0, borderBottomWidth: 1, alignSelf: 'stretch'}} title={
                     <View style={{width: '100%'}}>
                        <Text style={[styles.text, {textAlign: 'left', alignSelf: 'flex-start'}]}>SCO Settings</Text>
                     </View>
                }>
                    <FlatList
                        data={SCOSettings}
                        numColumns={2}
                        keyExtractor={item => item.id}
                        columnWrapperStyle={styles.row}
                        style={{width: '100%', marginTop: '1%'}}
                        scrollEnabled={false}
                        renderItem={({item}) => (
                            getSettings(item)
                        )}
                    />
                </CollapsibleView>
            </ScrollView>
        </View>
    );
}

const SettingsTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: {
                    height: 50,
                    marginBottom: 10,
                    marginTop: -20
                },

                tabBarLabelStyle: {
                    fontSize: 20,
                },

                tabBarIndicatorStyle: {
                    height: 2
                },

                swipeEnabled: false
            }}>

            <Tab.Screen name='Basic Settings' component={BasicSettings} />
            <Tab.Screen name='Advanced Settings' component={AdvancedSettings} />
            <Tab.Screen name='Ranking Settings' component={RankingSettings} />
            <Tab.Screen name='District Settings' component={DistrictSettings} />
        </Tab.Navigator>
    );
}

const Settings = (props) => {
    // Update the current screen in MMKV storage
    useFocusEffect(
        useCallback(() => {
            storage.set('currentScreen', 'Settings');
        }, [])
    );

    const nextButtonPress = () => {
        props.navigation.navigate('SetQuizzerNames');
    }

    const goBackButtonPress = () => {
        props.navigation.navigate('SetRuleset');
    }

    /**
     * This is used for testing the results screen - remove/disable for real builds
     */
    const testButtonPress = () => {
        const rawQuizzerResults = [{id: 0, name: "Elijah", scores: [["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct"], ["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct"]]},
                                   {id: 1, name: "Gabriel", scores: [["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct"], ["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","incorrect","incorrect","incorrect","incorrect"]]},
                                   {id: 2, name: "Clara", scores: [["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct"], ["correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect"]]},
                                   {id: 3, name: "Lydia", scores: [["incorrect","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct","correct"], ["correct","correct","correct","correct","correct","correct","correct","correct","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect"]]},
                                   {id: 4, name: "Quizzer", scores: [["incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect"], ["incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect","incorrect"]]}];

        props.navigation.replace('Results', {rawQuizzerResults: rawQuizzerResults, bonusPoints: [["bonus_rule_incorrect", "incorrect", "correct", "correct"], ["incorrect", "correct", "incorrect", "correct"]]});
    }

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFFFF',}}>
            <View style={{flex: 7}}>
                <SettingsTabs />
            </View>

            {/**
                 * For testing
                 * <Button title="Test" onPress={testButtonPress}></Button>
                 */}
            <View style={styles.nextButtonContainer}>
                <GoBackButton onPress={goBackButtonPress}/>
                <NextButton onPress={nextButtonPress}/>
            </View>
        </SafeAreaView>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        backgroundColor: '#FFFFFFFF'
    },

    rankingsContainer: {
        backgroundColor: '#FFFFFFFF'
    },

    addRankButton: {
        width: 300,
        aspectRatio: 5,
        backgroundColor: Colors.PrimaryButton,
        justifyContent: 'center',
        borderRadius: 10,
        marginTop: '1%',
    },

    addRankText: {
        color: Colors.ButtonText,
        textAlign: 'center',
        fontSize: 30,
        fontFamily: Fonts.PrimaryFontRegular,
    },

    row: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 40,
    },

    numberSelector: {
        width: '45%',
        alignItems: 'center',
    },

    text: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        alignSelf: 'center',
        includeFontPadding: false,
        color: 'black',
        flexWrap: 'wrap',
    },

    nextButtonContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingRight: 50,
        marginTop: 5
    }
});

export default Settings;