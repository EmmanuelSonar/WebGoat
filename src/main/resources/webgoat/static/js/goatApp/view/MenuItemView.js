define(['jquery',
	'underscore',
	'backbone',
	'goatApp/support/GoatUtils',
	'goatApp/view/MenuItemView'],
	function(
		$,
		_,
		Backbone,
		GoatUtils,
		MenuItemView) {

	return Backbone.View.extend({
		initialize: function(options) {
			options = options || {};
			this.items = options.items;
		},
		render: function() {
			var viewItems = [];
			for (var item of this.items) {
				var listItem = $('<li>',{text:item.name});
				//viewItems
				viewItems.push(listItem);
			}
			return viewItems;
		}

	});

});