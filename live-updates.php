<?php
header('Content-Type: text/event-stream');
header('Cache-Control: no-cache');
header('Connection: keep-alive');
header('Access-Control-Allow-Origin: *');

$counterFile = 'counter.txt';
$lastUpdateFile = 'last_update.txt';

// Endlosschleife für Live-Updates
while (true) {
    // Aktuelle Anzahl lesen
    $currentCount = 0;
    if (file_exists($counterFile)) {
        $currentCount = (int)file_get_contents($counterFile);
    }
    
    // Daten an Client senden
    echo "data: " . json_encode(['totalClicks' => $currentCount]) . "\n\n";
    
    // Buffer leeren
    ob_flush();
    flush();
    
    // 3 Sekunden warten
    sleep(3);
    
    // Prüfen ob Client noch verbunden ist
    if (connection_aborted()) {
        break;
    }
}
?>