<?php

require "db.php";


$name = $_POST["name"];
$birthday = $_POST["birthday"];


$stmt = $pdo->prepare("
    INSERT INTO users (name, birthday)
    VALUES (?, ?)
");


$result = $stmt->execute([
    $name,
    $birthday
]);


if($result){

    echo "OK";

}else{

    echo "ERROR";

}

?>