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

  if (email === "teste@gmail.com" && senha === "12345678") {
    alert("Login realizado com sucesso!");
  } else {
    alert("E-mail ou senha estão incorretos!");
  }
}
