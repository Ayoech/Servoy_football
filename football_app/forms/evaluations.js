/**
 *
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"249F55EC-2747-49A8-A084-230806A8DE34"}
 */
function onClick(event) {
	foundset.revertEditedRecords();
	foundset.newRecord();
	
	var win = application.createWindow('myWin', JSWindow.MODAL_DIALOG);
	win.title = 'Add Evaluation';
	win.setSize(380, 280);
	win.setLocation(500, 60)
	win.show(forms.evaluation_form);

}


/**
 * @returns {Number}
 *
 * @properties={typeid:24,uuid:"9CDADB07-AA64-4FA9-ABC0-B47A813BA91A"}
 */
function getTrashColumnIndex() {
	return 4;
}

/**
 * @returns {Boolean}
 * @param columnindex
 * @param newvalue
 *
 * @properties={typeid:24,uuid:"C16727F4-71D5-48B8-B552-E919BB393549"}
 */
function validateCell(columnindex, newvalue) {
	if (columnindex == 2 && newvalue > 100) {
		plugins.dialogs.showErrorDialog('Validation error', 'Skill cannot be greater than 100', 'OK');
		return false; 
	}
	
	if (columnindex == 3 && newvalue == null) {
        plugins.dialogs.showErrorDialog('Validation error', 'Notes cannot be empty', 'OK');
		return false; 
    }
	
	return true; 
	
}

/**
 *
 * @param {Number} foundsetindex
 * @param {Number} [columnindex]
 * @param [oldvalue]
 * @param [newvalue]
 * @param {JSEvent} [event]
 * @param {JSRecord} [record]
 *
 *
 * @properties={typeid:24,uuid:"7D849F38-E410-48F6-887F-55C6FDBEF7C3"}
 */
function onCellEditingStopped(foundsetindex, columnindex, oldvalue, newvalue, event, record) {
	application.output(newvalue);
	if (newvalue > 100) {
		plugins.dialogs.showErrorDialog('Validation error', 'Skill cannot be greater than 100', 'OK');
		foundset.revertEditedRecords();
	}

}