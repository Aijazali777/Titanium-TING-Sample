
/**
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"8600EB90-1D7F-47D8-8E9D-15FCB8AFDEB6"}
 */
function onAddNew(event)
{
	var win = application.createWindow('AddNew',JSWindow.MODAL_DIALOG);
	win.title = "Add New Customer";
	win.setSize(580,400);
	win.show('New_customer');
}
