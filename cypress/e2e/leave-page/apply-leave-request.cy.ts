import { PIMPageHelper } from "../../support/helpers/pim-page-helper";

describe("Leave page test cases", () => {
  let employeeInfo, employeeMockData;
  let employeeIds: number[] = [];
  let credentialsList: { username: string; password: string }[] = [];
  let createdEmployeesMap: Record<string, IEmployeeInfo> = {};

  before(() => {
    cy.fixture("employee-page-mock").then((addEmployeeData) => {
      employeeMockData = addEmployeeData;
      employeeInfo = { ...employeeMockData };
    });
  });

  beforeEach(() => {
    employeeIds = [];
    cy.loginToOrangeHRM();

    PIMPageHelper.createEmployeeViaAPI(employeeInfo).then((response) => {
      const empNumber = response.body.data.empNumber.toString();
      employeeIds.push(Number(empNumber));
      createdEmployeesMap[empNumber] = response.body.data;

      PIMPageHelper.createUserViaAPI(employeeInfo, empNumber).then(
        ({ credentials }) => {
          credentialsList.push({
            username: credentials.username,
            password: credentials.password,
          });
        }
      );
    });
  });
});
