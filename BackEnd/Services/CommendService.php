<?php
require_once __DIR__ . '/../Repository/CommendRepository.php';
class CommendService{
    private CommendRepository $CommendRepo;

    public function __construct()
    {
        $this->CommendRepo = new CommendRepository();
    }

    public function Create($data){

        if(!isset($_SESSION['user_id'])){
         return ["success"=> false, "message" => "SeSSION MAKAYNACH"];
        }

        $data['client_id'] = $_SESSION['user_id'];
        $this->CommendRepo->Create($data);
        return ["success" => true ];
    }

    public function Read() {
        if(!isset($_SESSION['user_id'])){
            return ["success"=> false, "message" => "SeSSION MAKAYNACH"];
        }
        $data = $this->CommendRepo->getAllById($_SESSION['user_id'],'client_id');
        return ["success" => true , "data" => $data];
    }

    public function ReadById($id) {
        if(!isset($_SESSION['user_id'])){
            return ["success"=> false, "message" => "SeSSION MAKAYNACH"];
        }
        $data = $this->CommendRepo->getById($id);
        return ["success" => true , "data" => $data];
    }
        
    public function Delete($id){
        $this->CommendRepo->SoftDelete($id);
        return ["success" => true];
    }

    public function ReadAvailable(){
        if(!isset($_SESSION['user_id']) && $_SESSION['role'] !== 'livreur'){
            return ["success"=>false,"message"=>"Access denied"];
        }

        $data = $this->CommendRepo->getAllById('en_attente','status');
        return ["success" => true , "data" => $data];
    }
}