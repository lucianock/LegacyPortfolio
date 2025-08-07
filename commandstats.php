<?php
require_once '.connect.php';
date_default_timezone_set('America/Argentina/Buenos_Aires');
$now = new \DateTime();
$now_insert = $now->format('Y-m-d H:i:s');

$ref = $_SERVER['HTTP_REFERER'] ?? 'Directo';
$ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'];
$ua =  $_SERVER['HTTP_USER_AGENT'];

//$ua = $_SERVER['HTTP_USER_AGENT'] ?? 'No especificado';
$con = connect();
if (is_object($con)) {
    $q = "INSERT INTO commands (command, time, ip) VALUES (?,?,?)";
    $data = [$_POST['command'], $now_insert, $ip];

    try {
        $con->beginTransaction();

        // Insertar el registro en la tabla "commands"
        $insert = $con->prepare($q);
        $insert->execute($data);

        // Verificar si ya se envió un correo recientemente a esta IP
        $check_email = $con->prepare("SELECT last_sent FROM email_notifications WHERE ip = ? LIMIT 1");
        $check_email->execute([$ip]);
        $last_sent = $check_email->fetchColumn();

        $send_email = false;

        if ($last_sent) {
            echo 'Si ya hay un registro, calcular la diferencia de tiempo';
            // Si ya hay un registro, calcular la diferencia de tiempo
            $last_sent_time = new \DateTime($last_sent);
            $interval = $now->diff($last_sent_time);
            if ($interval->i >= 15 || $interval->h > 0) { // Cambia 15 por la cantidad de minutos que prefieras
                $send_email = true;
            }
        } else {
            echo 'Si no hay registro, enviar el correo y registrar la IP';
            // Si no hay registro, enviar el correo y registrar la IP
            $send_email = true;
        }

        if ($send_email) {
            $to = "luciano.campos@idealsur.com";
            $subject = "Nuevo registro en stats";
            $message = "Se ha insertado un nuevo registro en la tabla stats:\n\n";
            $message .= "IP: $ip\n";
            $message .= "Referer: $ref\n";
            $message .= "User Agent: $ua\n";
            $message .= "Hora: $now_insert\n";
            $headers = "From: noreply@lucianock.com";

            // Verificar si el correo se envió correctamente
            if (mail($to, $subject, $message, $headers)) {
                echo "<p hidden>OK (Correo enviado)</p>";
            } else {
                echo "<p hidden>OK (Error al enviar correo)</p>";
            }

            // Registrar la notificación enviada
            echo 'tstluck';
            if ($last_sent) {
                $update_email = $con->prepare("UPDATE email_notifications SET last_sent = ? WHERE ip = ?");
                $update_email->execute([$now_insert, $ip]);
            } else {
                $insert_email = $con->prepare("INSERT INTO email_notifications (ip, last_sent) VALUES (?, ?)");
                $insert_email->execute([$ip, $now_insert]);
            }
        }

        $con->commit();
        //echo "OK";
    } catch (PDOException $e) {
        $con->rollback();
        echo $e->getMessage();
    }
} else {
    //echo $con;
}
