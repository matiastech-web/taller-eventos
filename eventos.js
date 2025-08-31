const boton = document.querySelector('button');
const div = document.getElementById('miDiv');

boton.addEventListener('click', function(event) {
    alert('Hola!');
    event.stopPropagation(); // evita que el click llegue al div
});

div.addEventListener('click', function() {
    alert('Hola! Soy el div');
});