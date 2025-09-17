import React from 'react';
import { PageType } from '../App';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 0'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column'
            }}>
              <h2 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#4f46e5',
                margin: 0
              }}>FaithConnect</h2>
              <span style={{
                fontSize: '14px',
                color: '#6b7280',
                marginTop: '4px'
              }}>Church Giving & Management</span>
            </div>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <button
              onClick={() => setCurrentPage('give')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: currentPage === 'give' ? '#4f46e5' : 'transparent',
                color: currentPage === 'give' ? 'white' : '#4b5563',
                boxShadow: currentPage === 'give' ? '0 4px 6px rgba(79, 70, 229, 0.3)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (currentPage !== 'give') {
                  e.currentTarget.style.backgroundColor = '#eef2ff';
                  e.currentTarget.style.color = '#4f46e5';
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== 'give') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#4b5563';
                }
              }}
            >
              <span style={{ fontSize: '18px' }}>💝</span>
              <span>Give</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('events')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: currentPage === 'events' ? '#4f46e5' : 'transparent',
                color: currentPage === 'events' ? 'white' : '#4b5563',
                boxShadow: currentPage === 'events' ? '0 4px 6px rgba(79, 70, 229, 0.3)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (currentPage !== 'events') {
                  e.currentTarget.style.backgroundColor = '#eef2ff';
                  e.currentTarget.style.color = '#4f46e5';
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== 'events') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#4b5563';
                }
              }}
            >
              <span style={{ fontSize: '18px' }}>📅</span>
              <span>Events</span>
            </button>

            <button
              onClick={() => setCurrentPage('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '8px',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: currentPage === 'admin' ? '#4f46e5' : 'transparent',
                color: currentPage === 'admin' ? 'white' : '#4b5563',
                boxShadow: currentPage === 'admin' ? '0 4px 6px rgba(79, 70, 229, 0.3)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (currentPage !== 'admin') {
                  e.currentTarget.style.backgroundColor = '#eef2ff';
                  e.currentTarget.style.color = '#4f46e5';
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== 'admin') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#4b5563';
                }
              }}
            >
              <span style={{ fontSize: '18px' }}>📊</span>
              <span>Dashboard</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
