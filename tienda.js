// Mostrar una alerta de edad al cargar la página
window.onload = function() {
    const esMayor = confirm("¿Eres mayor de edad? (Haz clic en Aceptar si lo eres)");
    if (esMayor) {
        alert("¡Bienvenido a nuestra tienda de ropa!");
    } else {
        alert("¡Recuerda que debes tener la supervisión de un adulto para realizar compras!");
    }
};

// Obtenemos todos los elementos con la clase "producto"
const productos = document.querySelectorAll('.producto');

// Definimos un objeto con los precios de cada camisa
const precios = {
    camisa1: "25.00€",
    camisa2: "35.50€",
    camisa3: "40.00€"
};

// Iteramos sobre cada producto y le añadimos un evento de clic
productos.forEach(producto => {
    producto.addEventListener('click', () => {
        // Obtenemos el ID del producto
        const idProducto = producto.id;
        // Obtenemos el precio del objeto "precios" usando el ID
        const precio = precios[idProducto];
        
        if (precio) {
            alert(`El precio de esta camisa es: ${precio}`);
        } else {
            alert("Precio no disponible.");
        }
    });
});