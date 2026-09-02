<?php

require "db.php";


$name = $_POST["name"];
$birthday = $_POST["birthday"];


$stmt = $pdo->prepare("
    SELECT id 
    FROM users
    WHERE name=? AND birthday=?
");


$stmt->execute([
    $name,
    $birthday
]);


$user = $stmt->fetch();


if($user){

    echo $user["id"];

}else{

    echo "ERROR";

}

?>