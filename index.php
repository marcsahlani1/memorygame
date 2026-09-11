<?php 
    $imagesarray = [];
    
    foreach(scandir('images/') as $file){
        if($file === '.' || $file === '..') continue;
        $imagesarray[] = 'images/' . $file;
    }

    $table1 = $imagesarray;
    shuffle($table1);
    $table2 = $imagesarray;
    shuffle($table2);

    // echo "original array:" . "<br>";
    // print_r($imagesarray);
    // echo "<br><br><br>";
    // echo "table 1" . "<br>";
    // print_r($table1);
    // echo "<br><br><br>";
    // echo "table 2" . "<br>";
    // print_r($table2);
    // exit;

?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jeu de Memoire</title>
    <link rel="stylesheet" href="styles.css">
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="main.js"></script>
</head>
<body>
    <header>

        <div class="popup">
            <p>Select the difficulty:</p>
            <label>
                <input type="radio" name="difficulty" value="0">
                Player vs Player
            </label>

            <label>
                <input type="radio" name="difficulty" value="0.5">
                50%
            </label>
        </div>

        <p>Joueur 1: <span id="score1"></span></p>
        <p>Joueur 2: <span id="score2"></span></p>
        <p id="whoplays"></p>
    </header>
    <main>
        <div id="wrapper">
            <div class="table" id="table1">
                <?php
                    $index = 0;
                    foreach($table1 as $item){
                        echo '<div id="cell' . $index . '"><img src="' . $item . '"></div>'; 
                        $index++;
                    } 
                ?>
            </div>
            <div class="table" id="table2">
                <?php
                    $index = 25;
                    foreach($table2 as $item){
                        echo '<div id="cell' . $index . '"><img src="' . $item . '"></div>';
                        $index++; 
                    } 
                ?>
            </div>
        </div>
    </main>
</body>
</html>