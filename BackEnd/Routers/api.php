<?php
require_once __DIR__ . '/../Controllers/AuthController.php';
require_once __DIR__ . '/../Controllers/CommendControler.php';
require_once __DIR__ . '/../Controllers/OfferControler.php';
// $uri = parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
// $method = $_SERVER['REQUEST_METHOD'];

// if($uri = '/api/login' && $method = 'POST'){
//    $auth = new AuthController();
// }

// if($uri = '/api/inscreption' && $method = 'POST'){}
//POST 
$router->add('POST','/api/auth/inscreption',[AuthController::class,'Inscreption']);
$router->add('POST','/api/auth/login',[AuthController::class,'Login']);
$router->add("POST","/api/auth/logout",[AuthController::class,"Logout"]);
$router->add('POST','/api/client/creat-commande',[CommendControler::class,'Create']);
$router->add('POST','/api/livreur/send-offer',[OfferControler::class,'CreateOffer']);

//GET
$router->add('GET','/api/client/get-commandes',[CommendControler::class,'Read']);
$router->add('GET','/api/client/imformation-commandes/{id}',[CommendControler::class,'ReadById']);
$router->add('GET','/api/livreur/commandes-disponible',[CommendControler::class,'ReadAvailable']);
$router->add('GET','/api/livreur/get-my-offers',[OfferControler::class,'getMyOffers']);

//DELETE
$router->add('DELETE','/api/client/commandes',[CommendControler::class,'Delete']);