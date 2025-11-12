CREATE TABLE Maintainence (
    id INT AUTO_INCREMENT PRIMARY KEY,
    apartmentNumber VARCHAR(255) NOT NULL,
    paymentStatus ENUM('Paid', 'Pending', 'Overdue') NOT NULL,
    paymentDate DATE,
    paymentAmount DECIMAL(10, 2) NOT NULL,
    paymentMethod ENUM('Cash', 'Check', 'Online', 'Other') NOT NULL
);