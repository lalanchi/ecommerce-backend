# E-commerce Backend

## Mục tiêu
Dự án này xây dựng backend cho website thương mại điện tử bằng Node.js + Express + MySQL theo kiến trúc Routes → Controllers → Services → Models.

## Công nghệ sử dụng
- Node.js
- Express
- MySQL
- JWT
- Swagger
- Docker

## Cấu trúc thư mục
- src/config: cấu hình database, Swagger
- src/controllers: controller xử lý request
- src/services: business logic
- src/models: truy vấn database
- src/routes: định nghĩa API
- src/middleware: auth, error handling
- scripts: script khởi tạo DB

## Cài đặt
1. Cài đặt Node.js và Docker
2. Tạo file .env từ .env.example
3. Chạy MySQL hoặc dùng Docker Compose
4. Khởi tạo dependencies: npm install
5. Khởi tạo database: npm run db:init
6. Chạy server: npm run dev

## Quy trình Scrum đề xuất
- Sprint 1: Khởi tạo project, auth, DB, Swagger
- Sprint 2: CRUD products, categories, cart
- Sprint 3: Order, payment, deployment

## API chính
- POST /api/auth/register
- POST /api/auth/login
- GET /api/products
- POST /api/products (admin only)
- GET /health
- GET /api-docs

## Chạy bằng Docker
```bash
docker compose up --build
```
