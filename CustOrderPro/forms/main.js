
/**
 * Callback method for when form is shown.
 *
 * @param {Boolean} firstShow form is shown first time after load
 * @param {JSEvent} event the event that triggered the action
 *
 * @properties={typeid:24,uuid:"26B0E759-5746-49C3-BE3F-CA5A7DAC65A7"}
 */
 function onShow(firstShow, event) {
		
	if(firstShow){
		onMenuItemSelected("customerOrders",event);
	}
	
}

/**
 * TODO generated, please specify type and doc for the params
 * @param menuItemId
 * @param event
 *
 * @properties={typeid:24,uuid:"5E8F4913-7804-48D9-B27A-4904AA35B068"}
 */
function onMenuItemSelected(menuItemId, event) {
	
	/** @type {{data:{formName:String,filters:Array<{dataProvider:String, operator:String, value:*}>,pk:Number}}} */
	var item = elements.sidenav_2.getMenuItem(menuItemId);
	application.output(item.data.formName);
		
	if(item.data&& item.data.formName){
		
		//	add tab
		forms.bodyMain.setBodyTab(item.data.formName);
		
		//if(item.data.formName == 'CustomersOrders'){
			//navigate("dashboard", null);	
		//}
	}
}

/**
 * Callback method when form is (re)loaded.
 *
 * @param {JSEvent} event the event that triggered the action
 *
 * @properties={typeid:24,uuid:"F8437B47-6A1A-43DE-8600-049E7B3CE653"}
 */
function onLoad(event) {
	initNav();
}

/**
 * @properties={typeid:24,uuid:"046B09E3-0DD1-46DC-9B70-656875B75AC0"}
 */
function initNav()
{
	var vItems = [];
	
	vItems.push({
		id: 'dashboard',
		text: 'Dashboard',
		iconStyleClass: 'fas fa-user',
		data: {formName:'CustomersOrders'}	
	});
	vItems.push({
		id: 'customerOrders',
		text: 'CustomerOrders',
		iconStyleClass: 'fas fa-user',
		data: {formName:'CustomersOrders'}	
	});
	
	vItems.push({
		id: 'customers',
		text: 'Customers',
		iconStyleClass: 'fas fa-users',
		data: {formName: 'Customers_main'}
	})
	
	vItems.push({
		id: 'orders',
		text: 'Orders',
		iconStyleClass: 'fas fa-boxes-stacked',
		data: {formName: 'Orders'}
	})
	
	vItems.push({
		id: 'products',
		text: 'Products',
		iconStyleClass: 'fas fa-list',
		data: {formName: 'Products'}
	})
	
	vItems.push({
		id: 'settings',
		text: 'Settings',
		iconStyleClass: 'fas fa-gear',
		data: {}	
	});
	
	elements.sidenav_2.setRootMenuItems(vItems);
}
