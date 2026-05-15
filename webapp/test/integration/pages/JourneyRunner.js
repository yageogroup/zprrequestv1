sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zprrequestv1/test/integration/pages/ZP_PRREQ_FORMList",
	"zprrequestv1/test/integration/pages/ZP_PRREQ_FORMObjectPage",
	"zprrequestv1/test/integration/pages/ZP_PRREQ_ITEM_FORMObjectPage"
], function (JourneyRunner, ZP_PRREQ_FORMList, ZP_PRREQ_FORMObjectPage, ZP_PRREQ_ITEM_FORMObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zprrequestv1') + '/test/flp.html#app-preview',
        pages: {
			onTheZP_PRREQ_FORMList: ZP_PRREQ_FORMList,
			onTheZP_PRREQ_FORMObjectPage: ZP_PRREQ_FORMObjectPage,
			onTheZP_PRREQ_ITEM_FORMObjectPage: ZP_PRREQ_ITEM_FORMObjectPage
        },
        async: true
    });

    return runner;
});

