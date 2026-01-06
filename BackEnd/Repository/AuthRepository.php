<?php
require_once __DIR__ . '/../core/CrudGeneric.php';
class AuthRepository extends CrudGeneric{
   protected string $tableName = 'users';

}