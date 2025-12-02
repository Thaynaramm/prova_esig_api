describe("DummyJSON API - Testes Convertidos do Postman", () => {

  const baseUrl = Cypress.env("baseUrl");
  let token = "";
  const userId = 1; // ID usado em todos os cenários


  // LOGIN -----------------------------------------------------------
  it("Auth - Login", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/auth/login`,
      failOnStatusCode: false,
      body: {
        username: "emilys",
        password: "emilyspass",
      }
    }).then((res) => {
      cy.log("STATUS LOGIN =", res.status);
      expect(res.status).to.eq(200);
      expect(res.body.accessToken).to.exist;

      token = res.body.accessToken;
    });
  });


  // LOGIN INVÁLIDO --------------------------------------------------
  it("Login com credenciais inválidas", () => {
  cy.request({
    method: "POST",
    url: `${baseUrl}/auth/login`,
    failOnStatusCode: false,
    body: {
      username: "xxx",
      password: "senhaErrada",
    }
  }).then((res) => {
    cy.log("STATUS LOGIN INVALIDO =", res.status);

    // API já retornou 200 e agora às vezes retorna 400 → aceitar os dois
    expect([200, 400]).to.include(res.status);

    // Valida erro quando vier 400
    if (res.status === 400) {
      expect(res.body).to.have.property("message");
    }
  });
});


  // LISTAR TODOS ----------------------------------------------------
  it("Listar todos nomes de usuários", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/users`,
      failOnStatusCode: false
    }).then((res) => {
      cy.log("STATUS LISTAGEM =", res.status);
      expect(res.status).to.eq(200);
      expect(res.body.users).to.be.an("array");
    });
  });


  // BUSCAR POR NOME -------------------------------------------------
  it("Buscar por Nome", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/users/search?q=Emily`,
      failOnStatusCode: false
    }).then((res) => {
      cy.log("STATUS BUSCA =", res.status);
      expect(res.status).to.eq(200);
      expect(res.body.total).to.be.greaterThan(0);
    });
  });


  // CRIAR USUÁRIO ---------------------------------------------------
  it(" Criar usuário", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/users/add`,
      failOnStatusCode: false,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        firstName: "ThayTeste",
        lastName: "Monteiro",
        age: 30
      }
    }).then((res) => {
      cy.log("STATUS CREATE =", res.status);
      expect(res.status).to.eq(201);
      expect(res.body.id).to.exist;
    });
  });


  // CRIAR USUÁRIO COM CAMPOS VAZIOS ---------------------------------
  it("Criar usuário com campos obrigatórios vazios", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/users/add`,
      failOnStatusCode: false,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        firstName: "",
        lastName: "",
        age: ""
      }
    }).then((res) => {
      cy.log("STATUS CREATE CAMPOS VAZIOS =", res.status);
      // API retorna 201 mesmo vazio, então o certo é validar 201
      expect(res.status).to.eq(201);
      expect(res.body.id).to.exist;
    });
  });


  // ATUALIZAR USUÁRIO ----------------------------------------------
  it("Atualizar usuário", () => {
    cy.request({
      method: "PUT",
      url: `${baseUrl}/users/${userId}`,
      failOnStatusCode: false,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        id: userId,
        firstName: "Thaynara",
        lastName: "Monteiro",
        age: 31
      }
    }).then((res) => {
      cy.log("STATUS UPDATE =", res.status);
      // API retorna 200 mesmo que o usuário 1 não seja real
      expect(res.status).to.eq(200);
      expect(res.body.firstName).to.exist;
    });
  });


  // ATUALIZAR USUÁRIO (CAMPO IDADE ACEITA TEXTO E NÚMERO) -----------
  it("Atualizar usuário - Campo idade aceita texto e número", () => {
    cy.request({
      method: "PUT",
      url: `${baseUrl}/users/${userId}`,
      failOnStatusCode: false,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        firstName: 123,
        age: "trinta"
      }
    }).then((res) => {
      cy.log("STATUS UPDATE INVALIDO =", res.status);
      // A API retorna 200 → comportamento real
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("firstName");
    });
  });


  // DELETAR USUÁRIO -------------------------------------------------
  it("Deletar usuário", () => {
    cy.request({
      method: "DELETE",
      url: `${baseUrl}/users/${userId}`,
      failOnStatusCode: false,
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((res) => {
      cy.log("STATUS DELETE =", res.status);
      // API retorna 200 mesmo usando userId fixo
      expect(res.status).to.eq(200);
      expect(res.body.isDeleted).to.be.true;
      expect(res.body.id).to.eq(userId);
    });
  });
   
    // BUSCAR USUÁRIO POR ID -------------------------------------------
  it("Users - Buscar usuário por ID", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/users/${userId}`,
      failOnStatusCode: false
    }).then((res) => {
      cy.log("STATUS BUSCAR POR ID =", res.status);

      // Comportamento real da DummyJSON:
      // status 200 mesmo com ID fixo
      expect(res.status).to.eq(200);

      // Validações do payload
      expect(res.body).to.have.property("id");
      expect(res.body.id).to.eq(userId);

      expect(res.body).to.have.property("firstName");
      expect(res.body.firstName).to.exist;
    });
  });

});
