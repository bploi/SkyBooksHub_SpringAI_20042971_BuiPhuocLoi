CREATE DATABASE IF NOT EXISTS librarydb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE librarydb;

CREATE TABLE IF NOT EXISTS books (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    publisher VARCHAR(150),
    published_year INT,
    quantity INT DEFAULT 0,
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO books (title, author, category, publisher, published_year, quantity, description, image_url)
VALUES
('Clean Code', 'Robert C. Martin', 'Software Engineering', 'Prentice Hall', 2008, 10,
 'A handbook of agile software craftsmanship.',
 'https://images-na.ssl-images-amazon.com/images/I/41SH-SvWPxL._SX374_BO1,204,203,200_.jpg'),
('Spring in Action', 'Craig Walls', 'Programming', 'Manning', 2022, 8,
 'Guide to developing Spring applications.',
 'https://images-na.ssl-images-amazon.com/images/I/51W0fWlR4GL._SX397_BO1,204,203,200_.jpg');
