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
        addEmployeeAction.typesFirstNameInFirstNameInputFeild("BAHAA")
        addEmployeeAction.typesMiddleNameInMiddletNameInputFeild("HAITHAM")
        addEmployeeAction.typesLastNameInLastNameInputFeild("HUSSEIN")
        addEmployeeAction.typesEmployeeIdInEmployeeIdInputFeild("122202558")
        addEmployeeAction.clickOnCreateLoginDetailsButton()
        addEmployeeAction.typesUsernameInUsernameInputFeild("bhahuss12")
        addEmployeeAction.typesPasswordInPasswordInputFeild("bha@123OO")
        addEmployeeAction.typesConfirmPasswordInConfirmPasswordInputFeild("bha@123OO")
        addEmployeeAction.clicksOnSaveButton()

        
    });
    
});