#!/bin/sh
#!/bin/sh

# Keluar segera jika ada perintah yang gagal
set -e

echo "🚀 Menunggu database siap..."
# Gunakan cara sederhana untuk menunggu (atau pakai tool wait-for-it)
sleep 10

# JANGAN generate di sini kecuali Anda tahu risikonya.
# Cukup jalankan migrasi yang sudah ada:
echo "🛠 Menjalankan migrasi database..."
npm run migration:run

echo "📦 Memulai aplikasi..."
# Gunakan exec agar aplikasi menjadi proses utama (PID 1)
exec npx tsx src/index.ts
