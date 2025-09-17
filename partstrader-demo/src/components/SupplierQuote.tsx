import React, { useState } from 'react';
import { RFP, Quote } from '../App';

interface SupplierQuoteProps {
  rfp: RFP;
  onSubmit: (quote: Omit<Quote, 'id' | 'submittedAt'>) => void;
  onCancel: () => void;
}

const SupplierQuote: React.FC<SupplierQuoteProps> = ({ rfp, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    supplierId: 'current-supplier',
    supplierName: 'Your Company Name',
    price: '',
    deliveryTime: '',
    warranty: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseFloat(formData.price)
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onCancel} className="btn-secondary">
          <i className="fas fa-arrow-left mr-2"></i>
          Back
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Submit Quote</h1>
          <p className="text-gray-600 mt-1">RFP: {rfp.title}</p>
        </div>
      </div>

      {/* RFP Summary */}
      <div className="card p-6 mb-8 bg-blue-50 border-blue-200">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">RFP Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p><span className="font-medium">Vehicle:</span> {rfp.vehicleInfo.make} {rfp.vehicleInfo.model} {rfp.vehicleInfo.year}</p>
            <p><span className="font-medium">Part:</span> {rfp.partName}</p>
          </div>
          <div>
            <p><span className="font-medium">Urgency:</span> {rfp.urgency}</p>
            <p><span className="font-medium">Bidding Ends:</span> {new Date(rfp.biddingEnds).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-blue-800">{rfp.description}</p>
        </div>
      </div>

      {/* Quote Form */}
      <form onSubmit={handleSubmit} className="card p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Supplier Name *
            </label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.supplierName}
              onChange={(e) => setFormData({ ...formData, supplierName: e.target.value })}
              placeholder="Your Company Name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Quote Price (NZD) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                required
                step="0.01"
                min="0"
                className="form-input pl-8"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Delivery Time *
            </label>
            <select
              required
              className="form-input"
              value={formData.deliveryTime}
              onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
            >
              <option value="">Select delivery time</option>
              <option value="Same day">Same day</option>
              <option value="1-2 business days">1-2 business days</option>
              <option value="2-3 business days">2-3 business days</option>
              <option value="3-5 business days">3-5 business days</option>
              <option value="1 week">1 week</option>
              <option value="2 weeks">2 weeks</option>
              <option value="Custom - see notes">Custom - see notes</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Warranty Period *
            </label>
            <select
              required
              className="form-input"
              value={formData.warranty}
              onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
            >
              <option value="">Select warranty</option>
              <option value="No warranty">No warranty</option>
              <option value="30 days">30 days</option>
              <option value="3 months">3 months</option>
              <option value="6 months">6 months</option>
              <option value="12 months">12 months</option>
              <option value="24 months">24 months</option>
              <option value="Manufacturer warranty">Manufacturer warranty</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Additional Notes
          </label>
          <textarea
            rows={4}
            className="form-input"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Include details about part condition (OEM/aftermarket), shipping method, installation notes, or any other relevant information..."
          />
        </div>

        {/* Competitive Info */}
        {rfp.quotes.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <i className="fas fa-info-circle text-yellow-600"></i>
              <h3 className="font-semibold text-yellow-800">Market Information</h3>
            </div>
            <div className="text-sm text-yellow-700">
              <p>{rfp.quotes.length} quote(s) already submitted</p>
              <p>Current price range: ${Math.min(...rfp.quotes.map(q => q.price))} - ${Math.max(...rfp.quotes.map(q => q.price))}</p>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
          <button type="submit" className="btn-primary">
            <i className="fas fa-paper-plane mr-2"></i>
            Submit Quote
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>

        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
          <i className="fas fa-shield-alt mr-1"></i>
          Your quote will be submitted confidentially. Other suppliers cannot see your pricing or details.
        </div>
      </form>
    </div>
  );
};

export default SupplierQuote;
