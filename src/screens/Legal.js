/** 
 * Legal.js
 */
import {Text, View, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import GoBackButtom from '../components/GoBackButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';
import { ReactNativeLegal } from 'react-native-legal';
import DeviceInfo from 'react-native-device-info';
import { storage } from '../storage/MMKV';
import { useState } from 'react';
import Constants from 'expo-constants';

const Legal = (props) => {
    const [showDeviceInfo, setShowDeviceInfo] = useState(false);

    const goBackButtonPress = () => {
        if (!showDeviceInfo) {
            if (props.navigation.canGoBack()) {
                props.navigation.goBack();
            } else {
                props.navigation.replace('SetRuleset');
            }
        } else {
            setShowDeviceInfo(false);
        }
    }

    const ToSButtonPress = () => {
        props.navigation.navigate('DisplayLegalText', {desiredDoc: 'ToS'});
    }

    const PPButtonPress = () => {
        props.navigation.navigate('DisplayLegalText', {desiredDoc: 'PP'});
    }

    const devInfoButtonPress = () => {
        if (showDeviceInfo) {
            setShowDeviceInfo(false);
        } else {
            setShowDeviceInfo(true);
        }
    }

    // Show the OSS Notice screen
    function launchNotice() {
        if (Platform.OS === 'web') {
            props.navigation.navigate('OSSWebNotice');
        } else {
            ReactNativeLegal.launchLicenseListScreen('OSS Notice');
        }   
    }

    const getAppVersion = () => {
        if (Platform.OS === 'web') {
            return Constants.expoConfig?.version ?? 'unknown';
        } else {
            return DeviceInfo.getVersion();
        }
    }

    /**
     * Shows an initial screen that allows the user to seelct a district, default, or custom rules
     * Shows a secondary screen allowing the user to indicate how many quizzers they have and their level
     */
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFFFF',}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                {
                    !showDeviceInfo ? (
                        <View style={styles.mainContainer}>
                            <Pressable
                                style={[styles.legalButton, {width: 250}]}
                                onPress={ToSButtonPress}
                                accessible={true}
                                accessibilityLabel='View Terms of Service'
                                accessibilityRole='button'
                            >
                                <Text style={styles.buttonText}>Terms of Service</Text>
                            </Pressable>

                            <Pressable
                                style={[styles.legalButton, {width: 200}]}
                                onPress={PPButtonPress}
                                accessible={true}
                                accessibilityLabel='View Privacy Policy'
                                accessibilityRole='button'
                            >
                                <Text style={styles.buttonText}>Privacy Policy</Text>
                            </Pressable>

                            <Pressable
                                style={styles.legalButton}
                                onPress={launchNotice}
                                accessible={true}
                                accessibilityLabel='View attributions'
                                accessibilityRole='button'
                            >
                                <Text style={styles.buttonText}>Attributions</Text>
                            </Pressable>

                            <Pressable
                                style={styles.legalButton}
                                onPress={devInfoButtonPress}
                                accessible={true}
                                accessibilityLabel='View device information'
                                accessibilityRole='button'
                                accessibilityValue={showDeviceInfo ? 'Shown' : 'Hidden'}
                            >
                                <Text style={styles.buttonText}>Device Info</Text>
                            </Pressable>
                        </View>
                    ):(
                        <View style={styles.mainContainer}>
                            <Text style={[styles.text, {marginTop: 25}]}>
                                App Version: {getAppVersion()}{'\n'}
                                Device ID: {storage.getString('installationID')}{'\n'}
                                ToS Version Signed: {storage.getString('ToSRecorded') ?? 'none'}{'\n'}
                                PP Version Signed: {storage.getString('PPRecorded') ?? 'none'}
                            </Text>
                        </View>
                    )
                }

                <View style={styles.nextAndBackButtonsContainer}>
                    <GoBackButtom onPress={goBackButtonPress}/>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 3,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        marginTop: 25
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
    },

    nextAndBackButtonsContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingRight: 50,
    },

    legalButton: {
        paddingHorizontal: 7,
        paddingVertical: 7,
        width: 175,
        borderRadius: 10,
        backgroundColor: Colors.PrimaryButton,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '1%'
    }
});

export default Legal;