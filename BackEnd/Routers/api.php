<?php
require_once __DIR__ . '/../Controllers/AuthController.php';
require_once __DIR__ . '/../Controllers/CommendControler.php';
// $uri = parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
// $method = $_SERVER['REQUEST_METHOD'];

// if($uri = '/api/login' && $method = 'POST'){
//    $auth = new AuthController();
// }

// if($uri = '/api/inscreption' && $method = 'POST'){}

$router->add('POST','/api/auth/inscreption',[AuthController::class,'Inscreption']);
$router->add('POST','/api/auth/login',[AuthController::class,'Login']);
$router->add('POST','/api/client/creat-commande',[CommendControler::class,'Create']);

