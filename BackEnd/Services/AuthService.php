<?php
require_once __DIR__ . '/../Repository/AuthRepository.php';
class AuthService {
   
    private AuthRepository $AuthRepo;

    public function __construct()
    {
        $this->AuthRepo = new AuthRepository();
    }
    public function Login($data){

       $user = $this->AuthRepo->getByEmail($data['email']);

       if(!$user){
         return ['success'=> false , "message" => "email not fond please Inscret"];
       }

       if(!password_verify($data['password'], $user['password'])){
      return ["success"=>false,"message"=>"Wrong password"];
   }

       return ['success'=> true , "user" => $user];
    }

    public function Inscreption($data){
        if(!isset($data['email'],$data['password'])){
          return ['success'=> false , "message" => "email or password vide"];
       }

       if($this->AuthRepo->getByEmail($data['email'])){
         return ['success'=> false , "message" => "email exite"];
       }

       $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);

       $this->AuthRepo->Create($data);
       return ["success" => true];
    }
}