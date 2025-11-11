document.addEventListener('DOMContentLoaded', () => {
    
    // ===========================================
    // SELECTORES GLOBALES
    // ===========================================
    
    // Header/Menú de Hamburguesa
    const menuToggle = document.querySelector('.header__menu-toggle');
    const navLista = document.querySelector('.header__lista');
    const navLinks = document.querySelectorAll('.header__link');
    
    // Formulario de Contacto
    const formulario = document.querySelector('.contacto__formulario');
    const botonEnvio = document.querySelector('.contacto__boton');

    // ===========================================
    // FUNCIÓN DE UTILIDAD
    // ===========================================

    const toggleMenu = () => {
        // Toggle de la clase principal para el CSS
        navLista.classList.toggle('activo'); 
        
        // Lógica para cambiar el ícono
        const icono = menuToggle.querySelector('i');
        const estaActivo = navLista.classList.contains('activo');
        
        if (estaActivo) {
            icono.classList.remove('fa-bars');
            icono.classList.add('fa-times'); // Muestra la 'X'
        } else {
            icono.classList.remove('fa-times');
            icono.classList.add('fa-bars'); // Muestra la hamburguesa
        }
    };

    // ===========================================
    // MENÚ DE HAMBURGUESA
    // ===========================================

    // Al hacer clic en el botón, usa la función unificada
    if (menuToggle && navLista) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    // Al hacer clic en un enlace, cierra el menú
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navLista.classList.contains('activo')) {
                    toggleMenu();
                }
            });
        });
    }

    // ===========================================
    // FORMULARIO DE CONTACTO
    // ===========================================
    
    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            botonEnvio.disabled = true;
            botonEnvio.textContent = 'Enviando...';
            
            const datos = new FormData(formulario);
            
            try {
                const respuesta = await fetch(formulario.action, {
                    method: formulario.method,
                    body: datos,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (respuesta.ok) {
                    formulario.innerHTML = `
                        <div style="text-align: center; padding: 40px; color: var(--color-primario);">
                            <h3>¡Mensaje Enviado!</h3>
                            <p>Gracias por contactarme. Te responderé lo antes posible.</p>
                        </div>
                    `;
                } else {
                    throw new Error('Hubo un error al enviar el formulario.');
                }
                
            } catch (error) {
                console.error(error);
                
                alert('Algo salió mal. Por favor, intenta de nuevo o contáctame por LinkedIn.');
                
                botonEnvio.disabled = false;
                botonEnvio.textContent = 'Enviar Mensaje';
            }
        });
    }
});