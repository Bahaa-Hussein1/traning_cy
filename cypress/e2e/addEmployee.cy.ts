/// <reference types="cypress" />

import addEmployeeActions from "../../POM/Actions.cy";

const addEmployeeAction =new addEmployeeActions();


describe('login Functionality', () => {

    before(()=>{
        cy.loginToOrangeHRM()
    })

    it('validate that the user can be add employee successfully', () => {

        addEmployeeAction.choosePIMoption()
        addEmployeeAction.chooseAddEmployeeOption()
        addEmployeeAction.typesFirstName("BAHAA")
        addEmployeeAction.typesMiddleName("HAITHAM")
        addEmployeeAction.typesLastName("HUSSEIN")
        addEmployeeAction.typesEmployeeId("122202558")
        addEmployeeAction.clickOnCreateLoginDetailsButton()
        addEmployeeAction.typesUsername("bhahuss12")
        addEmployeeAction.typesPassword("bha@123OO")
        addEmployeeAction.typesConfirmPassword("bha@123OO")
        addEmployeeAction.clicksOnSaveButton()
     
    });
    
});