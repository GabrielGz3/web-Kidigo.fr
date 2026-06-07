const imagenes = document.querySelectorAll('.camp img');
const modal = document.getElementById('modal');
const cerrar = document.querySelector('.cerrar');

imagenes.forEach(img => {
    img.addEventListener('click', () => {
        // Asignar imagen
        document.getElementById('modal-img').src = img.src;
        
        // Cargar textos correspondientes desde el HTML
        document.getElementById('modal-nombre').textContent = img.dataset.nombre || 'Campera Deportiva';
        document.getElementById('modal-precio').textContent = img.dataset.precio || 'Consultar Precio';
        document.getElementById('modal-desc').textContent = img.dataset.desc || 'Sin descripción disponible por el momento.';

        // Mostrar ventana modal
        modal.classList.add('show');
    });
});

// Cerrar modal
function cerrarModal() {
    modal.classList.remove('show');
}

cerrar.addEventListener('click', cerrarModal);

// Cerrar al hacer clic afuera del recuadro blanco
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        cerrarModal();
    }
});

// Botón comprar
document.getElementById('comprar').addEventListener('click', () => {
    alert("Producto agregado al carrito 🛒");
});