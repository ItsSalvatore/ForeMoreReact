import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import MapView from '../components/MapView';
import { MapPin, CheckCircle, Zap, Clock, Package } from 'lucide-react';

interface Delivery {
  id: string;
  status: string;
  orderRef: string;
  recipient: string;
  company: string;
  expected: string;
  location?: string;
}

export default function TodayPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [deliveryStatus, setDeliveryStatus] = useState<string>('We\'ve confirmed the order and have a rider waiting to pick it up.');
  
  // Load deliveries from localStorage or use mock data
  const [upcomingDeliveries, setUpcomingDeliveries] = useState<Delivery[]>(() => {
    const saved = localStorage.getItem('foremore_deliveries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse deliveries from localStorage');
      }
    }
    
    // Default mock data
    return [
      { 
        id: '1',
        status: 'Confirmed',
        orderRef: '9043763772',
        recipient: 'Andreas Betschart, Rheastraat 12, Amsterdam, 1076 DS',
        company: 'HORNBACH',
        expected: '10/10/2025 07:30 - 10:30',
        location: 'Rheastraat 12, Amsterdam, 1076 DS'
      },
      { 
        id: '2',
        status: 'Ready',
        orderRef: '57054690',
        recipient: 'Konijn, Professor Willem Schermerhornstraat 8, Grootschermer, 1843 JV',
        company: 'HORNBACH',
        expected: 'Tomorrow 07:30 - 10:30'
      },
      { 
        id: '3',
        status: 'Confirmed',
        orderRef: '0020343898',
        recipient: 'Bouwers Van Braam Minnesma B.V., Havenplein 1, Spaarndamm Gem, Haarlem, 2063 JE',
        company: 'STIHL',
        expected: 'Tomorrow 07:30 - 10:30'
      },
    ];
  });

  // Save deliveries to localStorage when they change
  useEffect(() => {
    localStorage.setItem('foremore_deliveries', JSON.stringify(upcomingDeliveries));
  }, [upcomingDeliveries]);

  const handleViewDetails = (deliveryId: string) => {
    navigate(`/deliveries/${deliveryId}`);
  };

  const handleSeeAllDeliveries = () => {
    navigate('/deliveries');
  };

  const handleStartLoading = () => {
    setIsLoading(true);
    setDeliveryStatus('Loading in progress...');
    
    // Simulate loading for 2 seconds
    setTimeout(() => {
      setIsLoading(false);
      setDeliveryStatus('Delivery loaded and ready to go!');
      
      // Update first delivery status to Ready
      setUpcomingDeliveries(deliveries => 
        deliveries.map((d, i) => 
          i === 0 ? { ...d, status: 'Ready' } : d
        )
      );
    }, 2000);
  };

  const handleStartDelivery = () => {
    // Simulate charging (assigning to a driver)
    setDeliveryStatus('Driver has been assigned and is on the way!');
    
    // Update first delivery status to In Transit
    setUpcomingDeliveries(deliveries => 
      deliveries.map((d, i) => 
        i === 0 ? { ...d, status: 'In Transit' } : d
      )
    );
  };

  const handleMarkDelivered = (deliveryId: string) => {
    setUpcomingDeliveries(deliveries => 
      deliveries.map(d => 
        d.id === deliveryId ? { ...d, status: 'Delivered' } : d
      )
    );
  };

  return (
    <div className="max-w-full">
      {/* Page Header */}
      <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">
            Next up
          </h1>
          <p className="text-slate-600">Your upcoming delivery overview</p>
        </div>
        <Button 
          variant="warning"
          onClick={handleStartDelivery}
        >
          <Zap size={18} />
          Charge
        </Button>
      </div>

      {/* Map Section */}
      <div className="card-elevated mb-6 overflow-hidden">
        <div className="h-96 relative">
          {/* OpenStreetMap */}
          <MapView
            center={[52.3376, 4.8797]} // Rheastraat 12, Amsterdam
            zoom={14}
            markers={[
              {
                position: [52.3376, 4.8797],
                title: 'Rheastraat 12, Amsterdam',
                address: '1076 DS Amsterdam'
              }
            ]}
          />
          
          {/* Map Overlay Info */}
          <div className="absolute top-4 left-4 glass-strong p-3 rounded-lg z-[1000] max-w-xs">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-indigo-600 mt-0.5 flex-shrink-0" />
              <div>
                <div className="font-semibold text-xs text-slate-900">Rheastraat 12, Amsterdam</div>
                <div className="text-[10px] text-slate-600 mt-0.5">1076 DS</div>
                <button 
                  className="text-[10px] text-indigo-600 hover:text-indigo-800 font-medium mt-1"
                  onClick={() => window.open('https://www.openstreetmap.org/#map=16/52.3376/4.8797', '_blank')}
                >
                  View larger map →
                </button>
              </div>
            </div>
          </div>
          
          {/* Route info */}
          <div className="absolute bottom-4 right-4 glass-strong px-3 py-2 rounded-lg z-[1000]">
            <p className="text-xs flex items-center gap-1.5">
              <span className="text-lg">🚗</span>
              <span className="font-bold text-slate-900">16 min</span>
              <span className="text-slate-600 text-[10px]">(11.4 km)</span>
            </p>
          </div>
          
          {/* Loading Button */}
          <div className="absolute left-0 right-0 bottom-16 flex justify-center z-[1000]">
            <button 
              className={`${isLoading 
                ? 'bg-green-500 text-white'
                : 'bg-yellow-400 hover:bg-yellow-500 text-slate-900'} 
                font-bold px-6 py-2.5 rounded-lg shadow-lg flex items-center gap-2 transition-all text-sm`}
              onClick={handleStartLoading}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Loading...
                </>
              ) : (
                <>
                  <Package size={16} />
                  Loading?
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Delivery Details Card */}
      <div className="card-elevated p-6 mb-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            {upcomingDeliveries[0]?.location || "Rheastraat 12, Amsterdam, 1076 DS"}
          </h2>
          
          <div className="grid gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Zap size={20} className="text-indigo-600" />
              </div>
              <div>
                <span className="text-sm text-indigo-600">Status:</span>
                <span className="font-semibold text-indigo-900 ml-2">{deliveryStatus}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                <Package size={20} className="text-violet-600" />
              </div>
              <div>
                <span className="text-sm text-indigo-600">Hornbach no.:</span>
                <span className="font-semibold text-indigo-900 ml-2">#{upcomingDeliveries[0]?.orderRef || "9043763772"}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Clock size={20} className="text-blue-600" />
              </div>
              <div>
                <span className="text-sm text-indigo-600">Expected:</span>
                <span className="font-semibold text-indigo-900 ml-2">{upcomingDeliveries[0]?.expected || "10/10/2025 07:30 - 10:30"}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <Button 
            variant="primary" 
            onClick={() => handleViewDetails(upcomingDeliveries[0]?.id || "1")}
          >
            More Details
          </Button>
          <Button 
            variant="secondary"
            onClick={handleSeeAllDeliveries}
          >
            See all deliveries
          </Button>
        </div>
      </div>

      {/* Upcoming Deliveries */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Upcoming deliveries</h2>
        
        <div className="card-elevated overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">#</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Order ref</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Recipient</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Expected</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {upcomingDeliveries.map((delivery, index) => (
                  <tr key={delivery.id} 
                      className="hover:bg-indigo-50/50 cursor-pointer transition-colors"
                      onClick={() => handleViewDetails(delivery.id)}>
                    <td className="px-6 py-4 font-medium text-indigo-900">{index + 1}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        delivery.status === 'Delivered'
                          ? 'bg-blue-100 text-blue-800'
                          : delivery.status === 'In Transit'
                          ? 'bg-indigo-100 text-indigo-800'
                          : delivery.status === 'Confirmed'
                          ? 'bg-green-100 text-green-800'
                          : delivery.status === 'Ready'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-violet-100 text-violet-800'
                      }`}>
                        {delivery.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <a href="#" className="text-indigo-600 hover:text-indigo-800 font-semibold">{delivery.orderRef}</a>
                      <div className="mt-2">
                        <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-full">
                          {delivery.company}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-indigo-900">{delivery.recipient}</td>
                    <td className="px-6 py-4 text-indigo-900">{delivery.expected}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkDelivered(delivery.id);
                        }}
                        className="bg-green-100 text-green-700 p-2.5 rounded-xl hover:bg-green-200 transition-all hover:scale-110"
                        title="Mark as delivered"
                      >
                        <CheckCircle size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Yesterday Activity */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">What happened yesterday?</h2>
        <div className="card-elevated p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-2xl mb-4">
            <Package size={32} className="text-slate-600" />
          </div>
          <p className="text-slate-600">Activity history will be shown here.</p>
        </div>
      </div>
    </div>
  );
}
