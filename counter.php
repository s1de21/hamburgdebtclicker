<?php
header('Content-Type: application/json');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$counterFile = 'counter.txt';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Klick registrieren
    $currentCount = 0;
    if (file_exists($counterFile)) {
        $currentCount = (int)file_get_contents($counterFile);
    }
    $currentCount++;
    file_put_contents($counterFile, $currentCount);
    
    // Zeitstempel für Live-Updates aktualisieren
    file_put_contents('last_update.txt', time());
    
    echo json_encode(['totalClicks' => $currentCount]);
} else {
    // Aktuelle Anzahl abrufen
    $currentCount = 0;
    if (file_exists($counterFile)) {
        $currentCount = (int)file_get_contents($counterFile);
    }
    
    echo json_encode(['totalClicks' => $currentCount]);
}
?>