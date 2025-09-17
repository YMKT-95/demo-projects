import React, { useState, useEffect } from 'react';
import { Donation } from '../App';

interface GivingFlowProps {
  onDonation: (donation: Omit<Donation, 'id' | 'timestamp'>) => void;
}

type Step = 'amount' | 'details' | 'payment' | 'success';

const GivingFlow: React.FC<GivingFlowProps> = ({ onDonation }) => {
  const [step, setStep] = useState<Step>('amount');
  const [animateCards, setAnimateCards] = useState(false);
  
  const [formData, setFormData] = useState({
    amount: '',
    frequency: 'once' as 'once' | 'weekly' | 'monthly',
    purpose: 'General Fund',
    anonymous: false,
    donorName: ''
  });

  // Animation effect
  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const purposes = [
    'General Fund',
    'Youth Ministry',
    'Outreach',
    'Building Fund',
    'Missions',
    'Music Ministry'
  ];

  const handleAmountSelect = (amount: string) => {
    setFormData({ ...formData, amount });
  };

  const handleSubmit = () => {
    if (step === 'payment') {
      onDonation({
        amount: parseFloat(formData.amount),
        frequency: formData.frequency,
        purpose: formData.purpose,
        anonymous: formData.anonymous,
        donorName: formData.donorName
      });
      setStep('success');
    }
  };

  const resetForm = () => {
    setFormData({
      amount: '',
      frequency: 'once',
      purpose: 'General Fund',
      anonymous: false,
      donorName: ''
    });
    setStep('amount');
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        padding: '48px 0',
        marginBottom: '32px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '16px',
          filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
          margin: 0
        }}>
          Give Generously
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255, 255, 255, 0.9)',
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
          maxWidth: '672px',
          margin: '16px auto 0',
          lineHeight: '1.6'
        }}>
          Your generosity makes a difference in our community
        </p>
      </div>
      
      <div style={{
        maxWidth: '896px',
        margin: '0 auto',
        padding: '0 16px'
      }}>

      {/* Progress Steps */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          {['amount', 'details', 'payment', 'success'].map((stepName, index) => (
            <div key={stepName} style={{
              display: 'flex',
              alignItems: 'center'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: '600',
                backgroundColor: step === stepName 
                  ? '#4f46e5'
                  : index < ['amount', 'details', 'payment', 'success'].indexOf(step)
                    ? '#10b981'
                    : '#e5e7eb',
                color: step === stepName || index < ['amount', 'details', 'payment', 'success'].indexOf(step)
                  ? 'white'
                  : '#6b7280'
              }}>
                {index < ['amount', 'details', 'payment', 'success'].indexOf(step) ? (
                  '✓'
                ) : (
                  index + 1
                )}
              </div>
              {index < 3 && (
                <div style={{
                  width: '48px',
                  height: '4px',
                  marginLeft: '8px',
                  marginRight: '8px',
                  backgroundColor: index < ['amount', 'details', 'payment', 'success'].indexOf(step)
                    ? '#10b981'
                    : '#e5e7eb'
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Amount Selection */}
      {step === 'amount' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth >= 1024 ? '1fr 1fr' : '1fr',
          gap: '32px'
        }}>
          {/* Left: Amount Selection */}
          <div className="card" style={{
            padding: '32px',
            transition: 'all 0.5s ease',
            transitionDelay: '200ms',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '24px',
              margin: 0
            }}>Choose Your Gift Amount</h2>
            
            {/* Amount Buttons */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
              marginBottom: '24px'
            }}>
              {['25', '50', '100', '250', '500', '1000'].map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleAmountSelect(amount)}
                  style={{
                    padding: '16px',
                    border: formData.amount === amount ? '2px solid #4f46e5' : '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    backgroundColor: formData.amount === amount ? '#eef2ff' : 'white',
                    color: formData.amount === amount ? '#4f46e5' : '#1f2937'
                  }}
                  onMouseEnter={(e) => {
                    if (formData.amount !== amount) {
                      e.currentTarget.style.borderColor = '#a5b4fc';
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (formData.amount !== amount) {
                      e.currentTarget.style.borderColor = '#e5e7eb';
                      e.currentTarget.style.backgroundColor = 'white';
                    }
                  }}
                >
                  ${amount}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Custom Amount
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#6b7280'
                }}>$</span>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="form-input"
                  style={{
                    paddingLeft: '32px',
                    width: '100%',
                    padding: '14px 16px 14px 32px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Frequency */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Frequency
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px'
              }}>
                {[
                  { value: 'once', label: 'One Time' },
                  { value: 'weekly', label: 'Weekly' },
                  { value: 'monthly', label: 'Monthly' }
                ].map((freq) => (
                  <button
                    key={freq.value}
                    onClick={() => setFormData({ ...formData, frequency: freq.value as any })}
                    style={{
                      padding: '12px 16px',
                      border: formData.frequency === freq.value ? '2px solid #4f46e5' : '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backgroundColor: formData.frequency === freq.value ? '#eef2ff' : 'white',
                      color: formData.frequency === freq.value ? '#4f46e5' : '#1f2937'
                    }}
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => formData.amount && setStep('details')}
              disabled={!formData.amount}
              className="btn-primary"
              style={{
                width: '100%',
                opacity: formData.amount ? 1 : 0.5,
                cursor: formData.amount ? 'pointer' : 'not-allowed'
              }}
            >
              Continue
            </button>
          </div>
          
          {/* Right: Impact Preview */}
          <div style={{
            padding: '32px',
            background: 'linear-gradient(135deg, #eef2ff 0%, #f3e8ff 100%)',
            borderRadius: '16px',
            transition: 'all 0.5s ease',
            transitionDelay: '400ms',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '24px',
              margin: 0
            }}>Your Impact</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#dcfce7',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '18px' }}>❤️</span>
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>Feed Families</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    ${formData.amount || '0'} can provide meals for those in need
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#dbeafe',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '18px' }}>📚</span>
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>Support Education</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    Help fund educational programs and resources
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: '#fef3c7',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '18px' }}>🏠</span>
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>Build Community</div>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    Strengthen our community programs and outreach
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 'details' && (
        <div style={{ maxWidth: '672px', margin: '0 auto' }}>
          <div className="card" style={{
            padding: '32px',
            transition: 'all 0.5s ease',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '24px',
              textAlign: 'center',
              margin: 0
            }}>Gift Details</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Designation
              </label>
              <select
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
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
              >
                {purposes.map(purpose => (
                  <option key={purpose} value={purpose}>{purpose}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '8px'
              }}>
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={formData.donorName}
                onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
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
                placeholder="Enter your name"
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.anonymous}
                onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              <label htmlFor="anonymous" style={{
                fontSize: '14px',
                color: '#374151'
              }}>
                Make this donation anonymous
              </label>
            </div>

            <div style={{
              display: 'flex',
              gap: '16px',
              marginTop: '16px'
            }}>
              <button
                onClick={() => setStep('amount')}
                className="btn-secondary"
                style={{ flex: 1 }}
              >
                Back
              </button>
              <button
                onClick={() => setStep('payment')}
                className="btn-primary"
                style={{ flex: 1 }}
              >
                Continue to Payment
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 'payment' && (
        <div style={{ maxWidth: '672px', margin: '0 auto' }}>
          <div className="card" style={{
            padding: '32px',
            transition: 'all 0.5s ease',
            opacity: animateCards ? 1 : 0,
            transform: animateCards ? 'translateY(0)' : 'translateY(32px)'
          }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '24px',
              textAlign: 'center',
              margin: 0
            }}>Secure Payment</h2>
          
          <div style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#15803d' }}>🔒</span>
              <span style={{ color: '#15803d', fontWeight: '500' }}>Your payment is secured with 256-bit SSL encryption</span>
            </div>
          </div>

          <div style={{
            backgroundColor: '#f8fafc',
            padding: '24px',
            borderRadius: '12px',
            marginBottom: '24px'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '16px',
              margin: 0
            }}>Donation Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Amount:</span>
                <span style={{ fontWeight: '600' }}>${formData.amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Frequency:</span>
                <span>{formData.frequency === 'once' ? 'One Time' : formData.frequency.charAt(0).toUpperCase() + formData.frequency.slice(1)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Purpose:</span>
                <span>{formData.purpose}</span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '16px'
          }}>
            <button
              onClick={() => setStep('details')}
              className="btn-secondary"
              style={{ flex: 1 }}
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="btn-primary"
              style={{ flex: 1 }}
            >
              Complete Donation
            </button>
          </div>
          </div>
        </div>
      )}

      {/* Step 4: Success */}
      {step === 'success' && (
        <div style={{ maxWidth: '672px', margin: '0 auto' }}>
          <div className="card" style={{
            padding: '48px 32px',
            textAlign: 'center'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              backgroundColor: '#dcfce7',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              fontSize: '32px'
            }}>
              ✓
            </div>
            
            <h2 style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '16px',
              margin: 0
            }}>Thank You!</h2>
            
            <p style={{
              fontSize: '18px',
              color: '#6b7280',
              marginBottom: '32px',
              lineHeight: '1.6'
            }}>
              Your generous gift of ${formData.amount} has been processed successfully. 
              You'll receive a confirmation email shortly.
            </p>

            <button
              onClick={resetForm}
              className="btn-primary"
            >
              Make Another Donation
            </button>
          </div>
        </div>
      )}

      </div>
    </div>
  );
};

export default GivingFlow;
