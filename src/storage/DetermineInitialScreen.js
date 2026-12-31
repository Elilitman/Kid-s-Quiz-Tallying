/**
 * DetermineInitialScreen.js
 * Uses currentScreen stored in MMKV to determine which screen to go to
 */

import { storage } from "./MMKV"
import clearQuizStorage from "../util/ClearQuizStorage";
import * as Crypto from "expo-crypto";

const DetermineInitialScreen = (props) => {
    if (!storage.contains('installationID')) {
        const installationID = Crypto.randomUUID();
        storage.set('installationID', installationID);
    }

    let initialScreen = storage.getString('currentScreen');

    // Complete validity checks on the stored screen
    if (!initialScreen && initialScreen !== 'SetRuleset' && initialScreen !== 'QuestionLogic' &&
        initialScreen !== 'Settings' && initialScreen !== 'Results' && initialScreen !== 'SetQuizzerNames') {
        
        initialScreen = 'Home';
        clearQuizStorage();
    }

    /*if (!storage.contains('ToSRecorded') || !storage.contains('PPRecorded')) {
        initialScreen = 'ClickwrapAgreement';
    } else {
        const ToSRecorded = storage.getString('ToSRecorded');
        const PPRecorded = storage.getString('PPRecorded');

        if (ToSRecorded !== 'ToS_v1.0.0_2026-10-11' || PPRecorded !== 'PP_v1.0.0_2026-10-11') {
            initialScreen = 'ClickwrapAgreement';
        }
    }*/

    initialScreen = 'Home';

    try {
        props.navigation.reset({
            index: 0,
            routes: [{
                name: initialScreen,
            }]
        });
    } catch(e) {
        clearQuizStorage();

        props.navigation.reset({
            index: 0,
            routes: [{
                name: 'ClickwrapAgreement',
            }]
        });
    }
}

export default DetermineInitialScreen