/**
 * TODO generated, please specify type and doc for the params
 * @param event
 *
 * @properties={typeid:24,uuid:"F2CD38F3-1C1C-47ED-BB4A-FE2568894A0D"}
 */
function onButtonClick(event) {
    // Check if running Titanium
    if (application.getClientProperty("NG2")) {
        plugins.dialogs.showInfoDialog('Success!', 'You are running Titanium NG2!');
    } else {
        plugins.dialogs.showInfoDialog('Info', 'You are running NG Classic');
    }
}

/**
 * Called when the mouse is clicked on a row/cell (foundset and column indexes are given).
 * The foundsetindex is always -1 when there are grouped rows.
 * If you use enabled=false on a column, make sure to test in the handler for columnindex so you only execute the code for that column IF the columnindex is for that column.
 *
 * @param {Number} foundsetindex
 * @param {Number} columnindex
 * @param {JSRecord} record
 * @param {JSEvent} [event]
 * @param {String} [dataTarget]
 *
 * @properties={typeid:24,uuid:"F6E05F24-255D-4BD7-97CD-AB9678F88673"}
 */
function onCellClick(foundsetindex, columnindex, record, event, dataTarget) {

	if(record && record["customerid"])
	{
		forms.Orders.loadFoundset(record["customerid"])
	}
	else
	{
		forms.Orders.clearFoundset();
	}
}

/**
 * Callback method for when form is shown.
 *
 * @param {Boolean} firstShow form is shown first time after load
 * @param {JSEvent} event the event that triggered the action
 *
 * @properties={typeid:24,uuid:"EDEF5905-D25A-4A2B-9FF8-8A7204BFD60D"}
 */
function onShow(firstShow, event) {
	var vFs = foundset.getSelectedRecord();//.getSelectedRecord();
	if(vFs && vFs.customerid)
	{
		forms.Orders.loadFoundset(vFs.customerid);
	}
	else
	{
		forms.Orders.clearFoundset();
	}
}
