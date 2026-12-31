/** NumberSelector.js
 * Defines the NumberSelector component
 */

import { Pressable, Text, View } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";

/**
 * Allows a number to be selected and displays a message above it
 * @param {string, number, function} param0 
 * @returns a component comprised of two arrows and a number
 */
const NumberSelector = ({message, number, setNumber}) => {

    /**
     * On left arrow press decrement the number
     */
    const leftArrowPress = () => {
        if (number > 1) {
            setNumber(number - 1);
        } else if (message === 'Quizzers per Team') {
            if (number > 0) {
                setNumber(number - 1);
            }
        }
    }

    /**
     * On right arrow press increment the number
     */
    const rightArrowPress = () => {
        setNumber(number + 1);
    }

    /**
     * Returns a number with a button on either side of it for incrementing/decrementing
     */
    return (
        <View style={ComponentStyles.numberSelectorVerticalContainer}>
            <Text style={ComponentStyles.numberSelectorText}>{message}</Text>

            <View style={ComponentStyles.numberSelectorHorizontalContainer}>
                <Pressable
                    style={ComponentStyles.numberSelectorButtonBase}
                    onPress={leftArrowPress}
                    accessible={true}
                    accessibilityLabel={`Decrement ${message}`}
                    accessibilityRole='button'
                >
                    <FontAwesomeFreeSolid style={{textAlign: 'center'}} name='chevron-left' size={40} color={'white'}/>
                </Pressable>

                <Text
                    style={[ComponentStyles.numberSelectorText, {fontSize: 50}]}
                    accessibilityValue={{ text: number }}
                >
                    {number}
                </Text>

                <Pressable
                    style={ComponentStyles.numberSelectorButtonBase}
                    onPress={rightArrowPress}
                    accessible={true}
                    accessibilityLabel={`Increment ${message}`}
                    accessibilityRole='button'
                >
                    <FontAwesomeFreeSolid style={{textAlign: 'center'}} name='chevron-right' size={40} color={'white'}/>
                </Pressable>
            </View>
        </View>
    )
};

export default NumberSelector;