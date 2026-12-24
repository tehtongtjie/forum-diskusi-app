/**
 * Skenario pengujian alur login
 *
 * - Login spec
 *   - menampilkan halaman login dengan benar
 *   - tidak mengirim data ketika email masih kosong
 *   - menampilkan pesan error ketika email atau password salah
 *   - masuk ke halaman utama dan menampilkan nama pengguna ketika login berhasil
 */
const API_URL = 'https://forum-api.dicoding.dev/v1';
const user = {
  id: 'user-1',
  name: 'Budi',
  email: 'budi@mail.com',
  avatar: 'https://ui-avatars.com/api/?name=Budi',
};

// Jawaban API dibuat tiruan, supaya hasil tes tidak bergantung pada server Dicoding.
const createResponse = (data) => ({
  statusCode: 200,
  body: { status: 'success', message: 'ok', data },
});

describe('Login spec', () => {
  beforeEach(() => {
    cy.intercept('GET', `${API_URL}/threads`, createResponse({ threads: [] }));
    cy.intercept('GET', `${API_URL}/users`, createResponse({ users: [user] }));
    cy.visit('/login');
  });

  it('should display the login page correctly', () => {
    cy.get('#email').should('be.visible');
    cy.get('#password').should('be.visible');
    cy.get('button').contains('Masuk').should('be.visible');
  });

  it('should not send the form when the email is empty', () => {
    cy.intercept('POST', `${API_URL}/login`, cy.spy().as('loginRequest'));

    cy.get('#password').type('rahasia');
    cy.get('button').contains('Masuk').click();

    cy.get('#email:invalid').should('exist');
    cy.get('@loginRequest').should('not.have.been.called');
  });

  it('should display an error when the email or password is wrong', () => {
    cy.intercept('POST', `${API_URL}/login`, {
      statusCode: 401,
      body: { status: 'fail', message: 'email or password is wrong', data: {} },
    });

    cy.get('#email').type('budi@mail.com');
    cy.get('#password').type('password-salah');
    cy.get('button').contains('Masuk').click();

    cy.get('[role="alert"]').should('contain', 'email or password is wrong');
    cy.location('pathname').should('eq', '/login');
  });

  it('should display the homepage and user name when login succeeds', () => {
    cy.intercept('POST', `${API_URL}/login`, createResponse({ token: 'token-123' })).as('login');
    cy.intercept('GET', `${API_URL}/users/me`, createResponse({ user }));

    cy.get('#email').type('budi@mail.com');
    cy.get('#password').type('rahasia');
    cy.get('button').contains('Masuk').click();

    cy.wait('@login').its('request.body').should('deep.equal', {
      email: 'budi@mail.com',
      password: 'rahasia',
    });
    cy.location('pathname').should('eq', '/');
    cy.get('header').should('contain', 'Budi');
    cy.get('header').contains('button', 'Keluar').should('be.visible');
  });
});
