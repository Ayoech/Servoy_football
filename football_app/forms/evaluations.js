/**
 * Fired when the button is clicked.
 *
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"249F55EC-2747-49A8-A084-230806A8DE34"}
 */
function onClick(event) {
	// TODO Auto-generated method stub
	foundset.revertEditedRecords();
	foundset.newRecord();
	var win = application.createWindow('myWin', JSWindow.MODAL_DIALOG);
	win.title = 'Add Evaluation';
	win.setSize(380, 280);
	win.setLocation(500, 60)
	win.show(forms.evaluation_form);

}


/**
 * OVERRIDE: Tell the base form that the trash icon is in column 4 for this specific grid.
 * @returns {Number}
 *
 * @properties={typeid:24,uuid:"9CDADB07-AA64-4FA9-ABC0-B47A813BA91A"}
 */
function getTrashColumnIndex() {
	return 4;
}

/**
 * OVERRIDE: Specific cell validation for evaluations
 * @returns {Boolean}
 * 
 * TODO generated, please specify type and doc for the params
 * @param columnindex
 * @param newvalue
 *
 * @properties={typeid:24,uuid:"C16727F4-71D5-48B8-B552-E919BB393549"}
 */
function validateCell(columnindex, newvalue) {
	// Let's assume the "Skill" column is column index 2
	if (columnindex == 2 && newvalue > 100) {
		plugins.dialogs.showErrorDialog('Validation error', 'Skill cannot be greater than 100', 'OK');
		return false; // Tell the base form to revert!
	}
	
	// Let's assume the "Notes" column is index 3
	if (columnindex == 3 && newvalue == null) {
        plugins.dialogs.showErrorDialog('Validation error', 'Notes cannot be empty', 'OK');
		return false; 
    }
	
	return true; // Everything is good
}