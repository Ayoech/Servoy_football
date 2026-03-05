/**
 * @param foundsetindex
 * @param columnindex
 * @param record
 * @param event
 * @param columnid
 *
 * @properties={typeid:24,uuid:"6ADE51C7-6793-42A2-8C9C-DB420BFCF19A"}
 */
function onCellClick(foundsetindex, columnindex, record, event, columnid) {
	if(columnid == 'trash'){
		var answer = scopes.dialog.deleteRecord();
		if(answer){
			foundset.deleteRecord(record);
			databaseManager.saveData();
		}
	}
}

/**
 *
 * @param {String} oldValue
 * @param {String} newValue
 * @param {JSEvent} event
 * @AllowToRunInFind
 *
 *
 *
 * @properties={typeid:24,uuid:"0B02A328-6DB6-4016-B951-305286E25264"}
 */
function onSearch(oldValue, newValue, event) {
    var searchText= scopes.GlobalVariables.searchText;
    var fs = foundset;

    if (!searchText) {
        fs.loadAllRecords();
        return true;
    }

    var dataSource = fs.getDataSource();
    var tableName = dataSource.substring(dataSource.lastIndexOf('/') + 1);

    var searchConfig = {
        'players':     ['name'],
        'teams':       ['team_name', 'country'],
        'evaluations': ['notes'],
        'seasons':     ['name', 'year']
    };

    var columnsToSearch = searchConfig[tableName];

    if (!columnsToSearch || columnsToSearch.length === 0) {
        return true;
    }

    var q = fs.getQuery();
    q.where.clear();

    var orGroup = q.or();
    for (var i = 0; i < columnsToSearch.length; i++) {
        orGroup.add(q.columns[columnsToSearch[i]].ilike("%" + searchText + "%"));
    }
    q.where.add(orGroup);

    fs.loadRecords(q);

    if (fs.getSize() === 0) {
        plugins.dialogs.showInfoDialog('Info', 'No records found matching "' + searchText + '"');
        fs.loadAllRecords();
    }

    return true;
}

/**
 *
 * @param {JSEvent} event the event that triggered the action
 *
 *
 * @properties={typeid:24,uuid:"1833AA76-B3FF-4C40-982E-A7025DAF1BD6"}
 */
function onCancel(event) {
	databaseManager.revertEditedRecords();

	var win = application.getWindow('win_add_employee');
    if (win) {
        win.destroy();
    }
}