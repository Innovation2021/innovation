<?php

// database.php

require_once 'config.php';

class Database 
{
    private $connection;

    public function __construct() 
    {
        try 
        {
            $this->connection = new PDO("mysql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME, DB_USER, DB_PASS);
            $this->connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->connection->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } 
        catch (PDOException $e) 
        {
            die("Connection failed: " . $e->getMessage());
        }
    }

    public function getConnection() 
    {
        return $this->connection;
    }

    public function testConnection() 
    {
        try 
        {
            $stmt = $this->connection->query("SELECT 1");
            return $stmt->fetchColumn() == '1';
        } 
        catch (PDOException $e) 
        {
            return false;
        }
    }
}

?>