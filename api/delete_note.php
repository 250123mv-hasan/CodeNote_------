<?php

require "db.php";

$id = $_POST["id"];

$stmt = $pdo->prepare("DELETE FROM notes WHERE id=?");
$stmt->execute([$id]);

echo "OK";