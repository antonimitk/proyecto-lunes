// ============================================================================
// PROYECTO COLABORATIVO - JAVASCRIPT COMPLETO
// ============================================================================

// ===== ESPERAR A QUE CARGUE TODO EL HTML =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Página cargada correctamente');
    inicializarAplicacion();
    inicializarFooter();
});


// ============================================================================
// FUNCIÓN PRINCIPAL DE INICIALIZACIÓN
// ============================================================================
function inicializarAplicacion() {
    configurarBotones();
    configurarNavegacion();
    agregarAnimacionesScroll();
    agregarContadorVisitas();
    agregarReloj();
    configurarTeclado();
}


// ============================================================================
// FOOTER: AÑO DINÁMICO Y BOTÓN VOLVER ARRIBA
// ============================================================================
function inicializarFooter() {
    // Año automático
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
        console.log('📅 Año actualizado:', new Date().getFullYear());
    }

    // Volver arriba con smooth scroll
    const backBtn = document.getElementById('back-to-top');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // Mostrar/ocultar botón según scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backBtn.style.display = 'flex';
                backBtn.style.opacity = '1';
            } else {
                backBtn.style.opacity = '0';
                setTimeout(() => {
                    if (window.pageYOffset <= 300) {
                        backBtn.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        console.log('⬆️ Botón "Volver arriba" configurado');
    }
}


// ============================================================================
// FUNCIONALIDAD DE LOS BOTONES "VER MÁS"
// ============================================================================

// Información detallada de cada tarjeta
const informacionTarjetas = {
    1: {
        titulo: "Desarrollo Web Profesional",
        descripcion: "Creamos sitios web modernos, responsivos y optimizados para SEO. Utilizamos tecnologías como HTML5, CSS3, JavaScript, React y más.",
        detalles: [
            "✓ Diseño responsive",
            "✓ Optimización SEO",
            "✓ Carga rápida",
            "✓ Compatibilidad con todos los navegadores"
        ]
    },
    2: {
        titulo: "Diseño UX/UI Creativo",
        descripcion: "Diseñamos experiencias de usuario intuitivas y atractivas visualmente. Nuestro enfoque se centra en la usabilidad y la estética.",
        detalles: [
            "✓ Investigación de usuarios",
            "✓ Wireframes y prototipos",
            "✓ Diseño visual moderno",
            "✓ Testing de usabilidad"
        ]
    },
    3: {
        titulo: "Marketing Digital Efectivo",
        descripcion: "Estrategias de marketing digital para aumentar tu presencia online y generar más conversiones.",
        detalles: [
            "✓ SEO y SEM",
            "✓ Redes sociales",
            "✓ Email marketing",
            "✓ Analítica web"
        ]
    }
};

function configurarBotones() {
    const botones = document.querySelectorAll('.card button');
    
    botones.forEach((boton, index) => {
        boton.addEventListener('click', function() {
            mostrarInformacion(index + 1);
        });
    });
}

function mostrarInformacion(numeroTarjeta) {
    const info = informacionTarjetas[numeroTarjeta];
    
    if (!info) {
        alert('Información no disponible');
        return;
    }
    
    // Crear modal personalizado
    crearModal(info);
}

// Función alternativa simple (la que tenías originalmente)
function mostrarMensaje() {
    alert('¡Gracias por tu interés! \n\nEn breve te contactaremos con más información.');
}


// ============================================================================
// SISTEMA DE MODAL PERSONALIZADO
// ============================================================================

function crearModal(info) {
    // Verificar si ya existe un modal
    let modalExistente = document.getElementById('modal-personalizado');
    if (modalExistente) {
        modalExistente.remove();
    }
    
    // Crear elementos del modal
    const modal = document.createElement('div');
    modal.id = 'modal-personalizado';
    modal.className = 'modal-overlay';
    
    modal.innerHTML = `
        <div class="modal-contenido">
            <button class="modal-cerrar" onclick="cerrarModal()">&times;</button>
            <h2 class="modal-titulo">${info.titulo}</h2>
            <p class="modal-descripcion">${info.descripcion}</p>
            <div class="modal-detalles">
                <h3>Características:</h3>
                <ul>
                    ${info.detalles.map(detalle => `<li>${detalle}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-botones">
                <button onclick="solicitarCotizacion()" class="btn-cotizar">Solicitar Cotización</button>
                <button onclick="cerrarModal()" class="btn-cancelar">Cerrar</button>
            </div>
        </div>
    `;
    
    // Agregar al body
    document.body.appendChild(modal);
    
    // Agregar estilos del modal dinámicamente
    agregarEstilosModal();
    
    // Mostrar modal con animación
    setTimeout(() => {
        modal.classList.add('modal-visible');
    }, 10);
    
    // Cerrar con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            cerrarModal();
        }
    });
    
    // Cerrar al hacer click fuera del modal
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cerrarModal();
        }
    });
}

function cerrarModal() {
    const modal = document.getElementById('modal-personalizado');
    if (modal) {
        modal.classList.remove('modal-visible');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function solicitarCotizacion() {
    alert('¡Excelente! 🎉\n\nUn asesor se contactará contigo en las próximas 24 horas.\n\nGracias por confiar en nosotros.');
    cerrarModal();
}

function agregarEstilosModal() {
    // Verificar si ya existen los estilos
    if (document.getElementById('estilos-modal')) return;
    
    const estilos = document.createElement('style');
    estilos.id = 'estilos-modal';
    estilos.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal-visible {
            opacity: 1;
        }
        
        .modal-contenido {
            background: white;
            padding: 2.5rem;
            border-radius: 1rem;
            max-width: 500px;
            width: 90%;
            position: relative;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        
        .modal-visible .modal-contenido {
            transform: scale(1);
        }
        
        .modal-cerrar {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #6b7280;
            width: 35px;
            height: 35px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s ease;
        }
        
        .modal-cerrar:hover {
            background-color: #f3f4f6;
            color: #1f2937;
            transform: rotate(90deg);
        }
        
        .modal-titulo {
            color: #1f2937;
            margin-bottom: 1rem;
            font-size: 1.75rem;
            font-weight: 700;
        }
        
        .modal-descripcion {
            color: #6b7280;
            line-height: 1.7;
            margin-bottom: 1.5rem;
        }
        
        .modal-detalles h3 {
            color: #374151;
            font-size: 1.1rem;
            margin-bottom: 0.75rem;
        }
        
        .modal-detalles ul {
            list-style: none;
            padding-left: 0;
        }
        
        .modal-detalles li {
            padding: 0.5rem 0;
            color: #4b5563;
            font-size: 0.95rem;
        }
        
        .modal-botones {
            display: flex;
            gap: 1rem;
            margin-top: 2rem;
        }
        
        .btn-cotizar {
            flex: 1;
            background: linear-gradient(135deg, #2563eb, #1e40af);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            transition: transform 0.2s ease;
        }
        
        .btn-cotizar:hover {
            transform: translateY(-2px);
        }
        
        .btn-cancelar {
            flex: 1;
            background: #e5e7eb;
            color: #374151;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.2s ease;
        }
        
        .btn-cancelar:hover {
            background: #d1d5db;
        }
        
        @media (max-width: 480px) {
            .modal-contenido {
                padding: 1.5rem;
            }
            
            .modal-botones {
                flex-direction: column;
            }
        }
    `;
    
    document.head.appendChild(estilos);
}


// ============================================================================
// NAVEGACIÓN SUAVE Y EFECTOS DEL MENÚ
// ============================================================================

function configurarNavegacion() {
    const enlaces = document.querySelectorAll('header nav a');
    
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            // Si es un enlace con #, hacer scroll suave
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                // Agregar efecto visual al link
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
                
                // Por ahora solo mostramos mensaje
                const seccion = this.textContent;
                mostrarNotificacion(`Navegando a: ${seccion}`);
            }
        });
    });
}


