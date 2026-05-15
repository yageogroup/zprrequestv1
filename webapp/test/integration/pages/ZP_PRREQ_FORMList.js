sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zprrequestv1',
            componentId: 'ZP_PRREQ_FORMList',
            contextPath: '/ZP_PRREQ_FORM'
        },
        CustomPageDefinitions
    );
});