const textoInput = document.getElementById("texto");
const calcularButton = document.getElementById("calcular");
const borrarButton = document.getElementById("borrar");

const palabrasResultado = document.getElementById("palabras");
const caracteresResultado = document.getElementById("caracteres");

calcularButton.addEventListener("click", () => {
    const texto = textoInput.value;

    const caracteres = texto.length;

    const palabras = texto.trim() === ""
        ? 0
        : texto.trim().split(/\s+/).length;

    palabrasResultado.textContent = palabras;
    caracteresResultado.textContent = caracteres;
});

borrarButton.addEventListener("click", () => {
    textoInput.value = "";
    palabrasResultado.textContent = "0";
    caracteresResultado.textContent = "0";
});