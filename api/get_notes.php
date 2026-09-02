<?php

require "db.php";


$user_id = $_GET["user_id"];


$sql = "SELECT * FROM notes 
        WHERE user_id = ?
        ORDER BY id DESC";


$stmt = $pdo->prepare($sql);

$stmt->execute([
    $user_id
]);


$notes = $stmt->fetchAll(PDO::FETCH_ASSOC);


header("Content-Type: application/json");


echo json_encode($notes);

?>