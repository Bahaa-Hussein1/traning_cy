class addEmployeeActions {
  choosePIMoption() {
    cy.get("span.oxd-main-menu-item--name").contains("PIM").click();
  }

  chooseAddEmployeeOption() {
    cy.get(".oxd-topbar-body-nav-tab").eq(2).click();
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
    cy.get(".orangehrm-firstname").type(firstName);
  }

  typesMiddleName(middleName: string) {
    cy.get(".orangehrm-middlename").type(middleName);
  }

  typesLastName(lastName: string) {
    cy.get(".orangehrm-lastname").type(lastName);
  }

  typesEmployeeId(id: string) {
    cy.contains("Employee Id").parent().next().find("input").clear().type(id);
  }

  clickOnCreateLoginDetailsButton() {
    cy.get(".oxd-switch-input").click();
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
    cy.get(".oxd-button").last().click();
  }
}
export default addEmployeeActions;
