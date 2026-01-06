<?php
session_start();
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


// $data = [
//    "name" => "jjj",
//    "email" => "zakaria@gamil.com",
//    "password" => "123dd",
//    "role" => "admin",
// ];
//    $Livreur = new LivreurControler();
//    $resps = $Livreur->save($data);


require_once __DIR__ . '/core/Router.php';

$router = new Router();

require_once __DIR__ .'/Routers/api.php';

$router->run();

