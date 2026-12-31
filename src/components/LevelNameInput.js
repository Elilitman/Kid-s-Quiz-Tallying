/** TeamNameInput.js
 * Defines the TeamNameInput component
 */
import { Text, View, TextInput, ScrollView } from 'react-native';
import ComponentStyles from '../styles/ComponentStyles';

/**
 * Allows quizzer names to be entered
 * @param {number, Array} param0 
 * @returns a component comprised of two arrows and a text field
 */
const LevelNameInput = ({levelName, setLevelName}) => {
    /** Returns a button on both sides of a TextInput
     * TextInput for entering name
     * Buttons for cycling through seats
     */
    return (
        <View style={ComponentStyles.levelNameInputContainer}>
            <View>
                <Text style={ComponentStyles.levelNameInputText}>Enter Level Name</Text>

                <View style={ComponentStyles.levelNameInputHorizontalContainer}>
                    <TextInput style={ComponentStyles.levelNameInputTextInput} placeholder="Enter name..."
                            value={levelName}
                            onChangeText={setLevelName}
                            importantForAutofill='no'
                            accessibilityLabel='Change level name'
                            accessibilityValue={{text: levelName ?? 'Name not set'}}
                    />
                </View>
            </View>
        </View>
    )
};

export default LevelNameInput;