import addEmployeeActions from "../../../POM/actions";
import dataUtils from "../../support/dataUtils";

const addEmployeeAction = new addEmployeeActions();
const datautils = new dataUtils();
 
 beforeEach(() => {
    cy.loginToOrangeHRM();
    addEmployeeAction.choosePIMoption()
    addEmployeeAction.chooseAddEmployeeOption()
  });

describe('Add Employee Using API', () => {

    it('add 5 employees by api using for loop', () => {

            datautils.addEmployee() 

    });
});