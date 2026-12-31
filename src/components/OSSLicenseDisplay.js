/**
 * OSSLicenseDisplay.js
 */
import {Text, View, StyleSheet } from 'react-native';
import { Fonts } from '../constants/Fonts';

const OSSLicenseDisplay = ({name = 'Library Name', version = 'Library Version',
                            author = 'Library Author', type = 'License Type',
                            text = 'License Text'}) => {
    return (
        <View style={styles.mainContainer}>
            <Text style={styles.nameText}>{name} (version {version})</Text>
            <Text style={styles.authorText}>{author}</Text>
            <Text style={styles.licenseTypeText}>{type}</Text>
            <Text style={styles.licenseText}>{text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 3,
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 10,
        marginTop: 25
    },

    nameText: {
        fontSize: 25,
        fontFamily: Fonts.PrimaryFontRegular,
        fontWeight: 'bold',
        textAlign: 'left',
    },

    authorText: {
        fontSize: 20,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
    },
    
    licenseTypeText: {
        fontSize: 15,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
    },

    licenseText: {
        fontSize: 15,
        fontFamily: Fonts.PrimaryFontRegular,
        textAlign: 'left',
        width: 500
    },
});

export default OSSLicenseDisplay;