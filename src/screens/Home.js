/** SetRuleset.js
 * Gets user input to determine the ruleset used
 */
import { useCallback } from 'react';
import {Text, View, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';
import { useFocusEffect } from '@react-navigation/native';
import { storage } from "../storage/MMKV";

const Home = (props) => {
    // Update the current screen in MMKV storage
    useFocusEffect(
        useCallback(() => {
            storage.set('currentScreen', 'Home');
        }, [])
    );

    const onlineQuizButtonPress = () => {
        console.log('Not Implemented Yet');
    }

    const offlineQuizButtonPress = () => {
        props.navigation.navigate('SetRuleset');
    }

    const legalButtonPress = () => {
        props.navigation.navigate('Legal')
    }

    /**
     * Shows an initial screen that allows the user to seelct a district, default, or custom rules
     * Shows a secondary screen allowing the user to indicate how many quizzers they have and their level
     */
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.PrimaryBackground,}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.mainContainer}>
                    <Text style={styles.text}>Welcome to Kid's Quiz Tallying</Text>
                    
                    <View style={styles.optionsContainer}>
                        <Pressable
                            style={styles.quizTypeButtonBase}
                            onPress={onlineQuizButtonPress}
                            disabled={true}
                            accessible={true}
                            accessibilityLabel='Tally an online quiz'
                            accessibilityRole='button'
                        >
                            <Text style={styles.buttonText}>Online Quiz</Text>
                        </Pressable>

                        <Pressable
                            style={styles.quizTypeButtonBase}
                            onPress={offlineQuizButtonPress}
                            accessible={true}
                            accessibilityLabel='Tally an offline quiz'
                            accessibilityRole='button'
                        >
                            <Text style={styles.buttonText}>Offline Quiz</Text>
                        </Pressable>
                    </View>

                    <View style={{flex: 0.5, width: '100%'}}>
                        <Pressable
                            style={styles.legalButton}
                            onPress={legalButtonPress}
                            accessible={true}
                            accessibilityLabel='Go to the legal screen'
                            accessibilityRole='button'
                        >
                            <Text style={styles.buttonText}>Legal</Text>
                        </Pressable>                                
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5
    },

    optionsContainer: {
        justifyContent: 'space-evenly',
        alignItems: 'center',
        flex: 3.5
    },

    quizTypeButtonBase: {
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center'
    },
    
    buttonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: Colors.ButtonText,
    },

    text: {
        fontSize: 35,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
        color: Colors.PrimaryText,
        includeFontPadding: false
    },

    legalButton: {
        paddingHorizontal: 7,
        paddingVertical: 7,
        width: 125,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center'
    }
});

export default Home;