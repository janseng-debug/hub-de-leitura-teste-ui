describe("Funcionalidade: Contato", () => {

  beforeEach (() => {
    cy.visit('index.html')
  });

  it("Deve preencher formulário de contato com sucesso", () => {
    cy.get('#name').type('Jansen Guanabara')
    cy.get('#email').type('janseng@gmail.com')
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('Mensagem de teste')
    cy.get('#btn-submit').click() 
    //resultado esperado
    cy.contains('Contato enviado com sucesso!').should('exist')
  });
 

  it("Deve validar mensagem  de erro ao enviar sem preencher nome", () => {
    cy.get('#name').clear()
    cy.get('#email').type('janseng@gmail.com')
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('Mensagem de teste')
    cy.get('#btn-submit').click() 
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome.')
  });

  it("Deve validar mensagem  de erro ao enviar sem preencher e-mail", () => {
    cy.get('#name').type('Jansen Guanabara')
    cy.get('#email').clear()
    cy.get('#subject').select('Parcerias')
    cy.get('#message').type('Mensagem de teste')
    cy.get('#btn-submit').click() 
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.')
  });
  it("Deve validar mensagem  de erro ao enviar sem selecionar o assunto", () => {
    cy.get('#name').type('Jansen Guanabara')
    cy.get('#email').type('janseng@gmail.com')
    //cy.get('#subject').select('Parcerias')
    cy.get('#message').type('Mensagem de teste')
    cy.get('#btn-submit').click() 
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto.')
  });
  it("Deve validar mensagem  de erro ao enviar sem preencher a mensagem", () => {
    cy.get('#name').type('Jansen Guanabara')
    cy.get('#email').type('janseng@gmail.com')
    cy.get('#subject').select('Parcerias')
    //cy.get('#message').clear()
    cy.get('#btn-submit').click() 
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.')
  });
});