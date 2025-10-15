
import addEmployeeActions from "../../../POM/actions";

const addEmployeeAction = new addEmployeeActions();

describe("login Functionality", () => {
  let employeeMockData, employeeInfo;

  before(() => {
    cy.fixture("employee-info-mock").then((addEmployeeData) => {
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