// ============================================================================
// ANIMACIONES AL HACER SCROLL
// ============================================================================

function agregarAnimacionesScroll() {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('elemento-visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar todas las tarjetas
    const tarjetas = document.querySelectorAll('.card');
    tarjetas.forEach(tarjeta => {
        observador.observe(tarjeta);
    });
    
    // Agregar estilos para la animación
    const estilos = document.createElement('style');
    estilos.textContent = `
        .card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .elemento-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(estilos);
}


// ============================================================================
// CONTADOR DE VISITAS (localStorage)
// ============================================================================

function agregarContadorVisitas() {
    // Obtener visitas anteriores
    let visitas = localStorage.getItem('contadorVisitas') || 0;
    visitas = parseInt(visitas) + 1;
    
    // Guardar nuevo número
    localStorage.setItem('contadorVisitas', visitas);
    
    // Mostrar en consola
    console.log(`👥 Número de visitas: ${visitas}`);
    
    // Crear elemento visual (opcional)
    const contador = document.createElement('div');
    contador.id = 'contador-visitas';
    contador.innerHTML = `
        <small>Visitas: <strong>${visitas}</strong></small>
    `;
    contador.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        background: linear-gradient(135deg, #2563eb, #1e40af);
        color: white;
        padding: 10px 20px;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
        font-size: 0.9rem;
        z-index: 1000;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(contador);
    
    // Agregar animación
    const estilos = document.createElement('style');
    estilos.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(estilos);
}


// ============================================================================
// RELOJ EN TIEMPO REAL
// ============================================================================

function agregarReloj() {
    const reloj = document.createElement('div');
    reloj.id = 'reloj-tiempo-real';
    reloj.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.95);
        padding: 10px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        font-weight: 600;
        color: #1f2937;
        z-index: 1000;
        font-size: 0.9rem;
    `;
    
    document.body.appendChild(reloj);
    
    function actualizarReloj() {
        const ahora = new Date();
        const horas = String(ahora.getHours()).padStart(2, '0');
        const minutos = String(ahora.getMinutes()).padStart(2, '0');
        const segundos = String(ahora.getSeconds()).padStart(2, '0');
        
        reloj.textContent = `${horas}:${minutos}:${segundos}`;
    }
    
    actualizarReloj();
    setInterval(actualizarReloj, 1000);
}


// ============================================================================
// ATAJOS DE TECLADO
// ============================================================================

function configurarTeclado() {
    document.addEventListener('keydown', function(e) {
        // Ctrl + K = Abrir primera tarjeta
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            mostrarInformacion(1);
        }
        
        // Ctrl + M = Mostrar mensaje
        if (e.ctrlKey && e.key === 'm') {
            e.preventDefault();
            mostrarNotificacion('¡Atajo de teclado activado! 🎉');
        }
    });
    
    console.log('⌨️ Atajos disponibles: Ctrl+K (abrir modal), Ctrl+M (mensaje)');
}


