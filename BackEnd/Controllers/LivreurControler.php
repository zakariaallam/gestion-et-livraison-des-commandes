<?php
require_once __DIR__ . '/../Models/Livreur.php';
class LivreurControler  {
    private Livreur $livreur;

    public function save($data){
        $this->livreur = new Livreur($data['name'],$data['email'],$data['role'],$data['password']);
        $this->livreur->Create($data);
        return ["success" => true];
    }

    
}