document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const tipoUsuario = document.getElementById('tipo_usuario');
    const documento = document.getElementById('documento');
    const password = document.getElementById('password');

    // Cambiar placeholder según tipo de usuario
    tipoUsuario.addEventListener('change', function() {
        const tipo = this.value;
        
        switch(tipo) {
            case 'estudiante':
                documento.placeholder = 'Número de matrícula o documento';
                break;
            case 'profesor':
                documento.placeholder = 'Número de identificación del profesor';
                break;
            case 'administrador':
                documento.placeholder = 'Usuario administrativo';
                break;
            default:
                documento.placeholder = 'Ingresa tu número de documento';
        }
    });

    // Validación del formulario
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Limpiar mensajes previos
        const mensajeAnterior = document.querySelector('.mensaje');
        if (mensajeAnterior) {
            mensajeAnterior.remove();
        }

        // Validar campos
        if (!tipoUsuario.value) {
            mostrarMensaje('error', 'Por favor selecciona tu tipo de usuario');
            tipoUsuario.focus();
            return;
        }

        if (!documento.value.trim()) {
            mostrarMensaje('error', 'Por favor ingresa tu número de documento');
            documento.focus();
            return;
        }

        if (documento.value.trim().length < 5) {
            mostrarMensaje('error', 'El documento debe tener al menos 5 caracteres');
            documento.focus();
            return;
        }

        if (!password.value) {
            mostrarMensaje('error', 'Por favor ingresa tu contraseña');
            password.focus();
            return;
        }

        if (password.value.length < 6) {
            mostrarMensaje('error', 'La contraseña debe tener al menos 6 caracteres');
            password.focus();
            return;
        }

        // Si todo está bien, enviar el formulario
        mostrarMensaje('exito', 'Validando datos, por favor espera...');
        
        // Deshabilitar el botón para evitar doble envío
        const btnSubmit = loginForm.querySelector('button[type="submit"]');
        btnSubmit.disabled = true;
        btnSubmit.textContent = 'Ingresando...';
        
        // Enviar el formulario después de 1 segundo
        setTimeout(() => {
            loginForm.submit();
        }, 1000);
    });

    // Función para mostrar mensajes
    function mostrarMensaje(tipo, texto) {
        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje  ${tipo}';
        mensaje.textContent = texto;
        
        loginForm.insertBefore(mensaje, loginForm.firstChild);
        
        // Auto-ocultar después de 5 segundos (solo si es error)
        if (tipo === 'error') {
            setTimeout(() => {
                mensaje.style.opacity = '0';
                mensaje.style.transition = 'opacity 0.5s';
                setTimeout(() => mensaje.remove(), 500);
            }, 5000);
        }
    }

    // Animación de entrada en los inputs
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Recordar datos (localStorage)
    const recordarCheckbox = document.getElementById('recordar');
    
    // Cargar datos guardados
    if (localStorage.getItem('recordarLogin') === 'true') {
        recordarCheckbox.checked = true;
        documento.value = localStorage.getItem('documentoGuardado') || '';
        tipoUsuario.value = localStorage.getItem('tipoGuardado') || '';
        
        // Actualizar placeholder si hay tipo guardado
        if (tipoUsuario.value) {
            tipoUsuario.dispatchEvent(new Event('change'));
        }
    }

    // Guardar datos al cambiar checkbox
    recordarCheckbox.addEventListener('change', function() {
        if (!this.checked) {
            localStorage.removeItem('recordarLogin');
            localStorage.removeItem('documentoGuardado');
            localStorage.removeItem('tipoGuardado');
        }
    });

    // Guardar datos al hacer submit (si checkbox está marcado)
    loginForm.addEventListener('submit', function() {
        if (recordarCheckbox.checked) {
            localStorage.setItem('recordarLogin', 'true');
            localStorage.setItem('documentoGuardado', documento.value);
            localStorage.setItem('tipoGuardado', tipoUsuario.value);
        }
    });

    // Mostrar/ocultar contraseña (opcional - puedes agregar un botón)
    /*
    const togglePassword = document.createElement('span');
    togglePassword.textContent = '👁';
    togglePassword.style.cursor = 'pointer';
    togglePassword.style.position = 'absolute';
    togglePassword.style.right = '12px';
    togglePassword.style.top = '50%';
    togglePassword.style.transform = 'translateY(-50%)';
    
    password.parentElement.style.position = 'relative';
    password.parentElement.appendChild(togglePassword);
    
    togglePassword.addEventListener('click', function() {
        const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
        password.setAttribute('type', type);
        this.textContent = type === 'password' ? '👁' : '🙈';
    });
    */
});

// Log para desarrollo
console.log('%c🔐 Sistema de Login Cargado', 'color: #2563eb; font-size: 14px; font-weight: bold;');