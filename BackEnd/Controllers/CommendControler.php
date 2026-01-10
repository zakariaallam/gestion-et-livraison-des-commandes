<?php
require_once __DIR__ . '/../Services/CommendService.php';
class CommendControler{

    public function Create(){
    $data = json_decode(file_get_contents("php://input"),true);
    $result = (new CommendService)->Create($data);
    echo json_encode($result);
    }

    public function Read(){
        $result = (new CommendService)->Read();
        echo json_encode($result);
    }

    public function ReadById($id){
        $result = (new CommendService)->ReadById($id);
        echo json_encode($result);
    }

    public function Delete(){
        $data = json_decode(file_get_contents("php://input"),true);
        $result = (new CommendService)->Delete($data['id']);
        echo json_encode($result);
    }

    public function ReadAvailable(){
        $result = (new CommendService)->ReadAvailable();
        echo json_encode($result);
    }
}