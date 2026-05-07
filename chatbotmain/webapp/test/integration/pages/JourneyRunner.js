sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"chatbotmain/test/integration/pages/ZI_CHATBOT_NHMain"
], function (JourneyRunner, ZI_CHATBOT_NHMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('chatbotmain') + '/test/flp.html#app-preview',
        pages: {
			onTheZI_CHATBOT_NHMain: ZI_CHATBOT_NHMain
        },
        async: true
    });

    return runner;
});

