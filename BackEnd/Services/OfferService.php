<?php
require_once __DIR__ . '/../Repository/OfferRepository.php';
class OfferService{
    private OfferRepository $offerRepo;

    public function __construct()
    {
        $this->offerRepo = new OfferRepository;
    }


    public function CreateOffer($data){
        if(!isset($_SESSION['user_id']) && $_SESSION['role'] !== 'livreur'){
            return ["success" => false , "message" => "permision denined"];
        }
        $data['livreur_id'] = $_SESSION['user_id'];
        $this->offerRepo->Create($data);
        return ["success" => true ];
    }
    public function getMyOffers(){
        if(!isset($_SESSION['user_id']) && $_SESSION['role'] !== 'livreur'){
            return ["success" => false , "message" => "permision denined"];
        }

        $data = $this->offerRepo->getAllByIdSimple($_SESSION['user_id'],'livreur_id');
        return ["success" => true , "data" => $data];
    }

}