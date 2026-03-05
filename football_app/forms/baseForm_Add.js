/**
 * @param event
 *
 * @properties={typeid:24,uuid:"63CB84B2-E608-462E-8AC3-33B7A4F2B98B"}
 */
function onSave(event) {
	if (!validate()) {
		
		return; 
	}
	
	var rec = foundset.createRecord();
	
	databaseManager.saveData(rec);
}

/**
 * @returns {Boolean}
 *
 * @properties={typeid:24,uuid:"55710919-7350-427B-811A-27EA7C9EEC08"}
 */
function validate() {
	return true; 
}

/**
* @param {JSEvent} event
* @returns {Boolean}
*
 * @properties={typeid:24,uuid:"208582F0-5A0A-420F-BC79-1BAF7DCFB61C"}
 */
function onHide(event) {
	databaseManager.revertEditedRecords();
	return true;
}