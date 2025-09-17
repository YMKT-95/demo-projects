import React, { useState, useEffect } from 'react';
import { Donation, Event, Attendance } from '../App';

interface AdminDashboardProps {
  donations: Donation[];
  events: Event[];
  attendanceRecords: Attendance[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ donations, events, attendanceRecords }) => {
  const [animateCards, setAnimateCards] = useState(false);

  // Animation effect
  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Calculate statistics
  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
  const monthlyRecurring = donations.filter(d => d.frequency === 'monthly').reduce((sum, d) => sum + d.amount, 0);
  const averageAttendance = events.length > 0 ? Math.round(events.reduce((sum, e) => sum + e.attendees, 0) / events.length) : 0;
  const activeEvents = events.length;
  
  const donationsByPurpose = donations.reduce((acc, donation) => {
    acc[donation.purpose] = (acc[donation.purpose] || 0) + donation.amount;
    return acc;
  }, {} as Record<string, number>);

  const exportData = (type: 'donations' | 'attendance') => {
    let csvContent = '';
    let filename = '';

    if (type === 'donations') {
      const headers = ['Date', 'Amount', 'Frequency', 'Purpose', 'Donor', 'Anonymous'];
      csvContent = [
        headers.join(','),
        ...donations.map(d => [
          new Date(d.timestamp).toLocaleDateString(),
          d.amount,
          d.frequency,
          `"${d.purpose}"`,
          d.anonymous ? 'Anonymous' : (d.donorName || 'Unknown'),
          d.anonymous ? 'Yes' : 'No'
        ].join(','))
      ].join('\n');
      filename = `donations-${new Date().toISOString().split('T')[0]}.csv`;
    } else {
      const headers = ['Event', 'Attendee', 'Check-in Time'];
      csvContent = [
        headers.join(','),
        ...attendanceRecords.map(a => {
          const event = events.find(e => e.id === a.eventId);
          return [
            `"${event?.title || 'Unknown Event'}"`,
            `"${a.attendeeName}"`,
            new Date(a.checkInTime).toLocaleString()
          ].join(',');
        })
      ].join('\n');
      filename = `attendance-${new Date().toISOString().split('T')[0]}.csv`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '48px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '16px',
          filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
          margin: 0
        }}>
          Admin Dashboard
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255, 255, 255, 0.9)',
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
          maxWidth: '672px',
          margin: '16px auto 0',
          lineHeight: '1.6'
        }}>
          Church management and analytics
        </p>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {[
          { label: 'Total Donations', value: `$${totalDonations}`, icon: '💰', color: '#10b981' },
          { label: 'Monthly Recurring', value: `$${monthlyRecurring}`, icon: '🔄', color: '#3b82f6' },
          { label: 'Avg Attendance', value: averageAttendance.toString(), icon: '👥', color: '#8b5cf6' },
          { label: 'Active Events', value: activeEvents.toString(), icon: '📅', color: '#f59e0b' }
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="card"
            style={{
              padding: '24px',
              textAlign: 'center',
              transition: 'all 0.5s ease',
              transitionDelay: `${index * 100}ms`,
              opacity: animateCards ? 1 : 0,
              transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
            }}
          >
            <div style={{
              fontSize: '32px',
              marginBottom: '12px'
            }}>
              {stat.icon}
            </div>
            <div style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: stat.color,
              marginBottom: '8px'
            }}>
              {stat.value}
            </div>
            <div style={{
              fontSize: '14px',
              color: '#6b7280',
              fontWeight: '500'
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Data Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth >= 1024 ? '2fr 1fr' : '1fr',
        gap: '32px'
      }}>
        {/* Donations by Purpose */}
        <div
          className="card"
          style={{
            padding: '32px',
            transition: 'all 0.5s ease',
            transitionDelay: '500ms',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1f2937',
              margin: 0
            }}>
              Donations by Purpose
            </h2>
            <button
              onClick={() => exportData('donations')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                backgroundColor: '#f3f4f6',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                color: '#374151',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
            >
              <span>📊</span>
              Export
            </button>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {Object.entries(donationsByPurpose)
              .sort(([,a], [,b]) => b - a)
              .map(([purpose, amount], index) => {
                const percentage = ((amount / totalDonations) * 100).toFixed(1);
                return (
                  <div key={purpose} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      flex: 1
                    }}>
                      <div style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#1f2937'
                      }}>
                        {purpose}
                      </div>
                      <div style={{
                        flex: 1,
                        height: '8px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%',
                          backgroundColor: `hsl(${index * 60}, 70%, 50%)`,
                          width: `${percentage}%`,
                          transition: 'width 1s ease',
                          transitionDelay: `${700 + index * 100}ms`
                        }} />
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      minWidth: '120px',
                      justifyContent: 'flex-end'
                    }}>
                      <span style={{
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: '#1f2937'
                      }}>
                        ${amount}
                      </span>
                      <span style={{
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        ({percentage}%)
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className="card"
          style={{
            padding: '32px',
            transition: 'all 0.5s ease',
            transitionDelay: '600ms',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#1f2937',
              margin: 0
            }}>
              Recent Activity
            </h2>
            <button
              onClick={() => exportData('attendance')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                backgroundColor: '#f3f4f6',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                color: '#374151',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e5e7eb';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
            >
              <span>📋</span>
              Export
            </button>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {/* Recent Donations */}
            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '12px',
                margin: 0
              }}>
                Recent Donations
              </h3>
              {donations.slice(-5).reverse().map((donation, index) => (
                <div key={donation.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 0',
                  borderBottom: index < 4 ? '1px solid #f3f4f6' : 'none'
                }}>
                  <div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#1f2937'
                    }}>
                      ${donation.amount} - {donation.purpose}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b7280'
                    }}>
                      {new Date(donation.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: '#10b981',
                    backgroundColor: '#dcfce7',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}>
                    {donation.frequency}
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Check-ins */}
            <div>
              <h3 style={{
                fontSize: '16px',
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: '12px',
                margin: 0
              }}>
                Recent Check-ins
              </h3>
              {attendanceRecords.slice(-5).reverse().map((attendance, index) => {
                const event = events.find(e => e.id === attendance.eventId);
                return (
                  <div key={attendance.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: index < 4 ? '1px solid #f3f4f6' : 'none'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#1f2937'
                      }}>
                        {attendance.attendeeName}
                      </div>
                      <div style={{
                        fontSize: '12px',
                        color: '#6b7280'
                      }}>
                        {event?.title || 'Unknown Event'}
                      </div>
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b7280'
                    }}>
                      {new Date(attendance.checkInTime).toLocaleDateString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

