class addEmployeeActions {

    choosePIMoption(){
        cy.get(".oxd-main-menu-item-wrapper").eq(1).click()
    }
    chooseAddEmployeeOption(){
        cy.get(".oxd-topbar-body-nav-tab").eq(2).click()
    }

    typesFirstNameInFirstNameInputFeild(firstName){
        cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(1).type(firstName)
        
    }
    typesMiddleNameInMiddletNameInputFeild(middleName){
        cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(2).type(middleName)
        
    }
    typesLastNameInLastNameInputFeild(lastName){
        cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(3).type(lastName)
        
    }
    typesEmployeeIdInEmployeeIdInputFeild(id){
        cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(4).clear().type(id)
    }

    clickOnCreateLoginDetailsButton(){
        cy.get(".oxd-switch-input").click()
    }

     typesUsernameInUsernameInputFeild(userName){
       cy.get(".oxd-input.oxd-input--active").eq(5).type(userName)
        
    }
     typesPasswordInPasswordInputFeild(password){
        cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(8).type(password)
        
    }
     typesConfirmPasswordInConfirmPasswordInputFeild(confirmPassword){
       cy.get(".oxd-input-group.oxd-input-field-bottom-space").eq(9).type(confirmPassword)
    }

    clicksOnSaveButton(){
        cy.get(".oxd-button").last().click()
    }
}
export default addEmployeeActions;