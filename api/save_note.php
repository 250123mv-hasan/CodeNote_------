<?php

require "db.php";

$user_id = $_POST["user_id"];
$title = $_POST["title"];
$category = $_POST["category"];
$code = $_POST["code"];
$pinned = $_POST["pinned"];

$sql = "INSERT INTO notes
(user_id, title, category, code, pinned)
VALUES (?, ?, ?, ?, ?)";

$stmt = $pdo->prepare($sql);

$stmt->execute([
    $user_id,
    $title,
    $category,
    $code,
    $pinned
]);

echo "success";

?>