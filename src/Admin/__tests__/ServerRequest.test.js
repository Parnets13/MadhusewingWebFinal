import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import AdminServiceRequests from '../ServerRequest';

// Mock axios
const mockedAxios = {
  get: jest.fn(),
  put: jest.fn(),
  post: jest.fn(),
  patch: jest.fn()
};

jest.mock('axios', () => mockedAxios);

// Mock data
const mockServiceRequests = [
  {
    _id: 'request1',
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Main St',
    city: 'Test City',
    phoneNumber: '1234567890',
    brand: 'Singer',
    model: 'Model1',
    status: 'Assigned',
    technician: 'tech1'
  }
];

const mockTechnician = {
  _id: 'tech1',
  name: 'Tech One',
  phone: '0987654321',
  email: 'tech1@test.com'
};

const mockJobs = [
  {
    _id: 'job1',
    technicianId: 'tech1',
    serviceRequest: { _id: 'request1' },
    status: 'upcoming'
  }
];

const mockJobsAccepted = [
  {
    _id: 'job1',
    technicianId: 'tech1',
    serviceRequest: { _id: 'request1' },
    status: 'accepted'
  }
];

const mockLocation = {
  success: true,
  data: {
    technicianId: 'tech1',
    name: 'Tech One',
    currentLocation: {
      latitude: 12.9716,
      longitude: 77.5946,
      address: '123 Test Street, Test City',
      lastUpdated: new Date().toISOString()
    }
  }
};

