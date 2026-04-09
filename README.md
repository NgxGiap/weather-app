# Weather App

Ứng dụng thời tiết full-stack với frontend React/Vite và backend Node.js/Express, sử dụng WeatherAPI để lấy dữ liệu thời tiết.

## Tổng quan dự án

- `server/`: backend Express phục vụ API thời tiết.
- `client/`: frontend React chạy trên Vite.
- `.env.example`: mẫu biến môi trường.
- `.gitignore`: loại trừ `node_modules`, tệp môi trường, build output, log, v.v.

## Yêu cầu

- Node.js 18+ (hoặc phiên bản tương thích)
- npm

## Cài đặt

1. Tại thư mục gốc:
   ```bash
   npm install
   ```
2. Cài đặt dependencies frontend:
   ```bash
   cd client
   npm install
   ```
3. Tạo file môi trường từ mẫu:
   ```bash
   copy .env.example .env
   ```
4. Cập nhật giá trị `WEATHER_API_KEY` trong `.env` với API key từ WeatherAPI.

## Chạy ứng dụng

- Chạy đồng thời backend và frontend:
  ```bash
  npm run dev
  ```
- Chạy backend riêng:
  ```bash
  npm run server
  ```
- Chạy frontend riêng:
  ```bash
  npm run client
  ```
- Build frontend:
  ```bash
  npm run build
  ```
- Chạy backend production:
  ```bash
  npm start
  ```

## Biến môi trường

Sử dụng file `.env` với các biến sau:

- `PORT`: cổng backend (mặc định `3000`)
- `WEATHER_API_KEY`: API key của WeatherAPI
- `WEATHER_API_BASE_URL`: URL cơ bản của WeatherAPI (mặc định `https://api.weatherapi.com/v1`)
- `NODE_ENV`: `development` hoặc `production`
- `CORS_ORIGIN`: origin cho phép truy cập CORS (nếu không đặt, mặc định cho `http://localhost:5173` và `http://localhost:3000`)

## API chính

Backend cung cấp các endpoint dưới `/api/weather`, ví dụ:

- `GET /api/weather/current?q={location}`
- `GET /api/weather/forecast?q={location}&days={days}`
- `GET /api/weather/search?q={location}`

## Ghi chú

Nếu cần triển khai, hãy build frontend trước và cấu hình backend để phục vụ build tĩnh hoặc dùng proxy phù hợp.
