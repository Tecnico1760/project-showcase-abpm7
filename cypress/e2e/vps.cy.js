// cypress/e2e/vps.cy.js
describe('VPS - Vue Product Showcase', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
  })

  it('muestra la animación de intro y el formulario de login', () => {
    // Esperar que aparezca el login
    cy.get('.login-card', { timeout: 8000 }).should('be.visible')
    cy.get('.login-card-title').should('contain', 'Iniciar Sesión')
  })

  it('muestra error con credenciales incorrectas', () => {
    cy.get('.login-card', { timeout: 8000 }).should('be.visible')
    cy.get('input[type="email"]').type('incorrecto@test.com')
    cy.get('input[type="password"]').type('wrongpass')
    cy.get('.login-btn').click()
    cy.get('.login-error', { timeout: 3000 }).should('be.visible')
    cy.get('body').should('have.css', 'background-color')
  })

  it('permite login correcto y muestra el catálogo', () => {
    cy.get('.login-card', { timeout: 8000 }).should('be.visible')
    cy.get('input[type="email"]').type('admin@vps.com')
    cy.get('input[type="password"]').type('vps2024')
    cy.get('.login-btn').click()
    cy.url({ timeout: 4000 }).should('include', '/catalog')
    cy.get('.hero-title').should('contain', 'VPS Collection')
  })

  it('filtra productos por categoría', () => {
    cy.get('.login-card', { timeout: 8000 }).should('be.visible')
    cy.get('input[type="email"]').type('admin@vps.com')
    cy.get('input[type="password"]').type('vps2024')
    cy.get('.login-btn').click()
    cy.get('.cat-btn', { timeout: 5000 }).contains('Amplificadores').click()
    cy.get('.product-card').each($card => {
      cy.wrap($card).find('.badge-category').should('contain', 'Amplificadores')
    })
  })

  it('agrega un producto al carrito', () => {
    cy.get('.login-card', { timeout: 8000 }).should('be.visible')
    cy.get('input[type="email"]').type('admin@vps.com')
    cy.get('input[type="password"]').type('vps2024')
    cy.get('.login-btn').click()
    cy.get('.add-cart-btn', { timeout: 5000 }).first().click()
    cy.get('.cart-drawer', { timeout: 2000 }).should('be.visible')
    cy.get('.cart-item').should('have.length.greaterThan', 0)
  })
})
