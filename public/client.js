const socket = io();

const form = document.getElementById("formulario");
const input = document.getElementById("input");
const mensajes = document.getElementById("mensajes");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    if (input.value) {
        socket.emit("mensaje", input.value);
        input.value = "";
    }
});

socket.on("mensaje", function(data) {
    const item = document.createElement("li");
    item.textContent = data;
    mensajes.appendChild(item);
    mensajes.scrollTop = mensajes.scrollHeight;
});
