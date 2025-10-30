import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, MapPin, Copy } from 'lucide-react';
import Header from '../components/Header';
import Button from '../components/ui/Button';

export default function DeliveryDetailPage() {
  const { id } = useParams();
  const [detailsExpanded, setDetailsExpanded] = useState(true);
  const [statusExpanded, setStatusExpanded] = useState(true);

  return (
    <div>
      <Header title="" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Details */}
        <div className="space-y-4">
          {/* Details Section */}
          <div className="bg-white/80 backdrop-blur-sm shadow-sm rounded-lg">
            <button
              onClick={() => setDetailsExpanded(!detailsExpanded)}
              className="w-full flex items-center justify-between p-6"
            >
              <h2 className="text-xl font-semibold">Details</h2>
              {detailsExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {detailsExpanded && (
              <div className="px-6 pb-6 space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">Foremore no.</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">389651</span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">LaminaatenParket.nl no.</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-xl">33321</span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">Delivery expected</span>
                  <div className="text-right">
                    <div className="font-medium">Tomorrow <span className="text-xl">08:30 - 10:30</span></div>
                  </div>
                </div>

                <div className="flex items-start justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">Pick up from</span>
                  <div className="text-right">
                    <div className="font-medium">Rhone 38, The Hague, 2491AP</div>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <img src="https://via.placeholder.com/60x20?text=LOGO" alt="Company" className="h-5" />
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 mt-1">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-start justify-between py-3">
                  <span className="text-gray-600">Deliver to</span>
                  <div className="text-right">
                    <div className="font-medium">Suze Groeneweegerf 4, Voorschoten, 2253 RX</div>
                    <button className="text-gray-400 hover:text-gray-600 mt-1">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Status Section */}
          <div className="bg-white/80 backdrop-blur-sm shadow-sm rounded-lg">
            <button
              onClick={() => setStatusExpanded(!statusExpanded)}
              className="w-full flex items-center justify-between p-6"
            >
              <h2 className="text-xl font-semibold">Status</h2>
              {statusExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {statusExpanded && (
              <div className="px-6 pb-6 space-y-4">
                <p className="text-gray-700 mb-4">
                  We've confirmed the order and have a rider waiting to pick it up.
                </p>

                <button className="w-full bg-yellow-100 hover:bg-yellow-200 text-gray-900 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                  📦 Ready?
                </button>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Booked by</span>
                    <span className="font-medium">Mascha van Beek (LaminaatenParket.nl - The Hague (2491AP))</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Booked at</span>
                    <span className="font-medium">09/10/2025 08:32</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Expected at</span>
                    <span className="font-medium">Tomorrow 08:30 - 10:30</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Confirmed at</span>
                    <span className="font-medium">09/10/2025 08:42</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Map and Actions */}
        <div className="space-y-4">
          {/* Map */}
          <div className="bg-white/80 backdrop-blur-sm shadow-sm rounded-lg overflow-hidden">
            <div className="relative h-96 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
              <MapPin size={48} className="text-indigo-600" />
              <div className="absolute top-4 left-4 right-4 space-y-2">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400 mt-1"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Rhone, 2491 AP Den Haag, Netherlands</div>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-1"></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">Suze Groeneweegerf 4, 2253 RX Voorschoten, Netherlands</div>
                      <button className="text-xs text-indigo-600 hover:underline">More options</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <div className="bg-white px-3 py-2 rounded-lg shadow-sm">
                  <div className="text-xs text-gray-600">🚗 18 min</div>
                  <div className="text-xs text-gray-600">11.8 km</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="secondary" className="w-full py-4">
              ✏️ Edit
            </Button>
            <Button variant="secondary" className="w-full py-4 bg-yellow-100 hover:bg-yellow-200 border-yellow-300">
              🔄 Rebook
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="secondary" className="w-full py-4 bg-red-100 hover:bg-red-200 border-red-300 text-red-700">
              ⚠️ Issue
            </Button>
            <Button variant="secondary" className="w-full py-4 bg-gray-100 hover:bg-gray-200">
              ❌ Cancel?
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

