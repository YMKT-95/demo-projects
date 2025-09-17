import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import RFPForm from './components/RFPForm';
import RFPDetail from './components/RFPDetail';
import SupplierQuote from './components/SupplierQuote';
import AuditLog from './components/AuditLog';

export type PageType = 'dashboard' | 'new-rfp' | 'rfp-detail' | 'supplier-quote' | 'audit';
export type UserRole = 'repairer' | 'supplier';

export interface RFP {
  id: string;
  title: string;
  vehicleInfo: {
    make: string;
    model: string;
    year: string;
    vin: string;
  };
  partName: string;
  urgency: 'low' | 'medium' | 'high';
  description: string;
  status: 'open' | 'bidding' | 'review' | 'awarded' | 'closed';
  createdAt: string;
  biddingEnds: string;
  quotes: Quote[];
}

export interface Quote {
  id: string;
  supplierId: string;
  supplierName: string;
  price: number;
  deliveryTime: string;
  warranty: string;
  notes: string;
  submittedAt: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  rfpId?: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('repairer');
  const [selectedRFP, setSelectedRFP] = useState<RFP | null>(null);
  const [animateCards, setAnimateCards] = useState(false);

  // Animation effect
  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Sample data
  const [rfps, setRfps] = useState<RFP[]>([
    {
      id: '1',
      title: 'Front Bumper - Honda Civic 2020',
      vehicleInfo: {
        make: 'Honda',
        model: 'Civic',
        year: '2020',
        vin: 'JHMFC1F16KX123456'
      },
      partName: 'Front Bumper Assembly',
      urgency: 'high',
      description: 'Need replacement front bumper after minor collision. OEM or high-quality aftermarket acceptable.',
      status: 'bidding',
      createdAt: '2024-01-15T09:00:00Z',
      biddingEnds: '2024-01-17T17:00:00Z',
      quotes: [
        {
          id: '1',
          supplierId: 'sup1',
          supplierName: 'Auckland Auto Parts',
          price: 485,
          deliveryTime: '2-3 business days',
          warranty: '12 months',
          notes: 'OEM Honda part with full warranty',
          submittedAt: '2024-01-15T14:30:00Z'
        },
        {
          id: '2', 
          supplierId: 'sup2',
          supplierName: 'Premium Parts Ltd',
          price: 420,
          deliveryTime: '3-5 business days',
          warranty: '6 months',
          notes: 'High-quality aftermarket, excellent fit',
          submittedAt: '2024-01-15T16:45:00Z'
        }
      ]
    },
    {
      id: '2',
      title: 'Headlight Assembly - Toyota Camry 2019',
      vehicleInfo: {
        make: 'Toyota',
        model: 'Camry',
        year: '2019',
        vin: 'JTNB11HK5K3123789'
      },
      partName: 'LED Headlight Assembly (Right)',
      urgency: 'medium',
      description: 'Right headlight damaged, need LED assembly replacement.',
      status: 'open',
      createdAt: '2024-01-16T11:20:00Z',
      biddingEnds: '2024-01-18T17:00:00Z',
      quotes: []
    }
  ]);

  const auditLog: AuditEntry[] = [
    {
      id: '1',
      timestamp: '2024-01-16T14:30:00Z',
      user: 'Premium Parts Ltd',
      action: 'Quote Submitted',
      details: 'Submitted quote for RFP #1 - $420 NZD',
      rfpId: '1'
    },
    {
      id: '2',
      timestamp: '2024-01-15T14:30:00Z', 
      user: 'Auckland Auto Parts',
      action: 'Quote Submitted',
      details: 'Submitted quote for RFP #1 - $485 NZD',
      rfpId: '1'
    },
    {
      id: '3',
      timestamp: '2024-01-15T09:00:00Z',
      user: 'Mike\'s Auto Repair',
      action: 'RFP Created',
      details: 'Created RFP #1 for Honda Civic Front Bumper',
      rfpId: '1'
    }
  ];

  const handleRFPSubmit = (rfpData: Omit<RFP, 'id' | 'status' | 'createdAt' | 'biddingEnds' | 'quotes'>) => {
    const newRFP: RFP = {
      ...rfpData,
      id: (rfps.length + 1).toString(),
      status: 'open',
      createdAt: new Date().toISOString(),
      biddingEnds: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      quotes: []
    };
    
    setRfps([...rfps, newRFP]);
    setCurrentPage('dashboard');
  };

