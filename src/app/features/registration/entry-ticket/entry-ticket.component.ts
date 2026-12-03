import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Registration } from '../../../core/models/registration.model';
import { TicketImageService } from '../../../core/services/ticket-image.service';

@Component({
  selector: 'app-entry-ticket',
  standalone: true,
  templateUrl: './entry-ticket.component.html',
  styleUrl: './entry-ticket.component.css',
})
export class EntryTicketComponent {
  @Input({ required: true }) registration!: Registration;
  @Input({ required: true }) qrDataUrl!: string;
  @Output() registerAnother = new EventEmitter<void>();

  private readonly ticketImage = inject(TicketImageService);
  readonly event = environment.event;

  download(): Promise<void> {
    return this.ticketImage.download(this.registration, this.qrDataUrl);
  }
}
