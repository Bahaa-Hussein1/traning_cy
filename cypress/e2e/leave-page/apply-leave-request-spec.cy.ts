import { LeavePage } from "../../../POM/leave-page";
import APIsHelper from "../../support/helpers/apis-helper";
import PIMPageHelper from "../../support/helpers/pim-page-helper";
import { IEmployeeInfo } from "../../support/types/employee";

const PIMHelper = new PIMPageHelper();
const leavePage = new LeavePage();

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

    PIMHelper.createEmployee(employeeInfo).then((response) => {
      const empNumber = response.body.data.empNumber.toString();
      employeeIds.push(Number(empNumber));
      createdEmployeesMap[empNumber] = response.body.data;

      PIMHelper.createUserViaAPI(employeeInfo, empNumber).then(
        ({ credentials }) => {
          credentialsList.push({
            username: credentials.username,
            password: credentials.password,
          });
        }
      );
    });
  });

  it("User apply for a leave and admin approve it", () => {
    cy.logout();
    APIsHelper.interceptPostFeeds("getBuzzFeed");
    cy.loginToOrangeHRM(
      credentialsList[0].username,
      credentialsList[0].password
    );
    cy.wait("@getBuzzFeed");

    leavePage.goToLeavePage();
    leavePage.clickAddEntitlements();
    leavePage.typeEmployeeHint(employeeInfo.firstName);

    // leavePage.typeEntitlementDuration();
    // leavePage.clickSave();

    // cy.logout();
    // cy.loginToOrangeHRM();
  });
});
