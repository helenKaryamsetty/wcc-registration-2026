import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Registration } from '../models/registration.model';

@Injectable({ providedIn: 'root' })
export class TicketImageService {
  /** Draws a printable ticket (QR + details) and triggers a PNG download. */
  async download(registration: Registration, qrDataUrl: string): Promise<void> {
    const qr = await this.loadImage(qrDataUrl);
    const w = 800;
    const h = 1100;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#a3122f');
    bg.addColorStop(1, '#5e0616');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#fffaf0';
    this.roundRect(ctx, 40, 40, w - 80, h - 80, 36);
    ctx.fill();
    ctx.strokeStyle = '#c9993a';
    ctx.lineWidth = 4;
    this.roundRect(ctx, 56, 56, w - 112, h - 112, 28);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#c9993a';
    ctx.font = '600 24px Georgia, serif';
    ctx.fillText('NEW CITY CHURCH PRESENTS', w / 2, 130);
    ctx.fillStyle = '#7a0f26';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText("Women's Christmas", w / 2, 205);
    ctx.fillText('Carnival', w / 2, 270);

    ctx.drawImage(qr, (w - 460) / 2, 310, 460, 460);

    ctx.fillStyle = '#7a0f26';
    ctx.font = '600 22px Georgia, serif';
    ctx.fillText('REGISTRATION ID', w / 2, 820);
    ctx.font = 'bold 56px Georgia, serif';
    ctx.fillText(registration.registrationCode, w / 2, 885);

    ctx.fillStyle = '#2b2b35';
    ctx.font = '500 30px Georgia, serif';
    ctx.fillText(registration.fullName, w / 2, 940, w - 160);

    const e = environment.event;
    ctx.fillStyle = '#555';
    ctx.font = '24px Georgia, serif';
    ctx.fillText(`${e.date} · Gates open ${e.gates}`, w / 2, 1000);
    ctx.fillText(e.venue, w / 2, 1035);

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${registration.registrationCode}-ticket.png`;
    link.click();
  }

  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  private roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
