/**
 * FallbackScreen.tsx
 */

import {Text, View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from "../constants/Colors";
import { Fonts } from "../constants/Fonts";
import { FallbackProps } from "react-error-boundary";
import { SafeAreaProvider } from 'react-native-safe-area-context';

const FallbackScreen = ({error, resetErrorBoundary}: FallbackProps) => {
    const errorMessage = error instanceof Error ? error.message : String(error);

    return (
        <SafeAreaProvider>
        <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFFFF',}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.mainContainer}>
                    <Text style={styles.text}>Oops... an error has occurred: {errorMessage}</Text>

                    <Pressable
                        style={styles.buttonBase}
                        onPress={resetErrorBoundary}
                        accessible={true}
                        accessibilityLabel='Go home'
                        accessibilityRole='button'
                    >
                        <Text style={styles.buttonText}>
                            Go Home
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        rowGap: 10
    },

    buttonBase: {
        paddingHorizontal: 20,
        paddingVertical: 7,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
    },
    
    buttonText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'center',
        includeFontPadding: false,
        color: Colors.ButtonText,
    },

    text: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
    },

    nextButtonContainer: {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        paddingRight: 50,
    }
});

export default FallbackScreen;