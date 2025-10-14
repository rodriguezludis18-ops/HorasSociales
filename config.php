<?php
/**
 * Configuración de Base de Datos
 * Sistema de Gestión de Horas Sociales
 */

// Configuración de la base de datos
define('DB_HOST', 'localhost');
define('DB_NAME', 'social_hours_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// Configuración de la aplicación
define('APP_NAME', 'Horas Sociales');
define('APP_VERSION', '1.0.0');
define('APP_URL', 'http://localhost/Horas Socialesm/');

// Zona horaria
date_default_timezone_set('America/Mexico_City'); // Cambia según tu país

// Iniciar sesión
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

/**
 * Clase de conexión a la base de datos
 */
class Database {
    private $host = DB_HOST;
    private $db_name = DB_NAME;
    private $username = DB_USER;
    private $password = DB_PASS;
    private $charset = DB_CHARSET;
    public $conn;
    
    /**
     * Obtener conexión a la base de datos
     */
    public function getConnection() {
        $this->conn = null;
        
        try {
            $dsn = "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=" . $this->charset;
            $this->conn = new PDO($dsn, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch(PDOException $e) {
            echo "Error de conexión: " . $e->getMessage();
            die();
        }
        
        return $this->conn;
    }
}

/**
 * Funciones de utilidad
 */

// Limpiar datos de entrada
function limpiarDatos($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Verificar si el usuario está logueado
function estaLogueado() {
    return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
}

// Obtener tipo de usuario
function obtenerTipoUsuario() {
    return isset($_SESSION['user_type']) ? $_SESSION['user_type'] : null;
}

// Obtener ID del usuario
function obtenerIdUsuario() {
    return isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;
}

// Obtener nombre del usuario
function obtenerNombreUsuario() {
    return isset($_SESSION['user_name']) ? $_SESSION['user_name'] : 'Usuario';
}

// Redirigir a página
function redirigir($url) {
    header("Location: " . $url);
    exit();
}

// Mostrar mensaje flash
function setMensaje($tipo, $mensaje) {
    $_SESSION['mensaje_tipo'] = $tipo;
    $_SESSION['mensaje'] = $mensaje;
}

function getMensaje() {
    if (isset($_SESSION['mensaje'])) {
        $tipo = $_SESSION['mensaje_tipo'];
        $mensaje = $_SESSION['mensaje'];
        unset($_SESSION['mensaje']);
        unset($_SESSION['mensaje_tipo']);
        return ['tipo' =>