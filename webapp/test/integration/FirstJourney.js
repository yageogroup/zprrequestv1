sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();
            Then.onTheZP_PRREQ_FORMList.iSeeThisPage();
        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZP_PRREQ_FORMList.onFilterBar().iExecuteSearch();
            
            Then.onTheZP_PRREQ_FORMList.onTable().iCheckRows();

            When.onTheZP_PRREQ_FORMList.onTable().iPressRow(0);
            Then.onTheZP_PRREQ_FORMObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});