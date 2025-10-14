import addEmployeeActions from "../../POM/Actions.cy";

const addEmployeeAction = new addEmployeeActions();

describe("login Functionality", () => {
  let employeeMockData, employeeInfo;

  before(() => {
    cy.fixture("employee-page-mock").then((addEmployeeData) => {
      employeeMockData = addEmployeeData;
    });
  });

  beforeEach(() => {
    cy.loginToOrangeHRM();
    employeeInfo = {
      ...employeeMockData,
    };
  });

  it("validate that the user can be add employee successfully", () => {
    addEmployeeAction.choosePIMoption();
    addEmployeeAction.chooseAddEmployeeOption();
    addEmployeeAction.fillEmployeeInfo(employeeInfo);
    addEmployeeAction.clicksOnSaveButton();
  });
});
