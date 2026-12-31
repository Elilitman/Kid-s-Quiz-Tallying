/**
 * RulesetBundler.js
 */

const bundledRulesets = {
    DefaultBlue: require('../../assets/rulesets/DefaultBlue.json'),
    DefaultRed: require('../../assets/rulesets/DefaultRed.json'),
    SCOBlue: require('../../assets/rulesets/SCOBlue.json'),
    SCORed: require('../../assets/rulesets/SCORed.json'),
};

/**
 * Returns the desired ruleset from bundledRulesets
 * @param {*} ruleset indicates the desired ruleset 
 * @returns JSON file containing a ruleset
 */
const getRulesetJSON = (ruleset) => {
    if (ruleset in bundledRulesets) {
        return bundledRulesets[ruleset];
    } else {
        throw new Error('Ruleset ' + ruleset + ' not found.');
    }
}

export default getRulesetJSON;