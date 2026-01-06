<?php
require_once  'User.php';
class Livreur extends User {
  public function __construct($fullName, $phone, $email, $password)
  {
    return parent::__construct($fullName, $phone, $email, $password);
    $this->role = "Livreur";
  }

}