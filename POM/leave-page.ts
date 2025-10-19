class LeavePage {
  goToLeavePage() {
    cy.get(`span.oxd-main-menu-item--name`).contains("Leave").click();
  }
}
