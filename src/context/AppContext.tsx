import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BloodRequest, Hospital, User, SuccessStory } from '../types';
import { MOCK_HOSPITALS, MOCK_REQUESTS, currentUser, MOCK_SUCCESS_STORIES } from '../data/mockData';

interface AppContextType {
  user: User;
  hospitals: Hospital[];
  requests: BloodRequest[];
  successStories: SuccessStory[];
  addRequest: (request: Omit<BloodRequest, 'id' | 'createdAt' | 'authorId' | 'status'>) => void;
  toggleSaveRequest: (requestId: string) => void;
  toggleJoinCommunity: (hospitalId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(currentUser);
  const [hospitals] = useState<Hospital[]>(MOCK_HOSPITALS);
  const [requests, setRequests] = useState<BloodRequest[]>(MOCK_REQUESTS);
  const [successStories] = useState<SuccessStory[]>(MOCK_SUCCESS_STORIES);

  const addRequest = (newRequest: Omit<BloodRequest, 'id' | 'createdAt' | 'authorId' | 'status'>) => {
    const request: BloodRequest = {
      ...newRequest,
      id: Math.random().toString(36).substring(7),
      status: 'Active',
      createdAt: new Date().toISOString(),
      authorId: user.id,
    };
    setRequests(prev => [request, ...prev]);
  };

  const toggleSaveRequest = (requestId: string) => {
    setUser(prev => {
      const isSaved = prev.savedRequests.includes(requestId);
      return {
        ...prev,
        savedRequests: isSaved
          ? prev.savedRequests.filter(id => id !== requestId)
          : [...prev.savedRequests, requestId]
      };
    });
  };

  const toggleJoinCommunity = (hospitalId: string) => {
    setUser(prev => {
      const isJoined = prev.joinedCommunities.includes(hospitalId);
      return {
        ...prev,
        joinedCommunities: isJoined
          ? prev.joinedCommunities.filter(id => id !== hospitalId)
          : [...prev.joinedCommunities, hospitalId]
      };
    });
  };

  return (
    <AppContext.Provider value={{ user, hospitals, requests, successStories, addRequest, toggleSaveRequest, toggleJoinCommunity }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
