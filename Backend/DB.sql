CREATE DATABASE IF NOT EXISTS fintrack_pro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fintrack_pro;

-- Users table
CREATE TABLE IF NOT EXISTS users (
	id INT AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(100),
	email VARCHAR(255) NOT NULL UNIQUE,
	password_hash VARCHAR(255) NOT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Financial profile for each user
CREATE TABLE IF NOT EXISTS financial_profiles (
	id INT AUTO_INCREMENT PRIMARY KEY,
	user_id INT NOT NULL,
	monthly_salary DECIMAL(10,2) DEFAULT 0,
	fixed_expenses DECIMAL(10,2) DEFAULT 0,
	next_payday DATE NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
	id INT AUTO_INCREMENT PRIMARY KEY,
	user_id INT NOT NULL,
	amount DECIMAL(10,2) NOT NULL,
	category VARCHAR(100),
	item VARCHAR(255),
	description TEXT,
	transaction_date DATE,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
	INDEX idx_user_id (user_id),
	INDEX idx_transaction_date (transaction_date)
);