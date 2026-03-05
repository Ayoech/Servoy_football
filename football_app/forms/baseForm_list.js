/**
 * @returns {Number} The index of the trash column. Returns -1 if none exists.
 *
 * @properties={typeid:24,uuid:"92CE8816-871F-42B4-BCE0-80527AC419F8"}
 */
function getTrashColumnIndex() {
	return -1; 
}


/**
 * 
 * @param foundsetindex
 * @param columnindex
 * @param record
 * @param event
 * @param dataTarget
 *
 * @properties={typeid:24,uuid:"A7BE817C-412B-4B68-9492-0EC6E034FF08"}
 */
function onTrashIconClick(foundsetindex, columnindex, record, event, dataTarget) {
	if (columnindex == getTrashColumnIndex()) {
		var answer = scopes.dialog.deleteRecord(); 
		if (answer) {
			foundset.deleteRecord();
			databaseManager.saveData();
		}
	}
}

/**
 * @returns {Boolean} 
 * @param columnindex
 * @param newvalue
 *
 * @properties={typeid:24,uuid:"75094923-C65F-4A1A-A223-4070241BB73A"}
 */
function validateCell(columnindex, newvalue) {
	return true; 
}

/**
 * 
 * @param foundsetindex
 * @param columnindex
 * @param oldvalue
 * @param newvalue
 * @param event
 * @param record
 *
 * @properties={typeid:24,uuid:"64C74F5F-5CF0-4EE8-8984-A9DD55F80AC6"}
 */
function onCellEditingStopped(foundsetindex, columnindex, oldvalue, newvalue, event, record) {
	var isValid = validateCell(columnindex, newvalue);
	
	if (!isValid) {
		record.revertChanges(); 
	} else {
		databaseManager.saveData(); 
	}
}