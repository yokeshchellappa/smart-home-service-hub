• user_dashboard.php 
 
<?php 
session_start(); 
include 'backend/db.php'; 
 
 
header("Content-Type: text/html"); 
 
//   Ensure user is logged in if (!isset($_SESSION["user_id"])) { 
    die("  Access denied: You are not logged in."); 
} 
 
$user_id = $_SESSION["user_id"]; 
 
//   Fetch user's bookings 
$sql = "SELECT bookings.id, services.service_name, bookings.status  
        FROM bookings  
        JOIN services ON bookings.service_id = services.id  
        WHERE bookings.user_id = ?"; 
$stmt = $conn->prepare($sql); 
$stmt->bind_param("i", $user_id); 
$stmt->execute(); 
$result = $stmt->get_result(); 
?> 
 
<!DOCTYPE html> 
<html lang="en"> 
<head> 
    <meta charset="UTF-8"> 
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
    <title>User Dashboard - Booking History</title> 
    <link rel="stylesheet" href="styles.css"> 
</head> 
<body> 
 
    <h1>My Bookings</h1> 
    <table border="1"> 
        <tr> 
            <th>Service</th> 
            <th>Status</th> 
            <th>Action</th> 
        </tr> 
        <?php while ($row = $result->fetch_assoc()) { ?> 
        <tr> 
            <td><?php echo htmlspecialchars($row['service_name']); ?></td> 
            <td><?php echo ucfirst($row['status']); ?></td>             <td> 
                <?php if ($row['status'] === 'pending') { ?> 
                    <button onclick="cancelBooking(<?php echo $row['id']; ?>)">Cancel</button>                 <?php } else { ?> 
                    <span>No Actions</span> 
                <?php } ?> 
            </td> 
        </tr> 
        <?php } ?> 
    </table> 
 
    <button onclick="logout()">Logout</button> 
 
    <script>         function cancelBooking(bookingId) {             fetch("backend/cancel_booking.php", { 
                method: "POST", 
                headers: { "Content-Type": "application/x-www-form-urlencoded" },                 body: booking_id=${bookingId} 
            }) 
            .then(response => response.json()) 
            .then(data => {                 alert(data.message);                 location.reload(); 
            }) 
            .catch(error => console.error("  Error canceling booking:", error)); 
        } 
 
        function logout() {             localStorage.removeItem("user_id");             localStorage.removeItem("user_type");             alert("You have been logged out."); 
            window.location.href = "login.html"; 
        } 
    </script> 
 
</body> 
</html>
