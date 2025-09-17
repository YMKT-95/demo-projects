import React from 'react';
import { RFP, UserRole } from '../App';

interface RFPDetailProps {
  rfp: RFP;
  userRole: UserRole;
  onBack: () => void;
  onQuote: () => void;
}

const RFPDetail: React.FC<RFPDetailProps> = ({ rfp, userRole, onBack, onQuote }) => {
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getTimeRemaining = (endDate: string) => {
    const now = new Date().getTime();
    const end = new Date(endDate).getTime();
    const diff = end - now;
    
    if (diff <= 0) return 'Expired';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="btn-secondary">
            <i className="fas fa-arrow-left mr-2"></i>
            Back
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{rfp.title}</h1>
            <p className="text-gray-600 mt-1">RFP #{rfp.id}</p>
          </div>
        </div>
        
        {userRole === 'supplier' && rfp.status !== 'closed' && (
          <button onClick={onQuote} className="btn-primary">
            <i className="fas fa-quote-left mr-2"></i>
            Submit Quote
          </button>
        )}
      </div>

      {/* Status Timeline */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">RFP Timeline</h2>
          <span className={`status-badge status-${rfp.status}`}>
            {rfp.status}
          </span>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div>
              <p className="font-medium text-gray-900">RFP Created</p>
              <p className="text-sm text-gray-600">{formatDate(rfp.createdAt)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`w-3 h-3 rounded-full ${
              rfp.status === 'bidding' || rfp.status === 'review' || rfp.status === 'awarded' 
                ? 'bg-yellow-500' 
                : 'bg-gray-300'
            }`}></div>
            <div>
              <p className="font-medium text-gray-900">Bidding Window</p>
              <p className="text-sm text-gray-600">
                Ends: {formatDate(rfp.biddingEnds)} ({getTimeRemaining(rfp.biddingEnds)})
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`w-3 h-3 rounded-full ${
              rfp.status === 'review' || rfp.status === 'awarded' 
                ? 'bg-blue-500' 
                : 'bg-gray-300'
            }`}></div>
            <div>
              <p className="font-medium text-gray-900">Quote Review</p>
              <p className="text-sm text-gray-600">Evaluating submitted quotes</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`w-3 h-3 rounded-full ${
              rfp.status === 'awarded' ? 'bg-green-500' : 'bg-gray-300'
            }`}></div>
            <div>
              <p className="font-medium text-gray-900">Award Decision</p>
              <p className="text-sm text-gray-600">Final supplier selection</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* RFP Details */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">RFP Details</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Vehicle Information</h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <p><span className="font-medium">Make:</span> {rfp.vehicleInfo.make}</p>
                <p><span className="font-medium">Model:</span> {rfp.vehicleInfo.model}</p>
                <p><span className="font-medium">Year:</span> {rfp.vehicleInfo.year}</p>
                {rfp.vehicleInfo.vin && (
                  <p><span className="font-medium">VIN:</span> {rfp.vehicleInfo.vin}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Part Details</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-medium text-lg">{rfp.partName}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-sm text-gray-600">Urgency:</span>
                  <span className={`status-badge ${getUrgencyColor(rfp.urgency)}`}>
                    {rfp.urgency}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{rfp.description}</p>
            </div>
          </div>
        </div>

        {/* Quotes */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Submitted Quotes ({rfp.quotes.length})
          </h2>
          
          {rfp.quotes.length === 0 ? (
            <div className="text-center py-8">
              <i className="fas fa-clipboard-list text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">No quotes submitted yet</p>
              {userRole === 'supplier' && (
                <p className="text-sm text-gray-400 mt-2">Be the first to submit a competitive quote!</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {rfp.quotes
                .sort((a, b) => a.price - b.price)
                .map((quote, index) => (
                <div key={quote.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{quote.supplierName}</h4>
                      <p className="text-sm text-gray-600">
                        Submitted {formatDate(quote.submittedAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">
                        ${quote.price}
                      </p>
                      {index === 0 && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Lowest Price
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Delivery:</span>
                      <p className="text-gray-600">{quote.deliveryTime}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Warranty:</span>
                      <p className="text-gray-600">{quote.warranty}</p>
                    </div>
                  </div>
                  
                  {quote.notes && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-sm text-gray-700">{quote.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RFPDetail;
