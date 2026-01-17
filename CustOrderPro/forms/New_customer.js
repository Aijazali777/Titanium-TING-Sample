/**
 * @type {String}
 *
 * @properties={typeid:35,uuid:"0B9172CB-6113-41A1-8C12-71A63662F917"}
 */
var vCustomerName = '';

/**
 * @type {String}
 *
 * @properties={typeid:35,uuid:"A546A99E-2769-4506-BD10-92C9C29477B2"}
 */
var vContactName = '';

/**
 * @properties={typeid:35,uuid:"B11A8B17-CA65-41E2-AC71-F0689887BF93",variableType:-4}
 */
var vPhone = null;
/**
 * @properties={typeid:35,uuid:"42342B21-8018-48A3-B276-6BACE5A5397F",variableType:-4}
 */
var vPostalCode = null;
/**
 * @type {String}
 *
 * @properties={typeid:35,uuid:"11DB2E1F-8E7C-489F-930D-AE199BFF2BC5"}
 */
var vAddress = '';
/**
 * @type {String}
 *
 * @properties={typeid:35,uuid:"47359F48-FB1B-4C89-8658-0B9A8C611BCC"}
 */
var vCity = '';
/**
 * @type {String}
 *
 * @properties={typeid:35,uuid:"94F16AD7-6E1A-41D2-B849-44D2EC413360"}
 */
var vCountry = '';
/**
 * Fired when the button is clicked.
 *
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"D9BF2F78-A725-4874-BCC5-E4F868D8FE4D"}
 */
function onSave(event) {

	if(vCustomerName)
	{
		var vNamePart = vCustomerName.length >= 4 ? vCustomerName.substr(0,4) : vCustomerName;
		var vContactPart = vContactName.length >= 2 ? vContactName.substr(0,2) : vContactName;
		var vRandomNumberPart = Math.floor(100+ Math.random() * 900);
		
		foundset.newRecord();
		foundset.customerid = vNamePart + vContactPart +vRandomNumberPart;
		foundset.companyname = vCustomerName;
		foundset.contactname = vContactName;
		foundset.phone = vPhone;
		foundset.address = vAddress;
		foundset.postalcode = vPostalCode;
		foundset.city = vCity;
		foundset.country = vCountry;
		databaseManager.saveData();
	}
	else
	{
		plugins.dialogs.showInfoDialog('Info','Please enter Customer Name')
	}
}

/**
 * Fired when the button is clicked.
 *
 * @param {JSEvent} event
 *
 * @properties={typeid:24,uuid:"5052EEEF-CD47-4E26-98D7-6042D7C7EA8F"}
 */
function onCancel(event) {

	var win = application.getActiveWindow();
	win.hide();
}
