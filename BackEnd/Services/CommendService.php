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
}