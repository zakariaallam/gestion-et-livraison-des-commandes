<?php
require_once __DIR__ .'/../Services/OfferService.php';
class OfferControler{
    public function CreateOffer(){
        $data = json_decode(file_get_contents("php://input"),true);
        $result = (new OfferService)->CreateOffer($data);
        echo json_encode($result);
    }

    public function getMyOffers(){
        $result = (new OfferService)->getMyOffers();
        echo json_encode($result);
    }
}