/**
 * OVERRIDE the base form's validate method
 * * @returns {Boolean}
 *
 * @properties={typeid:24,uuid:"E708A528-7630-400F-9F6B-C269B4C273A3"}
 */
function validate() {
	if (foundset.rank > 10) {
		plugins.dialogs.showErrorDialog('Validation error', 'Rating cannot be greater than 10', 'OK');
		return false; 
	}
	
	return true; 
}