import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown, Menu, Copy, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

interface DeliveryDetails {
  id: string;
  foremoreNo: string;
  companyNo: string;
  companyName: string;
  expected: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: string;
  eta?: string;
  weight: string;
  dimensions: {
    length: string;
    width: string;
    height: string;
  };
  floor: string;
  liftAvailable: boolean;
}

const defaultDelivery: DeliveryDetails = {
  id: '390630',
  foremoreNo: '390630',
  companyNo: '3627590',
  companyName: 'HORNBACH',
  expected: 'Tomorrow 10:00 - 12:00',
  pickupAddress: 'Berchvliet 14, Amsterdam, 1046 CA',
  deliveryAddress: 'Sarphatistraat 75, Amsterdam, 1018 EX',
  status: 'Pending',
  eta: '05:50 - 06:00',
  weight: '300 kg',
  dimensions: {
    length: '1.4 - 2.7 m',
    width: 'N/A',
    height: 'N/A'
  },
  floor: '2nd floor',
  liftAvailable: false
};

export default function DeliveryTrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [detailsExpanded, setDetailsExpanded] = useState(true);
  const [statusExpanded, setStatusExpanded] = useState(true);
  const [orderDetailsExpanded, setOrderDetailsExpanded] = useState(true);
  const [delivery, setDelivery] = useState<DeliveryDetails>(defaultDelivery);
  const [isLoading, setIsLoading] = useState(false);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  useEffect(() => {
    // Try to load delivery from localStorage
    const savedDeliveries = localStorage.getItem('foremore_tracking_deliveries');
    if (savedDeliveries) {
      try {
        const deliveries = JSON.parse(savedDeliveries);
        const found = deliveries.find((d: DeliveryDetails) => d.id === id);
        if (found) {
          setDelivery(found);
        }
      } catch (e) {
        console.error('Failed to parse deliveries from localStorage:', e);
      }
    }
  }, [id]);

  // Save any changes to localStorage
  useEffect(() => {
    const savedDeliveries = localStorage.getItem('foremore_tracking_deliveries');
    let deliveries = [];
    
    if (savedDeliveries) {
      try {
        deliveries = JSON.parse(savedDeliveries);
        // Replace or add the current delivery
        const index = deliveries.findIndex((d: DeliveryDetails) => d.id === delivery.id);
        if (index >= 0) {
          deliveries[index] = delivery;
        } else {
          deliveries.push(delivery);
        }
      } catch (e) {
        deliveries = [delivery];
      }
    } else {
      deliveries = [delivery];
    }
    
    localStorage.setItem('foremore_tracking_deliveries', JSON.stringify(deliveries));
  }, [delivery]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(label);
      setTimeout(() => setCopySuccess(null), 2000);
    });
  };

  const handleBookNewDelivery = () => {
    navigate('/book');
  };

  const handleToggleLoading = () => {
    setIsLoading(true);
    
    // Update the status temporarily
    setDelivery(prev => ({...prev, status: 'Loading'}));
    
    // Simulate loading completion after 2 seconds
    setTimeout(() => {
      setIsLoading(false);
      setDelivery(prev => ({...prev, status: 'Ready'}));
    }, 2000);
  };

  const handleViewLargerMap = () => {
    window.open(`https://maps.google.com/maps?q=${encodeURIComponent(delivery.deliveryAddress)}`, '_blank');
  };

  const handleShowRoute = () => {
    // Open Google Maps with directions
    const origin = encodeURIComponent(delivery.pickupAddress);
    const destination = encodeURIComponent(delivery.deliveryAddress);
    window.open(`https://maps.google.com/maps?saddr=${origin}&daddr=${destination}`, '_blank');
  };

  const getStatusMessage = () => {
    switch(delivery.status) {
      case 'Pending':
        return 'Pending confirmation';
      case 'Confirmed':
        return 'We\'ve confirmed the order and have a rider waiting to pick it up.';
      case 'Loading':
        return 'Your order is being loaded now.';
      case 'Ready':
        return 'Your order is loaded and ready for delivery!';
      case 'In Transit':
        return `Our rider is delivering the order right now! Live ETA: ${delivery.eta || 'calculating...'}`;
      case 'Delivered':
        return 'Your order has been delivered successfully!';
      default:
        return 'Tracking your order...';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b">
        <div className="flex items-center gap-2">
          <div className="w-14 h-14">
            <img src="/logo.svg" alt="Foremore" className="w-full h-full" onError={(e) => {
              e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="%230033a0"/></svg>';
            }} />
          </div>
        </div>
        <button className="p-2 rounded-md bg-white border border-gray-200">
          <Menu size={24} className="text-indigo-600" />
        </button>
      </div>

      {/* Book New Delivery Button */}
      <div className="p-4">
        <button 
          className="w-full bg-yellow-100 hover:bg-yellow-200 text-indigo-600 font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          onClick={handleBookNewDelivery}
        >
          ✏️ Book a new delivery
        </button>
      </div>

      {/* Copy Toast */}
      {copySuccess && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded-md shadow-md z-50">
          Copied {copySuccess} to clipboard!
        </div>
      )}

      {/* Map Section */}
      <div className="relative">
        <div className="h-96 bg-white flex items-center justify-center relative overflow-hidden">
          <MapPin size={64} className="text-red-500" />
          
          {/* Address Card */}
          <div className="absolute top-4 left-4 right-4 bg-white rounded-lg shadow-md p-4 z-10">
            <div className="font-bold mb-1">{delivery.deliveryAddress.split(',')[0]}</div>
            <button 
              className="text-sm text-indigo-600 hover:underline"
              onClick={handleViewLargerMap}
            >
              View larger map
            </button>
          </div>

          {/* Map Controls */}
          <button 
            className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-md z-10"
            onClick={handleViewLargerMap}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 3H21V9" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 21H3V15" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 3L14 10" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 21L10 14" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Loading Button */}
          <div className="absolute bottom-20 left-0 right-0 p-4 flex justify-center z-10">
            <button 
              className={`${
                isLoading ? 'bg-green-100 text-green-700' : 'bg-yellow-100 hover:bg-yellow-200 text-indigo-700'
              } font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                delivery.status === 'Ready' || delivery.status === 'In Transit' || delivery.status === 'Delivered' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={handleToggleLoading}
              disabled={isLoading || delivery.status === 'Ready' || delivery.status === 'In Transit' || delivery.status === 'Delivered'}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-green-700 border-t-transparent rounded-full"></div>
                  Loading...
                </>
              ) : (
                <>📦 Loading?</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="bg-white p-4">
        <div className="text-2xl font-bold truncate">{delivery.deliveryAddress}</div>
        <div className="flex items-center gap-2 text-lg mt-1 flex-wrap">
          <div className="text-gray-600">Status:</div>
          <div className="font-bold">{getStatusMessage()}</div>
        </div>
      </div>

      {/* Upcoming Stops */}
      <div className="bg-white p-4 mt-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Upcoming stops</h2>
          <button 
            className="bg-yellow-100 hover:bg-yellow-200 text-indigo-700 font-semibold px-6 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
            onClick={handleShowRoute}
          >
            🚚 Route
          </button>
        </div>
        <div className="text-lg text-gray-700 mb-4">6 stops left.</div>
        
        <div className="flex items-start gap-4 pb-4">
          <div className="bg-indigo-600 text-white text-xl font-bold rounded-full w-10 h-10 flex items-center justify-center shrink-0">
            1
          </div>
          <div>
            <div className="font-semibold">Pick up:</div>
            <div>{delivery.pickupAddress}</div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="p-4">
        <div className="bg-gray-100 rounded-lg">
          <button
            onClick={() => setDetailsExpanded(!detailsExpanded)}
            className="w-full flex items-center justify-between p-4"
          >
            <h2 className="text-xl font-semibold">Details</h2>
            <ChevronDown
              className={`transition-transform ${detailsExpanded ? 'rotate-180' : ''}`}
              size={24}
            />
          </button>

          {detailsExpanded && (
            <div className="bg-white">
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Foremore no.</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{delivery.foremoreNo}</span>
                  <button 
                    className="text-gray-400 hover:text-gray-600"
                    onClick={() => handleCopy(delivery.foremoreNo, "Foremore number")}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">{delivery.companyName} no.</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-2xl">{delivery.companyNo}</span>
                  <button 
                    className="text-gray-400 hover:text-gray-600"
                    onClick={() => handleCopy(delivery.companyNo, "company number")}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Delivery expected</span>
                <div className="text-right">
                  <div>Tomorrow</div>
                  <div className="font-bold text-2xl">{delivery.expected.split(' ').slice(-1)}</div>
                </div>
              </div>

              <div className="flex items-start justify-between p-4 border-b">
                <span className="text-gray-600">Pick up from</span>
                <div className="text-right">
                  <div className="font-medium">{delivery.pickupAddress}</div>
                  <div className="flex items-center justify-end mt-1">
                    <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded">{delivery.companyName}</div>
                  </div>
                  <button 
                    className="text-gray-400 hover:text-gray-600 mt-1"
                    onClick={() => handleCopy(delivery.pickupAddress, "pickup address")}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>

              <div className="flex items-start justify-between p-4">
                <span className="text-gray-600">Deliver to</span>
                <div className="text-right">
                  <div className="font-medium">{delivery.deliveryAddress}</div>
                  <button 
                    className="text-gray-400 hover:text-gray-600 mt-1"
                    onClick={() => handleCopy(delivery.deliveryAddress, "delivery address")}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Section */}
      <div className="p-4">
        <div className="bg-gray-100 rounded-lg">
          <button
            onClick={() => setStatusExpanded(!statusExpanded)}
            className="w-full flex items-center justify-between p-4"
          >
            <h2 className="text-xl font-semibold">Status</h2>
            <ChevronDown
              className={`transition-transform ${statusExpanded ? 'rotate-180' : ''}`}
              size={24}
            />
          </button>

          {statusExpanded && (
            <div className="bg-white p-4">
              <div className="flex items-center gap-3">
                <div className={`${
                  delivery.status === 'Delivered' ? 'bg-blue-600' : 
                  delivery.status === 'In Transit' ? 'bg-indigo-600' :
                  delivery.status === 'Ready' ? 'bg-yellow-500' :
                  delivery.status === 'Confirmed' ? 'bg-green-600' :
                  'bg-gray-400'
                } w-4 h-4 rounded-full`}></div>
                <div className="text-lg">
                  {getStatusMessage()}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Section */}
      <div className="p-4">
        <div className="bg-gray-100 rounded-lg">
          <button
            onClick={() => setOrderDetailsExpanded(!orderDetailsExpanded)}
            className="w-full flex items-center justify-between p-4"
          >
            <h2 className="text-xl font-semibold">Order details</h2>
            <ChevronDown
              className={`transition-transform ${orderDetailsExpanded ? 'rotate-180' : ''}`}
              size={24}
            />
          </button>

          {orderDetailsExpanded && (
            <div className="bg-white">
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Weight (kg)</span>
                <span className="font-medium">{delivery.weight}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Max Length (m)</span>
                <span className="font-medium">{delivery.dimensions.length}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Max Width (m)</span>
                <span className="font-medium">{delivery.dimensions.width}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Max Height (m)</span>
                <span className="font-medium">{delivery.dimensions.height}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 border-b">
                <span className="text-gray-600">Floor</span>
                <span className="font-medium">{delivery.floor}</span>
              </div>
              
              <div className="flex items-center justify-between p-4">
                <span className="text-gray-600">Lift available</span>
                <span className="font-medium">{delivery.liftAvailable ? 'Yes' : 'No'}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chat Button */}
      <button 
        className="fixed bottom-6 right-6 w-14 h-14 bg-yellow-300 hover:bg-yellow-400 rounded-full shadow-lg flex items-center justify-center"
        onClick={() => alert('Chat functionality coming soon!')}
      >
        <MessageCircle size={24} className="text-indigo-900" />
      </button>
    </div>
  );
}

