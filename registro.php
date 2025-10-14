<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Recibir y limpiar datos
    $nombre_completo = limpiarDatos($_POST['nombre_completo']);
    $email = limpiarDatos($_POST['email']);
    $documento = limpiarDatos($_POST['documento']);
    $tipo_usuario = limpiarDatos($_POST['tipo_usuario']);
    $contraseña = $_POST['contraseña'];
    $confirmar_password = $_POST['confirmar_contraseña'];
    
    // Array para errores
    $errores = [];
    
    // Validaciones
    if (empty($nombre_completo) || strlen($nombre_completo) < 3) {
        $errores[] = 'El nombre completo debe tener al menos 3 caracteres';
    }
    
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = 'Por favor ingresa un correo electrónico válido';
    }
    
    if (empty($documento) || strlen($documento) < 5) {
        $errores[] = 'El documento debe tener al menos 5 caracteres';
    }
    
    if (empty($tipo_usuario) || !in_array($tipo_usuario, ['estudiante', 'profesor', 'administrador'])) {
        $errores[] = 'Tipo de usuario no válido';
    }
    
    if (empty($contraseña) || strlen($contraseña) < 6) {
        $errores[] = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    if ($contraseña !== $confirmar_contraseña) {
        $errores[] = 'Las contraseñas no coinciden';
    }
    
    if (!isset($_POST['terminos'])) {
        $errores[] = 'Debes aceptar los términos y condiciones';
    }
    
    // Si hay errores, redirigir con mensaje
    if (!empty($errores)) {
        setMensaje('error', implode('<br>', $errores));
        redirigir('../registro.html');
        exit;
    }
    
    // Conectar a la base de datos
    $database = new Database();
    $db = $database->getConnection();
    
    // Verificar si el email ya existe
    $queryEmail = "SELECT id FROM usuarios WHERE email = :email LIMIT 1";
    $stmtEmail = $db->prepare($queryEmail);
    $stmtEmail->bindParam(':email', $email);
    $stmtEmail->execute();
    
    if ($stmtEmail->rowCount() > 0) {
        setMensaje('error', 'Este correo electrónico ya está registrado');
        redirigir('../registro.html');
        exit;
    }
    
    // Verificar si el documento ya existe
    $queryDoc = "SELECT id FROM usuarios WHERE documento = :documento LIMIT 1";
    $stmtDoc = $db->prepare($queryDoc);
    $stmtDoc->bindParam(':documento', $documento);
    $stmtDoc->execute();
    
    if ($stmtDoc->rowCount() > 0) {
        setMensaje('error', 'Este documento ya está registrado');
        redirigir('../registro.html');
        exit;
    }
    
    // Procesar imagen si se subió
    $nombre_imagen = null;
    if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] == 0) {
        $permitidos = ['image/jpeg', 'image/png', 'image/gif'];
        $tipo_archivo = $_FILES['imagen']['type'];
        $tamano_archivo = $_FILES['imagen']['size'];
        
        if (in_array($tipo_archivo, $permitidos) && $tamano_archivo <= 2 * 1024 * 1024) {
            $extension = pathinfo($_FILES['imagen']['name'], PATHINFO_EXTENSION);
            $nombre_imagen = uniqid('user_') . '.' . $extension;
            $ruta_destino = '../uploads/avatars/' . $nombre_imagen;
            
            // Crear directorio si no existe
            if (!file_exists('../uploads/avatars/')) {
                mkdir('../uploads/avatars/', 0777, true);
            }
            
            move_uploaded_file($_FILES['imagen']['tmp_name'], $ruta_destino);
        }
    }
    
    // Encriptar contraseña
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    
    // Insertar usuario en la base de datos
    $query = "INSERT INTO usuarios (nombre, email, documento, tipo, contraseña, imagen, fecha_registro) 
              VALUES (:nombre, :email, :documento, :tipo, :contraseña, :imagen, NOW())";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':nombre', $nombre_completo);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':documento', $documento);
    $stmt->bindParam(':tipo', $tipo_usuario);
    $stmt->bindParam(':password', $password_hash);
    $stmt->bindParam(':imagen', $nombre_imagen);
    
    if ($stmt->execute()) {
        setMensaje('exito', '¡Registro exitoso! Ya puedes iniciar sesión');
        redirigir('../login.html');
    } else {
        setMensaje('error', 'Hubo un error al registrar el usuario. Inténtalo de nuevo');
        redirigir('../registro.html');
    }
    
} else {
    redirigir('../registro.html');
}
?>