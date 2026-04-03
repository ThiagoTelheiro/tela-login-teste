//Simulação de um banco de dados com uma lista de objetos
const usuarios = [
  {
    nome: "Thiago",
    email: "thiago@email.com",
    senha: "th123456",
  },
  {
    nome: "João",
    email: "joao@email.com",
    senha: "j123456",
  },
  {
    nome: "Maria",
    email: "maria@email.com",
    senha: "ma123456",
  },
];

function logar() {
  const email = document.querySelector("#email").value;
  const senha = document.querySelector("#senha").value;
  const termoDeUso = document.querySelector("#termoDeUso").checked;

  if (email === "") {
    alert("O campo email é obrigatorio!");
    return;
  } else if (senha === "") {
    alert("O campo senha é obrigatorio");
    return;
  } else if (termoDeUso === false) {
    alert("Você deve aceitar com os termos de uso para logar!");
    return;
  }

  let usuarioEncontrado = usuarios.find((item) => {
    return item.email === email && item.senha === senha;
  });

  if (usuarioEncontrado) {
    //alert("Login realizado com sucesso!");
    window.location.href = "../home.html";
  } else {
    alert("E-mail ou senha estão incorretos!");
  }
}
