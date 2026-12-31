/** NextButton.js
 * Defines the NextButton component
 */

import { StyleSheet, Pressable, Text } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';

/**
 * Next button
 * @param {onPress} props 
 * @returns a pressable
 */
const NextButton = (props) => {
    return (
        <Pressable
            accessible={true}
            accessibilityLabel='Go Back'
            accessibilityRole='button'
            style={ComponentStyles.goBackButtonBase} onPress={props.onPress}
        >
            <Text style={ComponentStyles.goBackButtonText}>Go Back</Text>
        </Pressable>
    )
};

export default NextButton;