export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type UrgencyLevel = 'Normal' | 'Urgent' | 'Very Urgent';
export type RequestStatus = 'Active' | 'Donor Found' | 'Blood Received' | 'Closed';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedCommunities: string[]; // Hospital IDs
  savedRequests: string[]; // Request IDs
}

export interface Hospital {
  id: string;
  name: string;
  division: string;
  district: string;
  membersCount: number;
  image: string;
}

export interface BloodRequest {
  id: string;
  patientName?: string;
  bloodGroup: BloodGroup;
  units: number;
  neededDate: string; // ISO string
  urgency: UrgencyLevel;
  hospitalId: string;
  guardianName: string;
  contactNumber: string;
  description?: string;
  status: RequestStatus;
  createdAt: string; // ISO string
  authorId: string;
}

export interface SuccessStory {
  id: string;
  authorName: string;
  authorRole: string;
  content: string;
  avatar: string;
}
