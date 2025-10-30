import { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Toast from '../components/ui/Toast';
import { Edit, Settings, AlertTriangle, MoreVertical } from 'lucide-react';

interface Route {
  id: string;
  rider: string;
  date: string;
  zone: string;
  numberOfDrops: number;
  vehicle: string;
  company?: string;
}

const mockRoutes: Route[] = [
  {
    id: '2590',
    rider: 'Hosslufzit Jikarcht',
    date: '2025-10-17',
    zone: 'Amsterdam metropolitan Area',
    numberOfDrops: 5,
    vehicle: 'Grey Ford KDG-51-J',
    company: 'HORNBACH'
  },
  {
    id: '2591',
    rider: 'Domaan Poerstkema',
    date: '2025-10-16',
    zone: 'Rotterdam-The Hague Metropolitan Area',
    numberOfDrops: 3,
    vehicle: '082 Don Haag KDONEN',
  },
  {
    id: '2592',
    rider: 'Domaan Poerstkema',
    date: '2025-10-17',
    zone: 'Rotterdam-The Hague Metropolitan Area',
    numberOfDrops: 5,
    vehicle: '082 Don Haag KDONEN',
  },
  {
    id: '2593',
    rider: 'Charel Hijss',
    date: '2025-10-13',
    zone: 'Amsterdam metropolitan Area',
    numberOfDrops: 5,
    vehicle: 'Grey Ford KDG-51-J',
  },
  {
    id: '2594',
    rider: 'Charel Hijss',
    date: '2025-10-13',
    zone: 'Amsterdam metropolitan Area',
    numberOfDrops: 5,
    vehicle: 'Grey Ford KDG-51-J',
  },
  {
    id: '2595',
    rider: 'Anolic Zastrin',
    date: '2025-10-10',
    zone: 'Amsterdam metropolitan Area',
    numberOfDrops: 5,
    vehicle: 'Grey Ford KDG-51-J',
  },
];

export default function RoutesPage() {
  const [routes] = useState<Route[]>(mockRoutes);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isDriverModalOpen, setIsDriverModalOpen] = useState(false);
  const [isZoneModalOpen, setIsZoneModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [showSuggestion, setShowSuggestion] = useState(true);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedRoutes, setSelectedRoutes] = useState<Set<string>>(new Set());

  const handleEditRoute = (route: Route) => {
    setSelectedRoute(route);
    setIsDriverModalOpen(true);
  };

  const handleAssignDriver = () => {
    setIsDriverModalOpen(false);
    setSuccessMessage('Routes redistributed');
    setShowSuccessToast(true);
  };

  const handleToggleRoute = (routeId: string) => {
    const newSelected = new Set(selectedRoutes);
    if (newSelected.has(routeId)) {
      newSelected.delete(routeId);
    } else {
      newSelected.add(routeId);
    }
    setSelectedRoutes(newSelected);
  };

  const handleToggleAll = () => {
    if (selectedRoutes.size === routes.length) {
      setSelectedRoutes(new Set());
    } else {
      setSelectedRoutes(new Set(routes.map(r => r.id)));
    }
  };

  const handleClearRoutes = () => {
    setSuccessMessage('Routes were successfully cleared');
    setShowSuccessToast(true);
    setSelectedRoutes(new Set());
  };

  return (
    <div className="max-w-full">
      {showSuccessToast && (
        <Toast
          message={successMessage}
          type="success"
          onClose={() => setShowSuccessToast(false)}
        />
      )}
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Routes</h1>
        <p className="text-slate-600">Manage delivery routes and driver assignments</p>
      </div>

      {/* Redistribution Date & Search */}
      <div className="card-elevated p-4 mb-4">
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Redistribution date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Search 🔍</label>
            <input
              type="text"
              placeholder="Search routes..."
              className="w-full px-3 py-2 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card-elevated p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => setSelectedFilter('redistribute')}
            className="flex items-center gap-2 px-4 py-2 bg-[#3F51B5] hover:bg-[#3949AB] text-white text-sm font-medium rounded shadow-sm transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 1l4 4-4 4" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              <path d="M7 23l-4-4 4-4" />
              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
            </svg>
            Redistribute
          </button>
          <button
            onClick={() => setSelectedFilter('zones')}
            className="flex items-center gap-2 px-4 py-2 bg-[#3F51B5] hover:bg-[#3949AB] text-white text-sm font-medium rounded shadow-sm transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            Zones
          </button>
          <button
            onClick={() => setSelectedFilter('vehicles')}
            className="flex items-center gap-2 px-4 py-2 bg-[#3F51B5] hover:bg-[#3949AB] text-white text-sm font-medium rounded shadow-sm transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2" />
              <circle cx="6.5" cy="16.5" r="2.5" />
              <circle cx="16.5" cy="16.5" r="2.5" />
            </svg>
            Vehicles
          </button>

          <div className="flex gap-2 ml-auto">
            <div>
              <label className="block text-[10px] font-medium text-slate-600 mb-1">From</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-medium text-slate-600 mb-1">To</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="px-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="flex items-end gap-1">
              <button className="px-3 py-2 border border-red-500 text-red-500 hover:bg-red-50 rounded transition-colors">
                <Edit size={16} />
              </button>
              <button className="px-3 py-2 border border-slate-300 hover:bg-slate-50 rounded transition-colors">
                <MoreVertical size={16} className="text-slate-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Suggestion Alert */}
      {showSuggestion && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertTriangle size={20} className="text-orange-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-semibold text-orange-900 mb-1">Driver Suggestion</h3>
            <p className="text-sm text-orange-800">
              Rotterdam-The Hague Metropolitan Area has a high delivery density. Consider moving Driver B from Amsterdam metropolitan Area to assist.
            </p>
          </div>
          <button
            onClick={() => setShowSuggestion(false)}
            className="text-orange-600 hover:text-orange-800"
          >
            ✕
          </button>
        </div>
      )}

      {/* Routes Table */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide w-8">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-300 w-3.5 h-3.5"
                    checked={selectedRoutes.size === routes.length}
                    onChange={handleToggleAll}
                  />
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">#</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Rider</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Date</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Zone</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Number of drops</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Vehicle</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {routes.map((route, index) => (
                <tr key={route.id} className={`hover:bg-slate-50/50 transition-colors ${selectedRoutes.has(route.id) ? 'bg-indigo-50/30' : ''}`}>
                  <td className="px-3 py-2">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-300 w-3.5 h-3.5"
                      checked={selectedRoutes.has(route.id)}
                      onChange={() => handleToggleRoute(route.id)}
                    />
                  </td>
                  <td className="px-3 py-2 text-xs text-slate-700 font-medium">{route.id}</td>
                  <td className="px-3 py-2">
                    <div className="text-xs font-medium text-slate-800">{route.rider}</div>
                    {route.company && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide mt-1" style={{backgroundColor: '#FEF3C7', color: '#92400E'}}>
                        {route.company}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-xs text-slate-600">{route.date}</td>
                  <td className="px-3 py-2 text-xs text-slate-700">{route.zone}</td>
                  <td className="px-3 py-2 text-xs text-slate-700 font-medium">{route.numberOfDrops}</td>
                  <td className="px-3 py-2 text-xs text-slate-600">{route.vehicle}</td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => handleEditRoute(route)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FFC107] hover:bg-[#FFB300] text-slate-900 text-xs font-semibold rounded shadow-sm transition-colors"
                    >
                      <Edit size={12} />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Assignment Modal */}
      <Modal
        isOpen={isDriverModalOpen}
        onClose={() => setIsDriverModalOpen(false)}
        title="Driver"
      >
        {selectedRoute && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600 mb-4">
                <span className="font-semibold">Zone:</span> {selectedRoute.zone}
              </p>
              <div className="flex items-center justify-center text-center py-4">
                <span className="text-4xl">TO</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                <span className="font-semibold">Zone:</span> Rotterdam-The Hague Metropolitan Area
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Driver
              </label>
              <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                <option value="">Choose a driver...</option>
                <option value="driver1">Hosslufzit Jikarcht</option>
                <option value="driver2">Domaan Poerstkema</option>
                <option value="driver3">Charel Hijss</option>
                <option value="driver4">Anolic Zastrin</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="secondary" onClick={() => setIsDriverModalOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button variant="primary" onClick={handleAssignDriver} className="flex-1">
                Confirm
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
