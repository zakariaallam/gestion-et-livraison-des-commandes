<?php

class Router{

    private array $routers = [];

    public function  add($method,$uri,$action){
        $this->routers[] = compact('method','uri','action');
    }

    public function run(){
        $uri = parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
        $method = $_SERVER['REQUEST_METHOD'];

        foreach($this->routers as $route){
            if($route['uri'] == $uri && $route['method'] == $method){
                [$controller,$mtd] = $route['action'];
                return (new $controller)->$mtd();
            }
        }
        echo json_encode(['error'=>'Route not found']);
    }
}