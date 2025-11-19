// cypress/e2e/spec.cy.js

describe('Edge Case Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('submits the form with one field empty and does not display a full name', () => {
    cy.get('#firstName').type('John');
    // FORCE CLICK KARO - CHAHE BUTTON DISABLED HO
    cy.get('button[type="submit"]').click({force: true});
    cy.get('[data-testid="full-name-display"]').should('not.exist');
  });

  it('submits the form with both fields empty and does not display a full name', () => {
    // FORCE CLICK KARO - CHAHE BUTTON DISABLED HO
    cy.get('button[type="submit"]').click({force: true});
    cy.get('[data-testid="full-name-display"]').should('not.exist');
  });

  it('tests various inputs including special characters and numbers', () => {
    cy.get('#firstName').type('John123!@#');
    cy.get('#lastName').type('Doe456$%^');
    cy.get('button[type="submit"]').should('not.be.disabled');
    cy.get('button[type="submit"]').click();
    cy.get('[data-testid="full-name-display"]').should('contain', 'Full Name: John123!@# Doe456$%^');
  });
});