@echo off
title Sistem Pelayanan Surat Desa Sindangjawa
echo ========================================================
echo   SISTEM PELAYANAN SURAT DESA SINDANGJAWA
echo   Kantor Desa Sindangjawa, Kec. Cibingbin, Kab. Kuningan
echo ========================================================
echo.
echo Membuka aplikasi di browser...
start http://localhost:8080
echo.
echo Menjalankan web server lokal di port 8080...
echo (Jangan tutup jendela ini selama menggunakan aplikasi)
echo.
python -m http.server 8080
pause
