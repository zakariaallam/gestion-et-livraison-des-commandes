<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST,GET,DELETE,PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
header("Access-Control-Allow-Credentials: true");

// $data = [
    //    "name" => "jjj",
    //    "email" => "zakaria@gamil.com",
    //    "password" => "123dd",
    //    "role" => "admin",
    // ];
    //    $Livreur = new LivreurControler();
    //    $resps = $Livreur->save($data);
  if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;

}
  
  session_set_cookie_params([
     'samesite' => 'None',
     'secure' => true,
     'httponly' => true
   ]);

    session_start();

require_once __DIR__ . '/core/Router.php';

$router = new Router();

require_once __DIR__ .'/Routers/api.php';

$router->run();

