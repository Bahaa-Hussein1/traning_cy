enum LABELS {
  EMPLOYEE_NAME = "Employee Name",
  LEAVE_TYPE = "Leave Type",
  ENTITLEMENT = "Entitlement"
}

enum BUTTONS {
  SAVE = "Save",
  CONFIRM = "Confirm",
  APPLY = "Apply",
  SEARCH = "Search",
  APPROVE = "Approve"
}

enum ENTITLEMENTS_TABS {
  ENTITLEMENTS = "Entitlements",
  ADD_ENTITLEMENTS = "Add Entitlements"
}

class LeavePage {

  private SELECTORS = {
    leaveMenuItem: 'span.oxd-main-menu-item--name',
    topbarNav: '.oxd-topbar-body-nav',
    topbarTabLink: '.oxd-topbar-body-nav-tab-link',
    autoCompleteDropdown: '.oxd-autocomplete-dropdown',
    inputGroup: '.oxd-input-group',
    selectText: '.oxd-select-text',
    dropdown: '.oxd-select-dropdown',
    submitBtn: `button[type='submit']`,
    seconderyBtn: 'button.oxd-button--secondary',
    datePlaceholder: `input[placeholder='yyyy-dd-mm']`,
    closeIcon: '.--close',
    succsessBtn: 'button.oxd-button--label-success'
  }

  goToLeavePage() {
    cy.get(this.SELECTORS.leaveMenuItem).contains("Leave").click();
  }

  clickAddEntitlements() {
    cy.get(this.SELECTORS.topbarNav).contains(ENTITLEMENTS_TABS.ENTITLEMENTS).click();
    cy.get(this.SELECTORS.topbarTabLink)
      .contains(ENTITLEMENTS_TABS.ADD_ENTITLEMENTS)
      .click();
  }

  typeEmployeeHint(firstName: string) {
    cy.contains(LABELS.EMPLOYEE_NAME)
      .parent()
      .next()
      .find("input")
      .clear()
      .type(firstName);
    cy.get(this.SELECTORS.autoCompleteDropdown).contains(firstName).click();
  }

  selectLeaveType(leaveType: string) {
    cy.contains(LABELS.LEAVE_TYPE)
      .parents(this.SELECTORS.inputGroup)
      .find(this.SELECTORS.selectText)
      .click();
    cy.get(this.SELECTORS.dropdown).contains(leaveType).click();
  }

  typeEntitlementDuration(duration: string) {
    cy.contains("label", LABELS.ENTITLEMENT)
      .closest(this.SELECTORS.inputGroup)
      .find("input")
      .clear()
      .type(duration);
  }

  clickSave(index: number = 0) {
    cy.get(this.SELECTORS.submitBtn).eq(index).contains(BUTTONS.SAVE).click();
  }

  clickConfirm(index: number = 0) {
    cy.contains(this.SELECTORS.seconderyBtn, BUTTONS.CONFIRM)
      .should("be.visible")
      .click();
  }

  clickApply() {
    cy.get(this.SELECTORS.topbarNav).contains(BUTTONS.APPLY).click();
  }

  selectFromDate(date: string) {
    cy.get(this.SELECTORS.datePlaceholder).eq(0).should('be.visible').clear().type(date)
    cy.get(this.SELECTORS.closeIcon).should('be.visible').click()
  }

  clickApplyForm() {
    cy.get(this.SELECTORS.submitBtn).eq(0).contains(BUTTONS.APPLY).click();
  }

  clickSearch() {
    cy.get(this.SELECTORS.submitBtn).eq(0).contains(BUTTONS.SEARCH).click();
  }

  approveLeaveRequest() {
    cy.contains(this.SELECTORS.succsessBtn, BUTTONS.APPROVE).click();
  }
}

export { LeavePage };
