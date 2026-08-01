import { inject, Injectable } from '@angular/core';

import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private readonly messageService: MessageService = inject(MessageService);

      public toastSuccess(details: string): void {
    this.messageService.add({
      severity: 'success',
      summary: details,
      life: 3000
    });
  }

  public toastError(details: string): void {
    this.messageService.add({
      severity: 'danger',
      summary: details,
      life: 3000
    });
  }

  public toastInfo(details: string): void {
    this.messageService.add({
      severity: 'info',
      summary: details,
      life: 3000
    });
  }

  public toastWarning(details: string): void {
    this.messageService.add({
      severity: 'warn',
      summary: details,
      life: 3000
    })
  }
}
