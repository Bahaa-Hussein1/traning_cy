class LeavePage {
  goToLeavePage() {
    cy.get(`span.oxd-main-menu-item--name`).contains("Leave").click();
  }

  clickAddEntitlements() {
    cy.get(".oxd-topbar-body-nav").contains("Entitlements").click();
    cy.get("oxd-topbar-body-nav-tab-link").contains("Add Entitlements");
  }

  typeEmployeeHint(firstName: string) {
    cy.contains("Employee Name")
      .parent()
      .next()
      .find("input")
      .clear()
      .type(firstName);
  }

  typeEntitlementDuration() {
    cy.contains("Entitlement").parent().next().find("input").clear().type("22");
  }

  clickSave(index: number = 0) {
    cy.get(`button[type='submit']`).eq(index).click().contains("Save");
  }
}
export {LeavePage}