// ============================================================================
// SISTEMA DE NOTIFICACIONES
// ============================================================================

function mostrarNotificacion(mensaje, tipo = 'info') {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    
    const colores = {
        info: 'linear-gradient(135deg, #2563eb, #1e40af)',
        success: 'linear-gradient(135deg, #10b981, #059669)',
        warning: 'linear-gradient(135deg, #f59e0b, #d97706)',
        error: 'linear-gradient(135deg, #ef4444, #dc2626)'
    };
    
    notificacion.innerHTML = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${colores[tipo] || colores.info};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInDown 0.4s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notificacion);
    
    // Agregar animación
    if (!document.getElementById('notificacion-estilos')) {
        const estilos = document.createElement('style');
        estilos.id = 'notificacion-estilos';
        estilos.textContent = `
            @keyframes slideInDown {
                from {
                    transform: translateY(-100px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
        `;
        document.head.appendChild(estilos);
    }
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'fadeOut 0.4s ease';
        setTimeout(() => {
            notificacion.remove();
        }, 400);
    }, 3000);
}


// ============================================================================
// EFECTOS ADICIONALES PARA LAS TARJETAS
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    const tarjetas = document.querySelectorAll('.card');
    
    tarjetas.forEach(tarjeta => {
        // Efecto de inclinación suave al mover el mouse
        tarjeta.addEventListener('mousemove', function(e) {
            const rect = tarjeta.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            tarjeta.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        tarjeta.addEventListener('mouseleave', function() {
            tarjeta.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});


// ============================================================================
// FUNCIÓN DE DEPURACIÓN (Para desarrollo)
// ============================================================================

function mostrarEstadoAplicacion() {
    console.log('='.repeat(50));
    console.log('📊 ESTADO DE LA APLICACIÓN');
    console.log('='.repeat(50));
    console.log('✅ DOM Cargado:', document.readyState);
    console.log('🃏 Tarjetas encontradas:', document.querySelectorAll('.card').length);
    console.log('🔘 Botones encontrados:', document.querySelectorAll('.card button').length);
    console.log('👥 Visitas totales:', localStorage.getItem('contadorVisitas') || 0);
    console.log('📅 Año actual:', new Date().getFullYear());
    console.log('='.repeat(50));
}

// Ejecutar al cargar
window.addEventListener('load', function() {
    mostrarEstadoAplicacion();
    mostrarNotificacion('¡Bienvenido a la página! 👋', 'success');
});


// ============================================================================
// EXPORTAR FUNCIONES (Para uso global si es necesario)
// ============================================================================

// Hacer disponibles algunas funciones globalmente
window.mostrarMensaje = mostrarMensaje;
window.cerrarModal = cerrarModal;
window.solicitarCotizacion = solicitarCotizacion;


// ============================================================================
// CONSOLA DE BIENVENIDA
// ============================================================================

console.log('%c¡Proyecto Colaborativo Cargado! 🚀', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollador: TU NOMBRE', 'color: #10b981; font-size: 14px;');
console.log('%cSección: Contenido Principal', 'color: #8b5cf6; font-size: 14px;');
console.log('%c' + '='.repeat(50), 'color: #6b7280;');