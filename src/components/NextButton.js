/** NextButton.js
 * Defines the NextButton component
 */

import { Pressable, Text } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';

/**
 * Next button
 * @param {onPress} props 
 * @returns a pressable
 */
const NextButton = ({onPress, disabled = false, accessibilityLabel = 'Next'}) => {
    return (
        <Pressable
            accessible={true}
            accessibilityLabel={accessibilityLabel}
            accessibilityRole='button'
            accessibilityState={{disabled: disabled}}
            disabled={disabled}
            style={ComponentStyles.nextButtonBase} onPress={onPress}
        >
            <Text style={ComponentStyles.nextButtonText}>Next</Text>
        </Pressable>
    )
};

export default NextButton;