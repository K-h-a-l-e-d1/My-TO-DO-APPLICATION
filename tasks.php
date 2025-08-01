<?php
// Set response type
header('Content-Type: application/json');

// DB credentials - replace with your own
$host = 'localhost';
$db   = 'todo_db';
$user = 'root';
$pass = '';

// Connect
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(['error' => 'Database connection failed']));
}

// Handle add task
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $task = $_POST['task'] ?? '';
    if (!empty($task)) {
        $stmt = $conn->prepare("INSERT INTO tasks (task) VALUES (?)");
        $stmt->bind_param("s", $task);
        $stmt->execute();
        $task_id = $conn->insert_id;
        $stmt->close();
        echo json_encode(['id' => $task_id]);
        $conn->close();
        exit;
    }
}

// Handle delete task
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    parse_str(file_get_contents("php://input"), $delete_data);
    $task_id = $delete_data['id'] ?? '';
    if (!empty($task_id)) {
        $stmt = $conn->prepare("DELETE FROM tasks WHERE id = ?");
        $stmt->bind_param("i", $task_id);
        $stmt->execute();
        $stmt->close();
        echo json_encode(['success' => true]);
        $conn->close();
        exit;
    }
}

// Fetch all tasks
$result = $conn->query("SELECT * FROM tasks");
$tasks = [];
while ($row = $result->fetch_assoc()) {
    $tasks[] = $row;
}

$conn->close();

// Send JSON response
echo json_encode($tasks);
?>