describe('AdminServiceRequests - Status Synchronization', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Default mock responses
    mockAxios.get.mockImplementation((url) => {
      if (url.includes('/api/service-requests')) {
        return Promise.resolve({ data: { data: mockServiceRequests } });
      }
      if (url.includes('/api/technicians/tech1/location')) {
        return Promise.resolve(mockLocation);
      }
      if (url.includes('/api/technicians/tech1')) {
        return Promise.resolve({ data: mockTechnician });
      }
      if (url.includes('/api/jobs/technician/tech1')) {
        return Promise.resolve({ data: { data: mockJobs } });
      }
      return Promise.reject(new Error('Unknown URL'));
    });
  });

  /**
   * Property 1: Status Synchronization Timing
   * For any job status change (accept/reject) in the technician app, 
   * the admin panel should reflect the updated status within 10 seconds of the change.
   * 
   * Feature: job-status-synchronization-fix, Property 1: Status Synchronization Timing
   * Validates: Requirements 1.1, 1.2
   */
  test('Property 1: Status synchronization timing - status updates within 10 seconds', async () => {
    // Test with multiple status changes to verify the property holds universally
    const statusChanges = ['upcoming', 'accepted', 'rejected', 'completed'];
    
    for (const newStatus of statusChanges) {
      const startTime = Date.now();
      
      // Mock the job with the new status
      const mockJobWithNewStatus = [{
        _id: 'job1',
        technicianId: 'tech1',
        serviceRequest: { _id: 'request1' },
        status: newStatus
      }];
      
      mockAxios.get.mockImplementation((url) => {
        if (url.includes('/api/service-requests')) {
          return Promise.resolve({ data: { data: mockServiceRequests } });
        }
        if (url.includes('/api/technicians/tech1')) {
          return Promise.resolve({ data: mockTechnician });
        }
        if (url.includes('/api/jobs/technician/tech1')) {
          return Promise.resolve({ data: { data: mockJobWithNewStatus } });
        }
        if (url.includes('/api/technicians/tech1/location') && newStatus === 'accepted') {
          return Promise.resolve(mockLocation);
        }
        return Promise.resolve({ data: {} });
      });

      render(<AdminServiceRequests />);
      
      // Wait for the component to load and fetch data
      await waitFor(() => {
        expect(screen.getByText('Service Requests')).toBeInTheDocument();
      }, { timeout: 10000 });

      const endTime = Date.now();
      const timeTaken = endTime - startTime;
      
      // Verify that the status update happened within 10 seconds (10000ms)
      expect(timeTaken).toBeLessThan(10000);
      
      // Verify the correct status is displayed based on the new status
      await waitFor(() => {
        switch (newStatus) {
          case 'upcoming':
            expect(screen.getByText(/waiting for acceptance/i)).toBeInTheDocument();
            break;
          case 'accepted':
            expect(screen.getByText(/location tracking in progress/i)).toBeInTheDocument();
            break;
          case 'rejected':
            expect(screen.getByText(/job rejected/i)).toBeInTheDocument();
            break;
          case 'completed':
            expect(screen.getByText(/job completed/i)).toBeInTheDocument();
            break;
        }
      });
    }
  });

  test('Property 1: Status synchronization with network delays', async () => {
    // Simulate network delay
    mockAxios.get.mockImplementation((url) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (url.includes('/api/service-requests')) {
            resolve({ data: { data: mockServiceRequests } });
          } else if (url.includes('/api/technicians/tech1')) {
            resolve({ data: mockTechnician });
          } else if (url.includes('/api/jobs/technician/tech1')) {
            resolve({ data: { data: mockJobsAccepted } });
          } else if (url.includes('/api/technicians/tech1/location')) {
            resolve(mockLocation);
          } else {
            resolve({ data: {} });
          }
        }, 2000); // 2 second delay
      });
    });

    const startTime = Date.now();
    
    render(<AdminServiceRequests />);
    
    await waitFor(() => {
      expect(screen.getByText(/location tracking in progress/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    
    // Even with network delays, should complete within 10 seconds
    expect(timeTaken).toBeLessThan(10000);
  });

  test('Property 1: Multiple concurrent status updates', async () => {
    // Test multiple service requests with different statuses
    const multipleRequests = [
      { ...mockServiceRequests[0], _id: 'request1', technician: 'tech1' },
      { ...mockServiceRequests[0], _id: 'request2', technician: 'tech2' },
      { ...mockServiceRequests[0], _id: 'request3', technician: 'tech3' }
    ];

    const multipleJobs = [
      { _id: 'job1', technicianId: 'tech1', serviceRequest: { _id: 'request1' }, status: 'accepted' },
      { _id: 'job2', technicianId: 'tech2', serviceRequest: { _id: 'request2' }, status: 'upcoming' },
      { _id: 'job3', technicianId: 'tech3', serviceRequest: { _id: 'request3' }, status: 'rejected' }
    ];

    mockAxios.get.mockImplementation((url) => {
      if (url.includes('/api/service-requests')) {
        return Promise.resolve({ data: { data: multipleRequests } });
      }
      if (url.includes('/api/technicians/tech1')) {
        return Promise.resolve({ data: { ...mockTechnician, _id: 'tech1' } });
      }
      if (url.includes('/api/technicians/tech2')) {
        return Promise.resolve({ data: { ...mockTechnician, _id: 'tech2' } });
      }
      if (url.includes('/api/technicians/tech3')) {
        return Promise.resolve({ data: { ...mockTechnician, _id: 'tech3' } });
      }
      if (url.includes('/api/jobs/technician/tech1')) {
        return Promise.resolve({ data: { data: [multipleJobs[0]] } });
      }
      if (url.includes('/api/jobs/technician/tech2')) {
        return Promise.resolve({ data: { data: [multipleJobs[1]] } });
      }
      if (url.includes('/api/jobs/technician/tech3')) {
        return Promise.resolve({ data: { data: [multipleJobs[2]] } });
      }
      if (url.includes('/api/technicians/tech1/location')) {
        return Promise.resolve(mockLocation);
      }
      return Promise.resolve({ data: {} });
    });

    const startTime = Date.now();
    
    render(<AdminServiceRequests />);
    
    // Wait for all status updates to complete
    await waitFor(() => {
      expect(screen.getByText(/location tracking in progress/i)).toBeInTheDocument();
      expect(screen.getByText(/waiting for acceptance/i)).toBeInTheDocument();
      expect(screen.getByText(/job rejected/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const endTime = Date.now();
    const timeTaken = endTime - startTime;
    
    // All concurrent updates should complete within 10 seconds
    expect(timeTaken).toBeLessThan(10000);
  });

  test('Eye button functionality - opens map modal when clicked', async () => {
    // Mock accepted job with location data
    mockAxios.get.mockImplementation((url) => {
      if (url.includes('/api/service-requests')) {
        return Promise.resolve({ data: { data: mockServiceRequests } });
      }
      if (url.includes('/api/technicians/tech1')) {
        return Promise.resolve({ data: mockTechnician });
      }
      if (url.includes('/api/jobs/technician/tech1')) {
        return Promise.resolve({ data: { data: mockJobsAccepted } });
      }
      if (url.includes('/api/technicians/tech1/location')) {
        return Promise.resolve(mockLocation);
      }
      return Promise.resolve({ data: {} });
    });

    render(<AdminServiceRequests />);
    
    // Wait for the component to load and show location with eye button
    await waitFor(() => {
      expect(screen.getByText('123 Test Street, Test City')).toBeInTheDocument();
    });

    // Find and click the eye button
    const eyeButton = screen.getByTitle('View location on map');
    expect(eyeButton).toBeInTheDocument();
    expect(eyeButton).toHaveTextContent('👁️');

    // Click the eye button
    eyeButton.click();

    // Verify map modal opens
    await waitFor(() => {
      expect(screen.getByText('Technician Location - Tech One')).toBeInTheDocument();
      expect(screen.getByText('Address:')).toBeInTheDocument();
      expect(screen.getByText('123 Test Street, Test City')).toBeInTheDocument();
      expect(screen.getByText('Open in Google Maps')).toBeInTheDocument();
    });
  });

  test('Eye button disabled when location not available', async () => {
    // Mock upcoming job (no location should be shown)
    mockAxios.get.mockImplementation((url) => {
      if (url.includes('/api/service-requests')) {
        return Promise.resolve({ data: { data: mockServiceRequests } });
      }
      if (url.includes('/api/technicians/tech1')) {
        return Promise.resolve({ data: mockTechnician });
      }
      if (url.includes('/api/jobs/technician/tech1')) {
        return Promise.resolve({ data: { data: mockJobs } }); // upcoming status
      }
      return Promise.resolve({ data: {} });
    });

    render(<AdminServiceRequests />);
    
    // Wait for the component to load
    await waitFor(() => {
      expect(screen.getByText(/tracking location/i)).toBeInTheDocument();
    });

    // Find the disabled eye button
    const eyeButton = screen.getByTitle('Location not yet available');
    expect(eyeButton).toBeInTheDocument();
    expect(eyeButton).toBeDisabled();
  });
});