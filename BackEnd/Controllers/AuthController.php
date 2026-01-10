<?php
require_once __DIR__ .'/../Services/AuthService.php';
class AuthController{
    
    public function Inscreption(){
        $data = json_decode(file_get_contents("php://input"),true);
        // echo json_encode($data);
        $user = new AuthService();
        $result = $user->Inscreption($data);
        echo json_encode($result);
    }

    public function Login(){
        $data = json_decode(file_get_contents("php://input"),true);
        $user = new AuthService();
        $result = $user->Login($data);
        if($result['success']){
        $_SESSION['user_id'] = $result['user']['id'];
        $_SESSION['email'] = $result['user']['email'];
        $_SESSION['role'] = $result['user']['role'];
    }
        echo json_encode($result);
    }

    public function Logout(){
    session_start();
    session_destroy();
    echo json_encode(["success"=>true]);
}
}