describe('Cadastro de cliente - ESIG', () => {
  it('cadastrar cliente com sucesso', () => {
    cy.visit('https://www.grocerycrud.com/v1.x/demo/my_boss_is_in_a_hurry/bootstrap')

    // Selecionar o tema Bootstrap V4
    cy.get('#switch-version-select').select('Bootstrap V4 Theme')

    // Aguardar recarregar a página com o tema selecionado
    cy.wait(1000)

    // Clicar no botão "Add Record"
    cy.get('a.btn.btn-default.btn-outline-dark').contains('Add Record').click()

    // Preencher o formulário com os dados do cliente
    cy.get('#field-customerName').type('Teste ESIG')
    cy.get('#field-contactLastName').type('Teste')
    cy.get('#field-contactFirstName').type('Pedro')
    cy.get('#field-phone').type('84 9999-9999')
    cy.get('#field-addressLine1').type('R. da Bronzita, 2002')
    cy.get('#field-addressLine2').type('Lagoa Nova')
    cy.get('#field-city').type('Natal')
    cy.get('#field-state').type('RN')
    cy.get('#field-postalCode').type('59000-000')
    cy.get('#field-country').type('Brasil')
    cy.get('#field-salesRepEmployeeNumber').type('Fixter')
    cy.get('#field-creditLimit').type('200')

    // Clicar no botão de salvar
    cy.get('#form-button-save').click()

    // Validar a mensagem de sucesso
    cy.get('#report-success', { timeout: 10000 }) 
  .should('be.visible')
  .and('contain.text', 'Your data has been successfully stored into the database.')

  })
})
