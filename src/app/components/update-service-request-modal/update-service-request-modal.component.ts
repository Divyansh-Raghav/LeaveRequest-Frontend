import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-service-request-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-service-request-modal.component.html'
})
export class UpdateServiceRequestModalComponent {
  @Input() requestId: number = 0;
  @Input() currentStatus: string = 'Open';
  @Input() currentAssignedTo: number | null = null;

  @Output() updateConfirmed = new EventEmitter<{id: number, status: string, assignedToUserId: number | null}>();
  @Output() cancelled = new EventEmitter<void>();

  selectedStatus: string = 'Open';
  assignedToUserId: number | null = null;

  ngOnInit(): void {
    this.selectedStatus = this.currentStatus;
    this.assignedToUserId = this.currentAssignedTo;
  }

  onUpdate(): void {
    this.updateConfirmed.emit({
      id: this.requestId,
      status: this.selectedStatus,
      assignedToUserId: this.assignedToUserId
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
