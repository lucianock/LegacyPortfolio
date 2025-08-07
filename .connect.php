<?php

function connect() {
  $server = 'localhost'; 
  $user = 'root';
  $pass = '789597Lck.';
  $db_name = 'portfolio';

  try {
    $string = "mysql:host=$server;dbname=$db_name;charset=utf8";
    $con = new PDO($string, $user, $pass);
    $con->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<p hidden>Conexión exitosa";
    return $con;
  } catch (PDOException $e) {
    echo "<p hidden>Conexión fallida: " . $e->getMessage();
    return null;
  }
}
