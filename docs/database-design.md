# Thiết kế cơ sở dữ liệu

## Bảng users
- id: INT, primary key, auto increment
- name: VARCHAR(100)
- email: VARCHAR(100), unique
- password: VARCHAR(255)
- role: ENUM('customer','admin')
- created_at: TIMESTAMP

## Bảng categories
- id: INT, primary key, auto increment
- name: VARCHAR(100)
- created_at: TIMESTAMP

## Bảng products
- id: INT, primary key, auto increment
- name: VARCHAR(255)
- description: TEXT
- price: DECIMAL(10,2)
- stock: INT
- category_id: INT, foreign key
- created_at: TIMESTAMP

## Mối quan hệ
- categories 1 -> N products
- users không liên kết trực tiếp với products trong bản đầu tiên
