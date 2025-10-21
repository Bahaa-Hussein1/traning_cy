import { IEmployeeInfo } from "../types/employee";

class PIMPageHelper {
  /**
   *
   * @param employeeData
   * @returns
   */
  createEmployee(employeeData) {
    return cy
      .request("POST", `/web/index.php/api/v2/pim/employees`, {
        firstName: employeeData.firstName,
        middleName: employeeData.middleName,
        lastName: employeeData.lastName,
        employeeId: employeeData.employeeId,
      })
      .then((response) => {
        return response;
      });
  }

  /**
   * add username and password for the employee
   * @param employeeData
   * @param {number} empNumber
   * @returns
   */
  createUserViaAPI(employeeData: IEmployeeInfo, empNumber: number) {
    return cy
      .request("POST", `/web/index.php/api/v2/admin/users`, {
        username: employeeData.username,
        password: employeeData.password,
        status: true,
        userRoleId: 2,
        empNumber,
      })
      .then((response) => {
        return {
          response,
        };
      });
  }

  deleteUsers(empNumbers: number[]) {
    return cy
      .request({
        method: "DELETE",
        url: `/web/index.php/api/v2/pim/employees`,
        body: { ids: empNumbers },
        headers: { "Content-Type": "application/json" },
      })
      .then((response) => {
        expect(response.status).to.eq(200);
        return response;
      });
  }
}
export default PIMPageHelper;
