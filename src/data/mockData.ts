import { Hospital, BloodRequest, SuccessStory, User } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Mahfuzur Rahman',
  email: 'mahfuzur@example.com',
  avatar: 'https://i.pravatar.cc/150?u=mahfuzur',
  joinedCommunities: ['h1', 'h2'],
  savedRequests: ['r1'],
};

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: 'h1',
    name: 'Dhaka Medical College Hospital',
    division: 'Dhaka',
    district: 'Dhaka',
    membersCount: 12500,
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=200&h=120&auto=format&fit=crop',
  },
  {
    id: 'h2',
    name: 'Chattogram Medical College',
    division: 'Chattogram',
    district: 'Chattogram',
    membersCount: 8200,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=200&h=120&auto=format&fit=crop',
  },
  {
    id: 'h3',
    name: 'Sylhet MAG Osmani Medical College',
    division: 'Sylhet',
    district: 'Sylhet',
    membersCount: 6100,
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=200&h=120&auto=format&fit=crop',
  },
  {
    id: 'h4',
    name: 'National Medical College Hospital',
    division: 'Dhaka',
    district: 'Dhaka',
    membersCount: 4300,
    image: 'https://images.unsplash.com/photo-1587351021759-3e566d6af7cc?q=80&w=200&h=120&auto=format&fit=crop',
  },
  {
    id: 'h5',
    name: 'Rajshahi Medical College',
    division: 'Rajshahi',
    district: 'Rajshahi',
    membersCount: 5400,
    image: 'https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?q=80&w=200&h=120&auto=format&fit=crop',
  }
];

export const MOCK_REQUESTS: BloodRequest[] = [
  {
    id: 'r1',
    bloodGroup: 'B+',
    units: 2,
    neededDate: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    urgency: 'Urgent',
    hospitalId: 'h4',
    guardianName: 'Rahima Begum',
    contactNumber: '01700000001',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    authorId: 'u2',
  },
  {
    id: 'r2',
    bloodGroup: 'A-',
    units: 3,
    neededDate: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(), // 1 hour from now
    urgency: 'Very Urgent',
    hospitalId: 'h1',
    guardianName: 'Aminul Islam',
    contactNumber: '01700000002',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    authorId: 'u3',
  },
  {
    id: 'r3',
    bloodGroup: 'O+',
    units: 2,
    neededDate: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(), // 3 hours from now
    urgency: 'Urgent',
    hospitalId: 'h2',
    guardianName: 'Farida Akter',
    contactNumber: '01700000003',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    authorId: 'u4',
  },
  {
    id: 'r4',
    bloodGroup: 'AB+',
    units: 1,
    neededDate: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours from now
    urgency: 'Normal',
    hospitalId: 'h3',
    guardianName: 'Mostafa Kamal',
    contactNumber: '01700000004',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    authorId: 'u5',
  },
  {
    id: 'r5',
    bloodGroup: 'A+',
    units: 1,
    neededDate: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    urgency: 'Urgent',
    hospitalId: 'h4',
    guardianName: 'Salma Begum',
    contactNumber: '01700000005',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    authorId: 'u6',
  },
  {
    id: 'r6',
    bloodGroup: 'O-',
    units: 4,
    neededDate: new Date(Date.now() + 0.5 * 60 * 60 * 1000).toISOString(),
    urgency: 'Very Urgent',
    hospitalId: 'h1',
    guardianName: 'Kamrul Hasan',
    contactNumber: '01700000006',
    status: 'Active',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    authorId: 'u7',
  }
];

export const MOCK_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 's1',
    authorName: 'Sabbir Hossain',
    authorRole: 'Patient Guardian',
    content: 'I got blood in just 20 minutes when I posted a request. This community is amazing!',
    avatar: 'https://i.pravatar.cc/150?u=sabbir',
  }
];
