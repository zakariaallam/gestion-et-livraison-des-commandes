<?php
require_once 'User.php';
class Client extends User {
    protected string $role="Client";

    public function __construct($fullName, $phone, $email, $password)
    {
        return parent::__construct($fullName, $phone, $email, $password);
        $this->role = "Client";
    }
}