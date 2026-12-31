/** YesNoButton.js
 * Defines the YesNoButton component and its styling
 */

import { Pressable } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';
import { Selection } from '../constants/Enums';
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";

/**
 * Component to be returned
 * @param {string/boolean, onPress} props 
 * @returns a pressable
 */
const YesNoButton = ({selection, onPress, accessibilityLabel='Yes/no selector'}) => {

  /**
   * Change the styling based off of the selection
   */
  const getStyles = () => [
    ComponentStyles.yesNoButtonBase,
    (selection === Selection.CORRECT || selection === true) && ComponentStyles.yesButton,
    (selection === Selection.INCORRECT || selection === false) && ComponentStyles.noButton
  ];

  const getAccessibilityValue = () => {
    if (selection === Selection.DEFAULT) {
      return 'No answer recorded'
    }

    if (selection === Selection.INCORRECT) {
      return 'Incorrect answer recorded'
    }

    return 'Correct answer recorded'
  }

  return (
    <Pressable
      style={getStyles()}
      onPress={onPress}
      accessible='true'
      accessibilityLabel={accessibilityLabel}
      accessibilityRole='button'
      accessibilityValue={{ text: getAccessibilityValue() }}
    >
      {
        (selection === Selection.CORRECT || selection === true) &&
        (<FontAwesomeFreeSolid style={{textAlign: 'center'}} name='check' size={50} color={'white'}/>)
      }

      {
        (selection === Selection.INCORRECT || selection === false) &&
        (<FontAwesomeFreeSolid style={{textAlign: 'center'}} name='xmark' size={50} color={'white'}/>)
      }
    </Pressable>
  )

};

export default YesNoButton;