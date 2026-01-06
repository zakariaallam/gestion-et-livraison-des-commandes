<?php
require_once __DIR__ . '/../Services/CommendService.php';
class CommendControler{

    public function Create(){
    $data = json_decode(file_get_contents("php://input"),true);
    $result = (new CommendService)->Create($data);
    echo json_encode($result);
    }
}