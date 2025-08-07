<?php
require_once '.connect.php';

function stats($ip, $referer, $ua, $name)
{
    date_default_timezone_set('America/Argentina/Buenos_Aires');

    $now = new \DateTime();         // Obtiene la fecha y hora actual
    $now_insert = $now->format('Y-m-d H:i:s'); // Formato para la base de datos

    $con = connect();               // Conexión a la base de datos
    if (is_object($con)) {
        $q = "INSERT INTO stats (ip, referer, ua, name, time) "; // Query base
        $q .= "VALUES (?,?,?,?,?)"; // Completa la query con valores placeholders

        try {
            $con->beginTransaction(); // Inicia la transacción
            $insert = $con->prepare($q);
            $data = [$ip, $referer, $ua, $name, $now_insert]; // Datos para insertar
            $insert->execute($data); // Ejecuta la query
            $con->commit();          // Confirma los cambios
            
        } catch (PDOException $e) {
            $con->rollback();        // Revierte los cambios en caso de error
            return $e->getMessage(); // Devuelve el error
        }
    } else {
        //return "Error de conexión a la base de datos";
    }
}
