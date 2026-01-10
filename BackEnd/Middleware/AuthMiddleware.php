<?php

class AuthMiddleware{
    public static function check(){
        session_start();
        if(!isset($_SESSION['user_id'])){
            http_response_code(401);
            echo json_encode(["error" => "not Autantificated"]);
            exit;
        }
    }

    public static function role($role){
        session_start();
        if(!isset($_SESSION('role')) || $_SESSION['role'] !== $role){
            http_response_code(403);
            echo json_encode(["error" => "Forbidden"]);
            exit;
        }
    }
}