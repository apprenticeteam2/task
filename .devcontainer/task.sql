-- データベース作成

DROP DATABASE IF EXISTS task_app;
CREATE DATABASE IF NOT EXISTS task_app;
USE task_app;

SELECT 'CREATING DATABASE STRUCTURE' as 'INFO';

DROP TABLE IF EXISTS tasks,
                     users,
                     history;

-- テーブル作成

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30),
    mail VARCHAR(260),
    password VARCHAR(50),
    role INT NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    name VARCHAR(50) NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    fine INT NOT NULL DEFAULT 0,
    visible BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    completed BOOLEAN DEFAULT NULL,
    completed_date DATE NOT NULL,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id),
    UNIQUE(task_id, completed_date) 
);

-- ダミーデータ
-- INSERT INTO users (username, mail, password, role) VALUES
-- ('user1', 'user1@example.com', 'pass1', 1),
-- ('user2', 'user2@example.com', 'pass2', 2),
-- ('user3', 'user3@example.com', 'pass3', 1);

-- INSERT INTO tasks (user_id, name, start_time, end_time, completed, fine) VALUES
-- (1, 'Task 1', '2024-03-29 09:00:00', '2024-03-29 11:00:00', FALSE, 0),
-- (1, 'Task 2', '2024-03-30 10:00:00', '2024-03-30 12:00:00', TRUE, 50),
-- (2, 'Task 3', '2024-03-31 08:00:00', '2024-03-31 09:30:00', NULL, 0);
