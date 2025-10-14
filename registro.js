document.addEventListener('DOMContentLoaded', function() {
    const registroForm = document.getElementById('registroForm');
    const password = document.getElementById('password');
    const confirmarPassword = document.getElementById('confirmar_password');
    const tipoUsuario = document.getElementById('tipo_usuario');
    const documento = document.getElementById('documento');
    const email = document.getElementById('email');
    const imagenInput = document.getElementById('imagen');
    const terminosCheckbox = document.getElementById('terminos');

    // Mostrar nombre del archivo seleccionado
    imagenInput.addEventListener('change', function() {
        const fileName = this.files[0] ? this.files[0].name : 'No se eligió ningún archivo';
        const fileNameSpan = document.querySelector('.file-name');
        fileNameSpan.textContent = fileName;
        
        // Validar tamaño del archivo (máx 2MB)
        if (this.files[0] && this.files[0].size > 2 * 1024 * 1024) {
            mostrarMensaje('advertencia', 'La imagen no debe superar los 2MB');
            this.value = '';
            fileNameSpan.textContent = 'No se eligió ningún archivo';
        }
    });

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

    // Indicador de fuerza de contraseña
    password.addEventListener('input', function() {
        verificarFortalezaPassword(this.value);
    });

    function verificarFortalezaPassword(pass) {
        let strength = 0;
        
        if (pass.length >= 6) strength++;
        if (pass.length >= 8) strength++;
        if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
        if (/\d/.test(pass)) strength++;
        if (/[^a-zA-Z0-9]/.test(pass)) strength++;

        // Crear indicador si no existe
        let strengthIndicator = document.querySelector('.password-strength');
        if (!strengthIndicator) {
            strengthIndicator = document.createElement('div');
            strengthIndicator.className = 'password-strength';
            strengthIndicator.innerHTML = '<div class="password-strength-bar"></div>';
            password.parentElement.appendChild(strengthIndicator);
            
            const strengthText = document.createElement('small');
            strengthText.className = 'password-strength-text';
            password.parentElement.appendChild(strengthText);
        }

        const bar = document.querySelector('.password-strength-bar');
        const text = document.querySelector('.password-strength-text');
        
        bar.className = 'password-strength-bar';
        
        if (strength <= 2) {
            bar.classList.add('weak');
            text.textContent = 'Contraseña débil';
            text.style.color = '#f44336';
        } else if (strength <= 4) {
            bar.classList.add('medium');
            text.textContent = 'Contraseña media';
            text.style.color = '#ff9800';
        } else {
            bar.classList.add('strong');
            text.textContent = 'Contraseña fuerte';
            text.style.color = '#4caf50';
        }
    }

    // Validación del formulario
    registroForm.addEventListener('submit', function(e) {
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

        if (documento.value.trim().length < 5) {
            mostrarMensaje('error', 'El documento debe tener al menos 5 caracteres');
            documento.focus();
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            mostrarMensaje('error', 'Por favor ingresa un correo electrónico válido');
            email.focus();
            return;
        }

        // Validar contraseña
        if (password.value.length < 6) {
            mostrarMensaje('error', 'La contraseña debe tener al menos 6 caracteres');
            password.focus();
            return;
        }

        // Verificar que las contraseñas coincidan
        if (password.value !== confirmarPassword.value) {
            mostrarMensaje('error', 'Las contraseñas no coinciden');
            confirmarPassword.focus();
            return;
        }

        // Verificar términos y condiciones
        if (!terminosCheckbox.checked) {
            mostrarMensaje('error', 'Debes aceptar los términos y condiciones');
            terminosCheckbox.focus();
            return;
        }

        // Si todo está bien, enviar el formulario
        mostrarMensaje('exito', 'Registrando usuario, por favor espera...');
        
        // Deshabilitar el botón para evitar doble envío
        const btnSubmit = registroForm.querySelector('button[type="submit"]');
        btnSubmit.disabled = true;
        btnSubmit.textContent = 'Registrando...';
        
        // Enviar el formulario después de 1 segundo
        setTimeout(() => {
            registroForm.submit();
        }, 1000);
    });

    // Función para mostrar mensajes
    function mostrarMensaje(tipo, texto) {
        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje ${tipo}';
        mensaje.textContent = texto;
        
        registroForm.insertBefore(mensaje, registroForm.firstChild);
        
        // Scroll al mensaje
        mensaje.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Auto-ocultar después de 5 segundos (solo si es advertencia)
        if (tipo === 'advertencia') {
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
            this.parentElement.style.transform = 'scale(1.01)';
            this.parentElement.style.transition = 'transform 0.2s';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Prevenir espacios al inicio del documento
    documento.addEventListener('input', function() {
        this.value = this.value.replace(/^\s+/, '');
    });

    // Convertir email a minúsculas automáticamente
    email.addEventListener('input', function() {
        this.value = this.value.toLowerCase();
    });
});

// Log para desarrollo
console.log('%c📝 Formulario de Registro Cargado', 'color: #2563eb; font-size: 14px; font-weight: bold;');