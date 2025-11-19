// cypress/e2e/nameForm.cy.js

describe('Edge Case Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('submits the form with one field empty and does not display a full name', () => {
    cy.get('#firstName').type('John');
    cy.get('button[type="submit"]').should('be.disabled');
    cy.get('[data-testid="full-name-display"]').should('not.exist');
  });

  it('submits the form with both fields empty and does not display a full name', () => {
    cy.get('button[type="submit"]').should('be.disabled');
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