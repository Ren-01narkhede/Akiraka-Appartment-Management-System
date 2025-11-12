document.addEventListener('DOMContentLoaded', function () {
    const maintenanceButton = document.getElementById('maintenanceButton');

    if (maintenanceButton) {
        maintenanceButton.addEventListener('click', function () {
            const username = localStorage.getItem('username') || "User";
            alert(`Hi ${username}! Redirecting to Maintenance Page.`);
            window.location.href = "../maintenance/maintenance.html"; // Corrected relative path
        });
    }
});