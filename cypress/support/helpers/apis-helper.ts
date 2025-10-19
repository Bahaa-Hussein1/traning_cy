class APIsHelper {
  static interceptPostFeeds(aliasName: string) {
    return new Cypress.Promise((resolve) => {
      cy.intercept({
        url: `**/web/index.php/api/v2/buzz/feed***`,
        method: `GET`,
      })
        .as(aliasName)
        .then(resolve);
    });
  }
}
export default APIsHelper;
