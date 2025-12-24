sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"cicd/cicddemo/test/integration/pages/RequestsList",
	"cicd/cicddemo/test/integration/pages/RequestsObjectPage"
], function (JourneyRunner, RequestsList, RequestsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('cicd/cicddemo') + '/test/flp.html#app-preview',
        pages: {
			onTheRequestsList: RequestsList,
			onTheRequestsObjectPage: RequestsObjectPage
        },
        async: true
    });

    return runner;
});

