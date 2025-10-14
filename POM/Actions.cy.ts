class addEmployeeActions {
  private LOCATORS = {
    menuItem: "span.oxd-main-menu-item--name",
    topbarNavTab: ".oxd-topbar-body-nav-tab",
    firstName: ".orangehrm-firstname",
    middleName: ".orangehrm-middlename",
    lastName: ".orangehrm-lastname",
    loginCheckbox: ".oxd-switch-input",
    saveButton: ".oxd-button",
  };

  choosePIMoption() {
    cy.get(this.LOCATORS.menuItem).contains("PIM").click();
  }

  chooseAddEmployeeOption() {
    cy.get(this.LOCATORS.topbarNavTab).eq(2).click();
  }

  fillEmployeeInfo() {
    this.typesFirstName("BAHAA");
    this.typesMiddleName("HAITHAM");
    this.typesLastName("HUSSEIN");
    this.typesEmployeeId("122202558");
    this.clickOnCreateLoginDetailsButton();
    this.typesUsername("bhahuss12");
    this.typesPassword("bha@123OO");
    this.typesConfirmPassword("bha@123OO");
  }

  typesFirstName(firstName: string) {
    cy.get(this.LOCATORS.firstName).type(firstName);
  }

  typesMiddleName(middleName: string) {
    cy.get(this.LOCATORS.middleName).type(middleName);
  }

  typesLastName(lastName: string) {
    cy.get(this.LOCATORS.lastName).type(lastName);
  }

  typesEmployeeId(id: string) {
    cy.contains("Employee Id").parent().next().find("input").clear().type(id);
  }

  clickOnCreateLoginDetailsButton() {
    cy.get(this.LOCATORS.loginCheckbox).click();
  }

  typesUsername(username: string) {
    cy.contains("Username")
      .parent()
      .next()
      .find("input")
      .clear()
      .type(username);
  }
  typesPassword(password: string) {
    cy.contains("Password")
      .parent()
      .next()
      .find("input")
      .clear()
      .type(password);
  }

  typesConfirmPassword(password: string) {
    cy.contains("Confirm Password")
      .parent()
      .next()
      .find("input")
      .clear()
      .type(password);
  }

  clicksOnSaveButton() {
    cy.get(this.LOCATORS.saveButton).last().click();
  }
}
export default addEmployeeActions;