  const handleQuoteSubmit = (rfpId: string, quoteData: Omit<Quote, 'id' | 'submittedAt'>) => {
    const newQuote: Quote = {
      ...quoteData,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString()
    };

    setRfps(rfps.map(rfp => 
      rfp.id === rfpId 
        ? { ...rfp, quotes: [...rfp.quotes, newQuote], status: 'bidding' as const }
        : rfp
    ));
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        userRole={userRole}
        setUserRole={setUserRole}
      />
      
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '32px 24px'
      }}>
        {currentPage === 'dashboard' && (
          <div>
            {/* Header Section */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '32px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h1 style={{
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '8px',
                    margin: 0
                  }}>
                    {userRole === 'repairer' ? 'My RFPs' : 'Available RFPs'}
                  </h1>
                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '16px',
                    margin: 0,
                    marginTop: '8px'
                  }}>
                    {userRole === 'repairer' 
                      ? 'Manage your parts requests and review quotes'
                      : 'Browse open RFPs and submit competitive quotes'
                    }
                  </p>
                </div>
                
                {userRole === 'repairer' && (
                  <button
                    onClick={() => setCurrentPage('new-rfp')}
                    className="btn-primary"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span>+</span>
                    <span>New RFP</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              marginBottom: '32px'
            }}>
              {[
                { value: rfps.length, label: 'Active RFPs' },
                { value: rfps.reduce((sum, rfp) => sum + rfp.quotes.length, 0), label: 'Total Quotes' },
                { value: rfps.filter(rfp => rfp.status === 'bidding').length, label: 'Open for Bidding' },
                { value: `$${rfps.reduce((sum, rfp) => sum + (rfp.quotes.length > 0 ? Math.min(...rfp.quotes.map(q => q.price)) : 0), 0).toLocaleString()}`, label: 'Best Quotes Total' }
              ].map((stat, index) => (
                <div 
                  key={index}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                    padding: '16px',
                    textAlign: 'center',
                    transition: 'all 0.5s ease',
                    transitionDelay: `${index * 100}ms`,
                    opacity: animateCards ? 1 : 0,
                    transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
                  }}
                >
                  <div style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '4px'
                  }}>{stat.value}</div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontSize: '14px'
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* RFP List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {rfps.map((rfp, index) => (
                <div 
                  key={rfp.id} 
                  className="card"
                  style={{
                    padding: '24px',
                    cursor: 'pointer',
                    transition: 'all 0.5s ease',
                    transitionDelay: `${500 + (index * 150)}ms`,
                    opacity: animateCards ? 1 : 0,
                    transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
                  }}
                  onClick={() => {
                    setSelectedRFP(rfp);
                    setCurrentPage('rfp-detail');
                  }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: '16px'
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '8px'
                      }}>
                        <h3 style={{
                          fontSize: '20px',
                          fontWeight: 'bold',
                          color: '#1f2937',
                          margin: 0
                        }}>{rfp.title}</h3>
                        <span className={`status-badge status-${rfp.status}`}>
                          {rfp.status}
                        </span>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '500',
                          backgroundColor: rfp.urgency === 'high' ? '#fef2f2' : rfp.urgency === 'medium' ? '#fefce8' : '#f0fdf4',
                          color: rfp.urgency === 'high' ? '#dc2626' : rfp.urgency === 'medium' ? '#ca8a04' : '#166534'
                        }}>
                          {rfp.urgency.toUpperCase()} PRIORITY
                        </span>
                      </div>
                      
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '16px',
                        fontSize: '14px',
                        color: '#4b5563',
                        marginBottom: '12px'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{ color: '#9ca3af' }}>🚗</span>
                          <span>{rfp.vehicleInfo.make} {rfp.vehicleInfo.model} {rfp.vehicleInfo.year}</span>
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{ color: '#9ca3af' }}>⚙️</span>
                          <span>{rfp.partName}</span>
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{ color: '#9ca3af' }}>⏰</span>
                          <span>Ends: {new Date(rfp.biddingEnds).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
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
                      gap: '16px'
                    }}>
                      <span style={{
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        💬 {rfp.quotes.length} quotes received
                      </span>
                      {rfp.quotes.length > 0 && (
                        <span style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: '#059669'
                        }}>
                          Best: ${Math.min(...rfp.quotes.map(q => q.price)).toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <button style={{
                        fontSize: '14px',
                        color: '#3b82f6',
                        fontWeight: '500',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'color 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1d4ed8';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#3b82f6';
                      }}>
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === 'new-rfp' && (
          <RFPForm onSubmit={handleRFPSubmit} onCancel={() => setCurrentPage('dashboard')} />
        )}

        {currentPage === 'rfp-detail' && selectedRFP && (
          <RFPDetail 
            rfp={selectedRFP} 
            userRole={userRole}
            onBack={() => setCurrentPage('dashboard')}
            onQuote={() => setCurrentPage('supplier-quote')}
          />
        )}

        {currentPage === 'supplier-quote' && selectedRFP && (
          <SupplierQuote
            rfp={selectedRFP}
            onSubmit={(quoteData) => {
              handleQuoteSubmit(selectedRFP.id, quoteData);
              setCurrentPage('rfp-detail');
            }}
            onCancel={() => setCurrentPage('rfp-detail')}
          />
        )}

        {currentPage === 'audit' && (
          <AuditLog auditLog={auditLog} />
        )}
      </main>
    </div>
  );
}

export default App;
