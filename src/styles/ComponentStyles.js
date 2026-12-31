/**
 * ComponentStyles.js
 * Defines the styling for the components
 */
import { StyleSheet, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";
import { Fonts } from "../constants/Fonts";

const isLightMode = () => {
    let colorScheme = useColorScheme();

    if (!colorScheme || colorScheme !== 'light' || colorScheme !== 'dark') {
        colorScheme == 'light';
    }

    return colorScheme === 'light';
}

const ComponentStyles = StyleSheet.create({
    // Styling for the NextButton component
    nextButtonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: Colors.ButtonText,
    },

    nextButtonBase: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-start'
    },

    // Styling for the GoBackButton component
    goBackButtonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: Colors.ButtonText,
    },

    goBackButtonBase: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-start'
    },

    // Styling for RankInput component
    rankInputContainer: {
        flex: 1,
        flexDirection: 'row',
        paddingBottom: '2%',
        paddingRight: '3%',
        columnGap: 20
    },

    rankInputSubContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    rankInputNameText: {
        width: '100%',
        height: 'auto',
        margin: 12,
        borderWidth: 1,
        padding: 10,
        fontSize: 25,
        backgroundColor: '#F3F4F6',
        fontFamily: Fonts.PrimaryFontRegular,
    },

    rankInputNumberText: {
        height: 'auto',
        margin: 12,
        borderWidth: 1,
        padding: 10,
        fontSize: 25,
        backgroundColor: '#F3F4F6',
        textAlign: 'center',
        fontFamily: Fonts.PrimaryFontRegular,
    },

    rankInputDeleteRankButton: {
        width: '25%',
        marginTop: '10%',
        aspectRatio: 1,
        backgroundColor: 'red',
        borderRadius: 10,
        justifyContent: 'center',
        alignContent: 'center'
    },

    // Styling for the NumberSelector component
    numberSelectorVerticalContainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    
    numberSelectorHorizontalContainer: {
        flexDirection: 'row',
        columnGap: '5%',
    },

    numberSelectorText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        alignSelf: 'center',
        includeFontPadding: false,
        color: 'black',
        flexWrap: 'wrap',
    },

    numberSelectorButtonArrows: {
        fontSize: 70,
        lineHeight: 70,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: 'white',
        paddingBottom: 10,
    },

    numberSelectorButtonBase: {
        width: 80,
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Styling for the QuizzerNameInput component
    quizzerNameInputContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-around',
    },

    quizzerNameInputHorizontalContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    
    quizzerNameInputTextInput: {
        height: 100,
        width: 400,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        fontSize: 50,
        fontFamily: Fonts.PrimaryFontRegular,
        color: isLightMode ? 'black' : 'white'
        
    },

    quizzerNameInputText: {
        fontSize: 50,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        alignSelf: 'center',
        includeFontPadding: false,
        color: 'black',
        flexWrap: 'wrap',
    },

    quizzerNameInputButtonArrows: {
        fontSize: 70,
        lineHeight: 70,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: 'white',
        paddingBottom: 10,
    },

    quizzerNameInputButtonBase: {
        width: 100,
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Styling for the TeamNameInput component
    teamNameInputContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-around',
    },

    teamNameInputHorizontalContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    
    teamNameInputTextInput: {
        height: 100,
        width: 750,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        fontSize: 50,
        fontFamily: Fonts.PrimaryFontRegular,
        color: isLightMode ? 'black' : 'white'
        
    },

    teamNameInputText: {
        fontSize: 50,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        alignSelf: 'center',
        includeFontPadding: false,
        color: 'black',
        flexWrap: 'wrap',
    },


    // Styling for the YesNoButton component
    yesNoButtonBase: {
        maxHeight: 110,
        minHeight: 110,
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: 'lightgray',
        justifyContent: 'center',
        alignContent: 'center'
    },

    yesButton: {
        backgroundColor: '#2E7D32'
    },

    noButton: {
        backgroundColor: 'red'
    },

    // Styling for the TextYesNoButtonPair component
    textYesNoButtonContainer: {
        alignItems: 'center',
        justifyContent: 'space-around',
    },

    textYesNoButtonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false
    },

    // Styling for the Menu component
    menuButtonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: 'white'
    },

    menuButtonBase: {
        paddingVertical: 7,
        paddingHorizontal: 15,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 5
    },

    menuText: {
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingBottom: 0,
        paddingTop: 0,
        fontFamily: Fonts.PrimaryFontRegular,
    },

    menuContainer: {
        position: 'absolute',
        zIndex: 1,
    },
});

export default ComponentStyles;