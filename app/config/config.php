<?php
function loadEnvironmentVariables($path) 
{
    if (!file_exists($path)) 
    {
        throw new Exception('.env file not found');
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    foreach ($lines as $line) 
    {
        if (strpos(trim($line), '#') === 0) 
        {
            continue;
        }

        list($name, $value) = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);

        if (!array_key_exists($name, $_ENV)) 
        {
            $_ENV[$name] = $value;
            putenv("$name=$value");
        }
    }
}

loadEnvironmentVariables(__DIR__ . '../../../public/.env');

define('DB_HOST', $_ENV['DB_HOST'] ?? '127.0.0.1');
define('DB_NAME', $_ENV['DB_NAME'] ?? 'innoapps');
define('DB_USER', $_ENV['DB_USER'] ?? 'root');
define('DB_PASS', $_ENV['DB_PASS'] ?? '');
define('DB_PORT', $_ENV['DB_PORT'] ?? '3306');


?>