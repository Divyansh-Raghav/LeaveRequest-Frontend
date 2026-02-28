import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceRequestService } from '../../services/service-request.service';

@Component({
  selector: 'app-service-requests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './service-requests.component.html'
})
export class ServiceRequestsComponent implements OnInit {
  serviceRequests: any[] = [];
  
  // Filter properties
  filterUserId: number | undefined;
  filterStatus: string = '';
  
  // Create form properties
  title: string = '';
  description: string = '';
  priority: string = 'Medium';
  createdByUserId: number | undefined;
  
  // Modal properties
  selectedRequestId: number = 0;
  newStatus: string = 'Open';
  assignToUserId: number | undefined;
  
  // Messages
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private serviceRequestService: ServiceRequestService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadAllServiceRequests();
  }

  loadAllServiceRequests(): void {
    console.log('Loading service requests...');
    this.serviceRequestService.getAllServiceRequests().subscribe({
      next: (data) => {
        console.log('Service requests loaded:', data);
        this.serviceRequests = data;
        if (this.serviceRequests && this.serviceRequests.length > 0) {
          this.successMessage = `Loaded ${this.serviceRequests.length} service request(s)`;
        } else {
          this.errorMessage = 'No service requests found. Create your first request below!';
        }
      },
      error: (error) => {
        this.errorMessage = `Failed to load service requests. Make sure your backend is running on https://localhost:7232. Error: ${error.message || error.statusText || 'Unknown error'}`;
        console.error('Error loading service requests:', error);
        console.error('Full error details:', JSON.stringify(error, null, 2));
      }
    });
  }

  applyFilters(): void {
    this.serviceRequestService.getServiceRequestsByFilters(this.filterUserId, this.filterStatus).subscribe({
      next: (data) => {
        this.serviceRequests = data;
        this.successMessage = 'Filters applied successfully';
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Failed to apply filters';
        this.successMessage = '';
        console.error('Error applying filters:', error);
      }
    });
  }

  clearFilters(): void {
    this.filterUserId = undefined;
    this.filterStatus = '';
    this.loadAllServiceRequests();
    this.successMessage = 'Filters cleared';
    this.errorMessage = '';
  }

  createServiceRequest(): void {
    if (!this.title || !this.description || !this.priority || !this.createdByUserId) {
      this.errorMessage = 'Please fill in all fields';
      this.successMessage = '';
      return;
    }

    this.serviceRequestService.createServiceRequest(
      this.title, 
      this.description, 
      this.priority, 
      this.createdByUserId
    ).subscribe({
      next: (response) => {
        this.successMessage = 'Service request created successfully';
        this.errorMessage = '';
        this.title = '';
        this.description = '';
        this.priority = 'Medium';
        this.createdByUserId = undefined;
        this.loadAllServiceRequests();
      },
      error: (error) => {
        this.errorMessage = 'Failed to create service request';
        this.successMessage = '';
        console.error('Error creating service request:', error);
      }
    });
  }

  openUpdateStatusModal(requestId: number, currentStatus: string): void {
    this.selectedRequestId = requestId;
    this.newStatus = currentStatus || 'Open';
  }

  updateStatus(): void {
    if (!this.selectedRequestId || !this.newStatus) {
      this.errorMessage = 'Invalid status update request';
      return;
    }

    this.serviceRequestService.updateServiceRequestStatus(this.selectedRequestId, this.newStatus).subscribe({
      next: (response) => {
        this.successMessage = 'Status updated successfully';
        this.errorMessage = '';
        this.loadAllServiceRequests();
        this.closeModal('updateStatusModal');
      },
      error: (error) => {
        this.errorMessage = 'Failed to update status';
        this.successMessage = '';
        console.error('Error updating status:', error);
      }
    });
  }

  openAssignModal(requestId: number): void {
    this.selectedRequestId = requestId;
    this.assignToUserId = undefined;
  }

  assignRequest(): void {
    if (!this.selectedRequestId || !this.assignToUserId) {
      this.errorMessage = 'Please enter a valid User ID';
      return;
    }

    this.serviceRequestService.assignServiceRequest(this.selectedRequestId, this.assignToUserId).subscribe({
      next: (response) => {
        this.successMessage = 'Service request assigned successfully';
        this.errorMessage = '';
        this.loadAllServiceRequests();
        this.closeModal('assignModal');
      },
      error: (error) => {
        this.errorMessage = 'Failed to assign service request';
        this.successMessage = '';
        console.error('Error assigning service request:', error);
      }
    });
  }

  closeModal(modalId: string): void {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
  }
}
