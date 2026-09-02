<?php

$host = "localhost";
$dbname = "code_note_db";
$user = "root";
$pass = "";
$charset = "utf8mb4";

try {

    $dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";

    $pdo = new PDO($dsn, $user, $pass);

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {

    die("❌ Connection Failed : " . $e->getMessage());

}