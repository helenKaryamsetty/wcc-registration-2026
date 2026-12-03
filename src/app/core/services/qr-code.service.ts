import { Injectable } from '@angular/core';
import QRCode from 'qrcode';

@Injectable({ providedIn: 'root' })
export class QrCodeService {
  /** Generates a QR (PNG data URL) encoding the unique registration code. */
  generate(registrationCode: string): Promise<string> {
    return QRCode.toDataURL(registrationCode, {
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 600,
      color: { dark: '#1a1a2e', light: '#ffffff' },
    });
  }
}
