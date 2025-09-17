import React, { useState } from 'react';
import Navbar from './components/Navbar';
import GivingFlow from './components/GivingFlow';
import Events from './components/Events';
import AdminDashboard from './components/AdminDashboard';

export type PageType = 'give' | 'events' | 'admin';

export interface Donation {
  id: string;
  amount: number;
  frequency: 'once' | 'weekly' | 'monthly';
  purpose: string;
  anonymous: boolean;
  timestamp: string;
  donorName?: string;
}

export interface Event {
  id: string;
  title: string;
  type: 'service' | 'study' | 'fellowship' | 'outreach';
  date: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  capacity: number;
}

export interface Attendance {
  id: string;
  eventId: string;
  attendeeName: string;
  checkInTime: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('give');
  
  const [donations, setDonations] = useState<Donation[]>([
    {
      id: '1',
      amount: 100,
      frequency: 'monthly',
      purpose: 'General Fund',
      anonymous: false,
      timestamp: '2024-01-15T10:30:00Z',
      donorName: 'John Smith'
    },
    {
      id: '2',
      amount: 50,
      frequency: 'once',
      purpose: 'Youth Ministry',
      anonymous: true,
      timestamp: '2024-01-14T14:20:00Z'
    },
    {
      id: '3',
      amount: 75,
      frequency: 'weekly',
      purpose: 'Outreach',
      anonymous: false,
      timestamp: '2024-01-13T09:15:00Z',
      donorName: 'Mary Johnson'
    }
  ]);

  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Sunday Morning Service',
      type: 'service',
      date: '2024-01-21',
      time: '10:00 AM',
      location: 'Main Sanctuary',
      description: 'Join us for worship, prayer, and biblical teaching.',
      attendees: 245,
      capacity: 300
    },
    {
      id: '2',
      title: 'Bible Study',
      type: 'study',
      date: '2024-01-18',
      time: '7:00 PM',
      location: 'Fellowship Hall',
      description: 'Weekly Bible study exploring the book of Romans.',
      attendees: 42,
      capacity: 60
    },
    {
      id: '3',
      title: 'Youth Fellowship',
      type: 'fellowship',
      date: '2024-01-19',
      time: '6:30 PM',
      location: 'Youth Center',
      description: 'Fun activities and fellowship for teens.',
      attendees: 28,
      capacity: 40
    },
    {
      id: '4',
      title: 'Community Outreach',
      type: 'outreach',
      date: '2024-01-20',
      time: '9:00 AM',
      location: 'City Park',
      description: 'Serving our community with food and prayer.',
      attendees: 18,
      capacity: 25
    }
  ]);

  const [attendanceRecords, setAttendanceRecords] = useState<Attendance[]>([
    {
      id: '1',
      eventId: '1',
      attendeeName: 'John Smith',
      checkInTime: '2024-01-21T09:45:00Z'
    },
    {
      id: '2',
      eventId: '1',
      attendeeName: 'Mary Johnson',
      checkInTime: '2024-01-21T09:50:00Z'
    },
    {
      id: '3',
      eventId: '2',
      attendeeName: 'David Wilson',
      checkInTime: '2024-01-18T18:55:00Z'
    }
  ]);

  const handleDonation = (donation: Omit<Donation, 'id' | 'timestamp'>) => {
    const newDonation: Donation = {
      ...donation,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setDonations([newDonation, ...donations]);
  };

  const handleCheckIn = (eventId: string, attendeeName: string) => {
    const newAttendance: Attendance = {
      id: Date.now().toString(),
      eventId,
      attendeeName,
      checkInTime: new Date().toISOString()
    };
    
    setAttendanceRecords([newAttendance, ...attendanceRecords]);
    
    // Update event attendee count
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, attendees: event.attendees + 1 }
        : event
    ));
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '32px 24px'
      }}>
        {currentPage === 'give' && (
          <GivingFlow onDonation={handleDonation} />
        )}
        
        {currentPage === 'events' && (
          <Events events={events} onCheckIn={handleCheckIn} />
        )}
        
        {currentPage === 'admin' && (
          <AdminDashboard 
            donations={donations}
            events={events}
            attendanceRecords={attendanceRecords}
          />
        )}
      </main>
    </div>
  );
}

export default App;
