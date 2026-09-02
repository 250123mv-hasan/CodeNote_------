<?php

require "db.php";

$stmt = $pdo->prepare("
UPDATE notes
SET
title=?,
category=?,
code=?,
pinned=?
WHERE id=?
");

$stmt->execute([
    $_POST["title"],
    $_POST["category"],
    $_POST["code"],
    $_POST["pinned"],
    $_POST["id"]
]);

echo "OK";