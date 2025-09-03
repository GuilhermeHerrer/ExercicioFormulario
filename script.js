const form = document.querySelector("#form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fields = [
    {
      id: "nome",
      label: "primeiro nome",
      validador: nameIsValid,
    },
    {
      id: "sobrenome",
      label: "sobrenome",
      validador: nameIsValid,
    },
    {
      id: "rg",
      label: "RG",
      validador: rgIsValid,
    },
    {
      id: "cpf",
      label: "CPF",
      validador: cpfIsValid,
    },
    {
      id: "email",
      label: "E-mail",
      validador: emailIsValid,
    },
    {
      id: "telefone",
      label: "Telefone",
      validador: telefoneIsValid,
    },
    {
      id: "logradouro_tipo",
      label: "logradouro",
      validador: selectIsValid,
    },
    {
      id: "endereco",
      label: "endereço",
      validador: nameIsValid,
    },
    {
      id: "complemento",
      label: "complemento",
      validador: complementoIsValid,
    },
    {
      id: "cidade",
      label: "cidade",
      validador: nameIsValid,
    },
    {
      id: "estado",
      label: "estado",
      validador: selectIsValid,
    },
    {
      id: "cep",
      label: "CEP",
      validador: cepIsValid,
    },
    {
      id: "escolaridade",
      label: "escolaridade",
      validador: radioIsValid,
      tipo: "radio",
    },
  ];
  console.log(fields);

  const iconeErro = '<i class="fa-solid fa-circle-exclamation"></i>';

  fields.forEach(function (field) {
    let inputValue;
    let inputBox;

    if (field.tipo === "radio") {
      const radios = document.querySelectorAll(`input[name="${field.id}"]`);
      inputValue = field.id;
      if (!radios.length) return; // nada pra validar
      inputBox = radios[0].closest(".input_box");
    } else {
      const input = document.getElementById(field.id);
      inputValue = input.value;
      inputBox = input.closest(".input_box");
    }

    const erroSpan = inputBox.querySelector(".erro");
    erroSpan.innerHTML = "";
    erroSpan.style.display = "none";

    inputBox.classList.remove("invalid");
    inputBox.classList.add("valid");

    const fieldValidador = field.validador(inputValue, field.label);
    if (!fieldValidador.isValid) {
      erroSpan.innerHTML = `${iconeErro} ${fieldValidador.errorMensagem}`;
      erroSpan.style.display = "block";
      inputBox.classList.add("invalid");
      inputBox.classList.remove("valid");
      return;
    }
  });
});

function isEmpty(value) {
  return value === "";
}

function nameIsValid(value, label) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };
  const min = 3;

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O ${label} é obrigatório`;
    return validador;
  }

  if (value.length < min) {
    validador.isValid = false;
    validador.errorMensagem = `Mínimo de ${min} caracteres`;
    return validador;
  }

  const regex = /[A-Za-z\s\u00C0-\u00FF]+$/u;

  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O campo deve conter apenas letras!";
  }

  return validador;
}

function dateIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "A data é obrigatória";
    return validador;
  }

  const year = new Date(value).getFullYear();
  if (year < 1920 || year > new Date().getFullYear()) {
    validador.isValid = false;
    validador.errorMensagem = "Data Inválida";
    return validador;
  }
  return validador;
}

function emailIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "O e-mail é obrigatório";
    return validador;
  }

  const regex = new RegExp(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/);
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = "Email inválido";
    return validador;
  }
  return validador;
}

function rgIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "o RG é obrigatório";
    return validador;
  }

  const regex = /^(\d{1,2})\.?(\d{3})\.?(\d{3})-?(\d|X|x)$/;
  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O RG deve conter ao menos : <br/>
      10 dígitos <br/>
      e apenas números. <br/>`;
    return validador;
  }
  return validador;
}

function cpfIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "o CPF é obrigatório";
    return validador;
  }

  const regex =
    /(^\d{3}\.\d{3}\.\d{3}-\d{2}$)|(^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$)/;

  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O CPF deve conter ao menos : <br/>
      11 dígitos e apenas números. <br/>`;
    return validador;
  }
  return validador;
}

function telefoneIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "o telefone é obrigatório";
    return validador;
  }

  const regex = /(^(\d{2})?[\s-]?(9\d{4}|\d{4})-?\d{4}$)/;

  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O telefone deve conter: <br/>
      DDD (opcional, 2 dígitos) <br/>
      Número com 8 ou 9 dígitos <br/>
      Apenas números, espaço ou hífen permitidos.`;
    return validador;
  }
  return validador;
}

function selectIsValid(value, label) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = `o ${label} é obrigatório`;
    return validador;
  }
  return validador;
}

function complementoIsValid(value, label) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };
  const min = 3;

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O ${label} é obrigatório`;
    return validador;
  }

  if (value.length < min) {
    validador.isValid = false;
    validador.errorMensagem = `Mínimo de ${min} caracteres`;
    return validador;
  }

  return validador;
}

function cepIsValid(value) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  if (isEmpty(value)) {
    validador.isValid = false;
    validador.errorMensagem = "o CEP é obrigatório";
    return validador;
  }

  const regex = /^\d{5}-?\d{3}$/;

  if (!regex.test(value)) {
    validador.isValid = false;
    validador.errorMensagem = `O CEP deve conter exatamente : <br/>
      8 dígitos (traço não obrigatório). <br/>`;
    return validador;
  }
  return validador;
}

function radioIsValid(name, label) {
  const validador = {
    isValid: true,
    errorMensagem: null,
  };

  const radios = document.querySelectorAll(`input[name="${name}"]`);
  const checked = Array.from(radios).some((radio) => radio.checked);

  if (!checked) {
    validador.isValid = false;
    validador.errorMensagem = `O campo ${label} é obrigatório`;
  }

  return validador;
}
