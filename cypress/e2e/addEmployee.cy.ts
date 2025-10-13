/// <reference types="cypress" />

import addEmployeeActions from "../../POM/Actions.cy";

const addEmployeeAction = new addEmployeeActions();


describe('login Functionality', () => {

    before(() => {
        cy.loginToOrangeHRM()
    })

    it('validate that the user can be add employee successfully', () => {

        addEmployeeAction.choosePIMoption()
        addEmployeeAction.chooseAddEmployeeOption()
        addEmployeeAction.fillEmployeeInfo()
        addEmployeeAction.clicksOnSaveButton()


    });

});