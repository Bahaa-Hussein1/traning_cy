import addEmployeeActions from "../../POM/actions";

const addEmployeeAction = new addEmployeeActions();
 
 beforeEach(() => {
    cy.loginToOrangeHRM();
    addEmployeeAction.choosePIMoption()
    addEmployeeAction.chooseAddEmployeeOption()
  });

describe('check api', () => {

    it('add 5 employees by api using for...of loop', () => {

        // array
        const employeesPayloads = [
            { "employeeId": "97989", "firstName": "BOOM_A", "middleName": "Hyth", "lastName": "Hsin_A" },
            { "employeeId": "97990", "firstName": "BOOM_B", "middleName": "Hyth", "lastName": "Hsin_B" },
            { "employeeId": "97991", "firstName": "BOOM_C", "middleName": "Hyth", "lastName": "Hsin_C" },
            { "employeeId": "97992", "firstName": "BOOM_D", "middleName": "Hyth", "lastName": "Hsin_D" },
            { "employeeId": "97993", "firstName": "BOOM_E", "middleName": "Hyth", "lastName": "Hsin_E" }
        ];

        // for loop

        for (let i = 0; i < employeesPayloads.length; i++) {
            const payload = employeesPayloads[i];

            cy.request({method: "POST",url: "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees",body: payload }).then((response) => {
                 expect(response.status).to.be.oneOf([200, 201]); 
            });
        }
    });
});