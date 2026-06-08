<?
function getDB(){
    static $connection = null;
    $config = [
        'host' => 'MySQL-8.4',
        'dbname' => 'diplom',
        'user' => 'root',
        'password' => '',
    ];
    $dsn = "mysql:host={$config['host']};
            dbname={$config['dbname']};
            charset=utf8mb4";
    $pdo = new PDO(
        $dsn, 
        $config['user'], 
        $config['password']
    );
    
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    return $pdo;
}

getDB();
?>