# Dockerfile
FROM node:18-alpine

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy package.json trước để tận dụng Docker cache
COPY package*.json ./

# Cài dependencies
RUN npm install --production

# Copy toàn bộ source code
COPY . .

# Expose port 3000
EXPOSE 3000

# Khởi động ứng dụng
CMD ["node", "app.js"]