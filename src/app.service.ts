import { Injectable } from '@nestjs/common';
import * as QRCode from 'qrcode';

@Injectable()
export class AppService {
  // Fungsi untuk membuat QR Code berdasarkan ID Pesanan
  async generateOrderQR(orderId: string): Promise<string> {
    try {
      // Data yang akan disimpan di dalam QR (contoh: link pengecekan)
      const qrData = `https://sablon-system.com/check/${orderId}`;
      
      // Mengubah data menjadi gambar QR dalam format Base64
      const qrCodeImage = await QRCode.toDataURL(qrData);
      
      return qrCodeImage;
    } catch (err) {
      throw new Error('Gagal membuat QR Code');
    }
  }

  getHello(): string {
    return 'Selamat datang di Sistem Sablon!';
  }
}