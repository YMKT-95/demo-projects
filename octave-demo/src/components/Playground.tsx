import React, { useState } from 'react';

interface Insight {
  id: string;
  category: string;
  text: string;
  userType: string;
  timestamp: string;
}

const Playground: React.FC = () => {
  const [insights, setInsights] = useState<Insight[]>([
    {
      id: '1',
      category: 'Usability',
      text: 'The navigation menu is not intuitive for first-time users',
      userType: 'Power User',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      category: 'Feature Request',
      text: 'Need dark mode option for better accessibility',
      userType: 'Returning User',
      timestamp: '5 hours ago'
    }
  ]);

  const [formData, setFormData] = useState({
    userType: 'New User',
    category: 'Usability',
    text: ''
  });

  const [notification, setNotification] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.text.trim()) {
      const newInsight: Insight = {
        id: Date.now().toString(),
        category: formData.category,
        text: formData.text,
        userType: formData.userType,
        timestamp: 'Just now'
      };

      setInsights([newInsight, ...insights]);
      setFormData({ ...formData, text: '' });
      
      // Show notification
      setNotification('Insight added successfully!');
      setTimeout(() => setNotification(''), 3000);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase().replace(' ', '')) {
      case 'usability':
        return 'bg-orange-50 border-l-orange-500 text-orange-900';
      case 'featurerequest':
        return 'bg-green-50 border-l-green-500 text-green-900';
      case 'bugreport':
        return 'bg-red-50 border-l-red-500 text-red-900';
      case 'general':
        return 'bg-purple-50 border-l-purple-500 text-purple-900';
      default:
        return 'bg-gray-50 border-l-gray-500 text-gray-900';
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Quick PoC Playground
        </h1>
        <p className="text-xl text-white/80">Rapid prototyping and user feedback collection</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Feedback Form */}
        <div className="glass rounded-2xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Collect User Feedback</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">User Type</label>
              <select
                value={formData.userType}
                onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
              >
                <option>New User</option>
                <option>Returning User</option>
                <option>Power User</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Feedback Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
              >
                <option>Usability</option>
                <option>Feature Request</option>
                <option>Bug Report</option>
                <option>General</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Feedback</label>
              <textarea
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                placeholder="Enter user feedback here..."
                rows={4}
                className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <i className="fas fa-plus"></i>
              <span>Add to Insights</span>
            </button>
          </form>
        </div>

        {/* Insights Panel */}
        <div className="glass rounded-2xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Generated Insights</h3>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className={`p-4 rounded-xl border-l-4 ${getCategoryColor(insight.category)} transition-all duration-300 hover:shadow-md`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="inline-block bg-black/10 px-3 py-1 rounded-full text-xs font-semibold">
                    {insight.category}
                  </span>
                  <span className="text-xs text-gray-600">{insight.timestamp}</span>
                </div>
                <p className="mb-3 leading-relaxed">"{insight.text}"</p>
                <span className="text-sm font-medium italic">{insight.userType}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-transform duration-300">
          {notification}
        </div>
      )}
    </div>
  );
};

export default Playground;
