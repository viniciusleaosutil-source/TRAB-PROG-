function celsiusParaFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

function fahrenheitParaCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

function converter() {
  const tipo = document.getElementById("tipoConversao").value;
  const valor = parseFloat(document.getElementById("valorTemperatura").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(valor)) {
    resultadoDiv.textContent = "Por favor, digite um número válido.";
    resultadoDiv.style.color = "red";
    return;
  }

  let resultado;

  if (tipo === "CtoF") {
    resultado = `${valor}°C = ${celsiusParaFahrenheit(valor).toFixed(2)}°F`;
  } else {
    resultado = `${valor}°F = ${fahrenheitParaCelsius(valor).toFixed(2)}°C`;
  }

  resultadoDiv.textContent = resultado;
  resultadoDiv.style.color = "#222";
}
