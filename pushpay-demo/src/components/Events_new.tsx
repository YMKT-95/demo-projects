import React, { useState, useEffect } from 'react';
import { Event } from '../App';

interface EventsProps {
  events: Event[];
  onCheckIn: (eventId: string, attendeeName: string) => void;
}

const Events: React.FC<EventsProps> = ({ events, onCheckIn }) => {
  const [checkInModal, setCheckInModal] = useState<{ eventId: string; eventTitle: string } | null>(null);
  const [attendeeName, setAttendeeName] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [animateCards, setAnimateCards] = useState(false);

  // Animation effect
  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleCheckIn = () => {
    if (checkInModal && attendeeName.trim()) {
      onCheckIn(checkInModal.eventId, attendeeName);
      setAttendeeName('');
      setCheckInModal(null);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'service': return '⛪';
      case 'study': return '📚';
      case 'fellowship': return '👥';
      case 'outreach': return '🤝';
      default: return '📅';
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'service': return { bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' };
      case 'study': return { bg: '#f0fdf4', border: '#bbf7d0', text: '#166534' };
      case 'fellowship': return { bg: '#faf5ff', border: '#d8b4fe', text: '#7c3aed' };
      case 'outreach': return { bg: '#fff7ed', border: '#fed7aa', text: '#c2410c' };
      default: return { bg: '#f9fafb', border: '#e5e7eb', text: '#374151' };
    }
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
          Church Events
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255, 255, 255, 0.9)',
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
          maxWidth: '672px',
          margin: '16px auto 0',
          lineHeight: '1.6'
        }}>
          Join us in worship, learning, and fellowship
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div style={{
          backgroundColor: '#dcfce7',
          border: '1px solid #bbf7d0',
          color: '#166534',
          padding: '16px',
          borderRadius: '8px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span>✓</span>
          Successfully checked in!
        </div>
      )}

      {/* Events Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px'
      }}>
        {events.map((event, index) => {
          const colors = getEventColor(event.type);
          return (
            <div 
              key={event.id} 
              className="card"
              style={{
                padding: '24px',
                transition: 'all 0.5s ease',
                transitionDelay: `${index * 150}ms`,
                opacity: animateCards ? 1 : 0,
                transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
              }}
            >
              {/* Event Header */}
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <div style={{
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: colors.bg,
                    border: `1px solid ${colors.border}`,
                    fontSize: '20px'
                  }}>
                    {getEventIcon(event.type)}
                  </div>
                  <div>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: '#1f2937',
                      margin: 0,
                      marginBottom: '4px'
                    }}>
                      {event.title}
                    </h3>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      color: colors.text,
                      backgroundColor: colors.bg,
                      border: `1px solid ${colors.border}`,
                      padding: '2px 8px',
                      borderRadius: '12px'
                    }}>
                      {event.type}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => setCheckInModal({ eventId: event.id, eventTitle: event.title })}
                  style={{
                    backgroundColor: '#4f46e5',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#3730a3';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#4f46e5';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Check In
                </button>
              </div>

              {/* Event Details */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <span>📅</span>
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <span>🕐</span>
                  <span>{event.time}</span>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <span>📍</span>
                  <span>{event.location}</span>
                </div>
              </div>

              {/* Event Description */}
              <p style={{
                color: '#4b5563',
                fontSize: '14px',
                lineHeight: '1.5',
                marginBottom: '16px',
                margin: 0
              }}>
                {event.description}
              </p>

              {/* Attendance Info */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid #f3f4f6'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <span>👥</span>
                  <span>{event.attendees}/{event.capacity} attending</span>
                </div>
                
                {/* Attendance Progress Bar */}
                <div style={{
                  width: '100px',
                  height: '6px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${Math.min((event.attendees / event.capacity) * 100, 100)}%`,
                    height: '100%',
                    backgroundColor: event.attendees >= event.capacity ? '#ef4444' : '#10b981',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Check-in Modal */}
      {checkInModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
            maxWidth: '400px',
            width: '90%'
          }}>
            <h3 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '8px',
              margin: 0
            }}>
              Check In
            </h3>
            <p style={{
              color: '#6b7280',
              marginBottom: '24px',
              margin: 0
            }}>
              {checkInModal.eventTitle}
            </p>
            
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Your Name
              </label>
              <input
                type="text"
                value={attendeeName}
                onChange={(e) => setAttendeeName(e.target.value)}
                placeholder="Enter your name"
                className="form-input"
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '16px',
                  backgroundColor: '#ffffff',
                  boxSizing: 'border-box'
                }}
                onKeyPress={(e) => e.key === 'Enter' && handleCheckIn()}
              />
            </div>
            
            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              <button
                onClick={() => {
                  setCheckInModal(null);
                  setAttendeeName('');
                }}
                className="btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button
                onClick={handleCheckIn}
                disabled={!attendeeName.trim()}
                className="btn-primary"
                style={{
                  flex: 1,
                  opacity: attendeeName.trim() ? 1 : 0.5,
                  cursor: attendeeName.trim() ? 'pointer' : 'not-allowed'
                }}
              >
                Check In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;

