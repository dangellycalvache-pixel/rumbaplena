<?php
$conn = mysqli_connect("localhost", "root", "", "escuela_baile");

if (isset($_POST['btn_enviar'])) {
    $nombre = $_POST['nombre'];
    $whatsapp = $_POST['whatsapp'];
    $clase = $_POST['clase'];
    $fecha = $_POST['fecha'];
    $hora = $_POST['hora'];

    $sql = "INSERT INTO reservas (nombre, whatsapp, clase, fecha, hora) VALUES ('$nombre', '$whatsapp', '$clase', '$fecha', '$hora')";
    
    if (mysqli_query($conn, $sql)) {
        echo "Reserva guardada con éxito.";
    } else {
        echo "Error: " . mysqli_error($conn);
    }
}
?>