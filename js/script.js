const btnHonor = document.getElementById("btnHonor");
const indicadorHonor = document.getElementById("indicadorHonor");

btnHonor.addEventListener("click", () => {
    indicadorHonor.classList.toggle("honor__indicador--bueno");
});