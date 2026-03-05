
/**
 * Fired when the button is clicked.
 *
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"074C9196-64CC-4DBC-9358-B25BB6FD1E7B"}
 */


/**
 * @override
 *
 * @properties={typeid:24,uuid:"24B2ADFD-0295-4308-97F5-85C2FDAAF53A"}
 */
function validate() {
	if (foundset.skill > 100) {
		plugins.dialogs.showErrorDialog('Validation error', 'Skill cannot be greater than 100', 'OK');
		return false; // Tells the base form NOT to save
	}
	
	return true;
	
}
