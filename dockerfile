FROM node:23-alpine

WORKDIR /app

# 1. Instal dependencies (dipisah agar build cepat karena caching)
COPY package*.json ./
RUN npm install

# 2. Salin semua file project
COPY . .

# 3. Atur izin script entrypoint
RUN chmod +x entrypoint.sh

# 4. Expose port
EXPOSE 5000

# 5. Jalankan Entrypoint (TIDAK butuh CMD lagi jika entrypoint sudah menjalankan aplikasi)
ENTRYPOINT ["./entrypoint.sh"]
