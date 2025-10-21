import { LeavePage } from "../../../POM/leave-page";
import APIsHelper from "../../support/helpers/apis-helper";
import PIMPageHelper from "../../support/helpers/pim-page-helper";
import { IEmployeeInfo } from "../../support/types/employee";

const PIMHelper = new PIMPageHelper();
const leavePage = new LeavePage();

describe("Leave page test cases", () => {
  let employeeInfo, employeeMockData;
  let employeeIds: number[] = [];
  let createdEmployeesMap: Record<string, IEmployeeInfo> = {};

  before(() => {
    cy.fixture("employee-info-mock").then((addEmployeeData) => {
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

      PIMHelper.createUserViaAPI(employeeInfo, empNumber);
    });
  });

  it("User apply for a leave and admin approve it", () => {
    leavePage.goToLeavePage();
    leavePage.clickAddEntitlements();
    leavePage.typeEmployeeHint(employeeInfo.firstName);
    leavePage.selectLeaveType();
    leavePage.typeEntitlementDuration();
    leavePage.clickSave();
    leavePage.clickConfirm();

    cy.logout();
    cy.loginToOrangeHRM(employeeInfo.username, employeeInfo.password);
    leavePage.goToLeavePage();
    leavePage.clickApply();
    leavePage.selectLeaveType();
    leavePage.selectFromDate()
    leavePage.clickApplyForm()

    cy.logout();
    cy.loginToOrangeHRM();
    leavePage.goToLeavePage();
    leavePage.typeEmployeeHint(employeeInfo.firstName);
    leavePage.clickSearch()
    leavePage.approveLeaveRequest();
  });
});
