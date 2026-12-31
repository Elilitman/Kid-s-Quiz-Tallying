/** 
 * Legal.js
 */
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import GoBackButtom from '../components/GoBackButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { Fonts } from '../constants/Fonts';
import OSSLicenseDisplay from '../components/OSSLicenseDisplay';

const OSSWebNotice = (props) => {
    const libraryInfo = require('../assets/oss-licenses.json');

    const goBackButtonPress = () => {
        if (props.navigation.canGoBack()) {
            props.navigation.goBack();
        } else {
            props.navigation.replace('SetRuleset');
        }
    }

    /**
     * Shows an initial screen that allows the user to seelct a district, default, or custom rules
     * Shows a secondary screen allowing the user to indicate how many quizzers they have and their level
     */
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFFFF',}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <FlatList
                    data={libraryInfo}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <OSSLicenseDisplay name={item.name} version={item.version}
                                           author={item.author} type={item.license}
                                           text={item.licenseText} />
                    )}
                />

                <View style={styles.backButtonContainer}>
                    <GoBackButtom onPress={goBackButtonPress}/>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 3,
        justifyContent: 'flex-start',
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

    backButtonContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingRight: 50,
    },
});

export default OSSWebNotice;