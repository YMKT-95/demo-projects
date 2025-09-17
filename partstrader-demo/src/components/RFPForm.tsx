import React, { useState } from 'react';
import { RFP } from '../App';

interface RFPFormProps {
  onSubmit: (rfp: Omit<RFP, 'id' | 'status' | 'createdAt' | 'biddingEnds' | 'quotes'>) => void;
  onCancel: () => void;
}

const RFPForm: React.FC<RFPFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    vehicleInfo: {
      make: '',
      model: '',
      year: '',
      vin: ''
    },
    partName: '',
    urgency: 'medium' as 'low' | 'medium' | 'high',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleVehicleInfoChange = (field: keyof typeof formData.vehicleInfo, value: string) => {
    setFormData({
      ...formData,
      vehicleInfo: {
        ...formData.vehicleInfo,
        [field]: value
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Create New RFP</h1>
        <p className="text-white/90 text-lg">Request quotes from suppliers for automotive parts</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-8">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            RFP Title *
          </label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Front Bumper - Honda Civic 2020"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Vehicle Make *
            </label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.vehicleInfo.make}
              onChange={(e) => handleVehicleInfoChange('make', e.target.value)}
              placeholder="Honda"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Vehicle Model *
            </label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.vehicleInfo.model}
              onChange={(e) => handleVehicleInfoChange('model', e.target.value)}
              placeholder="Civic"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Year *
            </label>
            <input
              type="text"
              required
              className="form-input"
              value={formData.vehicleInfo.year}
              onChange={(e) => handleVehicleInfoChange('year', e.target.value)}
              placeholder="2020"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              VIN
            </label>
            <input
              type="text"
              className="form-input"
              value={formData.vehicleInfo.vin}
              onChange={(e) => handleVehicleInfoChange('vin', e.target.value)}
              placeholder="JHMFC1F16KX123456"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Part Name *
          </label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.partName}
            onChange={(e) => setFormData({ ...formData, partName: e.target.value })}
            placeholder="Front Bumper Assembly"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Urgency Level
          </label>
          <select
            className="form-input"
            value={formData.urgency}
            onChange={(e) => setFormData({ ...formData, urgency: e.target.value as 'low' | 'medium' | 'high' })}
          >
            <option value="low">Low - Standard delivery acceptable</option>
            <option value="medium">Medium - Preferred within 1 week</option>
            <option value="high">High - Urgent, ASAP delivery needed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            required
            rows={4}
            className="form-input"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Provide detailed description of the part needed, condition requirements, and any specific preferences..."
          />
        </div>

        <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
          <button type="submit" className="btn-primary">
            <i className="fas fa-paper-plane mr-2"></i>
            Create RFP
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default RFPForm;
