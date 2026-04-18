<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ADATBÁZIS BEÁLLÍTÁSOK - Ezeket kell majd a Rackhostodon átírni!
$host = "localhost";
$dbname = "rackhost_ugyfel_adatbazis_neve"; 
$username = "rackhost_felhasznalonev";
$password = "rackhost_jelszo";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die(json_encode(["error" => "Adatbázis hiba: " . $e->getMessage()]));
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);

switch ($method) {
    case 'GET':
        // Összes vendég lekérdezése
        $stmt = $pdo->query("SELECT * FROM guests ORDER BY updatedAt DESC, name ASC");
        $guests = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Konvertálás a React számára megfelelő formátumra
        foreach ($guests as &$g) {
            $g['hasOpened'] = (bool)$g['hasOpened'];
            $g['rsvpStatus'] = $g['rsvpStatus'] === null ? null : (bool)$g['rsvpStatus'];
            $g['guestCount'] = (int)$g['guestCount'];
            $g['kids0to3'] = (int)$g['kids0to3'];
        }
        echo json_encode($guests);
        break;

    case 'POST':
        // Új vendég hozzáadása vagy frissítése
        if (!isset($input['id']) || !isset($input['name'])) {
            http_response_code(400);
            echo json_encode(["error" => "Hibás adatok"]);
            exit();
        }

        $sql = "INSERT INTO guests (id, name, hasOpened, openTime, rsvpStatus, guestCount, kids0to3, allergies, additionalNotes, updatedAt) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE 
                name=VALUES(name), hasOpened=VALUES(hasOpened), openTime=VALUES(openTime), rsvpStatus=VALUES(rsvpStatus), 
                guestCount=VALUES(guestCount), kids0to3=VALUES(kids0to3), allergies=VALUES(allergies), 
                additionalNotes=VALUES(additionalNotes), updatedAt=VALUES(updatedAt)";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['id'],
            $input['name'],
            $input['hasOpened'] ? 1 : 0,
            $input['openTime'],
            $input['rsvpStatus'] === null ? null : ($input['rsvpStatus'] ? 1 : 0),
            $input['guestCount'] ?? 0,
            $input['kids0to3'] ?? 0,
            $input['allergies'] ?? '',
            $input['additionalNotes'] ?? '',
            $input['updatedAt'] ?? date('Y-m-d H:i:s')
        ]);
        
        echo json_encode(["status" => "success"]);
        break;

    case 'DELETE':
        // Vendég törlése id alapján
        if (isset($_GET['id'])) {
            $stmt = $pdo->prepare("DELETE FROM guests WHERE id = ?");
            $stmt->execute([$_GET['id']]);
            echo json_encode(["status" => "deleted"]);
        } else {
            http_response_code(400);
            echo json_encode(["error" => "Hiányzó azonosító"]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Nem engedélyezett metódus"]);
        break;
}
?>
