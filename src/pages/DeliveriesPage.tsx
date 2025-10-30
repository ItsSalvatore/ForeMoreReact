import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Search } from 'lucide-react';
import Toast from '../components/ui/Toast';

interface Delivery {
  id: string;
  orderRef: string;
  status: string;
  company: string;
  address: string;
  driver: string;
  driverAvatar?: string;
  team?: string;
  bookedBy: string;
  bookedAt: string;
  expected: string;
}

const mockDeliveries: Delivery[] = [
  {
    id: '389686',
    orderRef: '57058169',
    status: 'Confirmed',
    company: 'HORNBACH',
    address: 'Zonnebloemstraat 6, Sint-Maartensdijk, 4695 EX',
    driver: 'Pisc Nieuwekerk',
    team: 'Confirmed',
    bookedBy: 'Pisc Nieuwekerk',
    bookedAt: '10/10/2025 14:22',
    expected: '17/10/2025 14:30',
  },
  {
    id: '389690',
    orderRef: '57058703',
    status: 'Confirmed',
    company: 'HORNBACH',
    address: 'Vondelweg 24, Rotterdam, 3031 PW',
    driver: 'Ron Breuseker',
    team: 'Confirmed',
    bookedBy: 'Ron Breuseker',
    bookedAt: 'Yesterday 17:53',
    expected: '17/10/2025 07:30',
  },
  {
    id: '389689',
    orderRef: '9043835465',
    status: 'Confirmed',
    company: 'HORNBACH',
    address: 'Donkerstraat 60, Delft, 2611 TH',
    driver: 'Serviceteam Hornbach',
    team: 'Assigned',
    bookedBy: 'Serviceteam Hornbach',
    bookedAt: 'Yesterday 14:49',
    expected: '14/10/2025 14:30',
  },
  {
    id: '389645',
    orderRef: '57054915',
    status: 'Confirmed',
    company: 'HORNBACH',
    address: 'Horst, Christoffelstraat 92, Rotterdam, 3068 RB',
    driver: 'Pisc Nieuwekerk',
    team: 'Confirmed',
    bookedBy: 'Pisc Nieuwekerk',
    bookedAt: '08/10/2025 16:00',
    expected: '14/10/2025 11:30',
  },
  {
    id: '389687',
    orderRef: '57057097',
    status: 'Confirmed',
    company: 'HORNBACH',
    address: 'Amsterdamsestraatweg 277-A, Utrecht, 3551 CE',
    driver: 'Mascha Van Beek',
    team: 'Confirmed',
    bookedBy: 'Mascha Van Beek',
    bookedAt: '10/10/2025 14:33',
    expected: 'Tomorrow 13:30',
  },
];

export default function DeliveriesPage() {
  const navigate = useNavigate();
  const [deliveries] = useState<Delivery[]>(mockDeliveries);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riderFilter, setRiderFilter] = useState('all');
  const [teamFilter, setTeamFilter] = useState('all');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleEditDelivery = (deliveryId: string) => {
    navigate(`/deliveries/${deliveryId}`);
  };

  // Generate avatar with initials
  const getAvatarInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      'bg-indigo-500',
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-orange-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="max-w-full">
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Deliveries</h1>
        <p className="text-slate-600">Track and manage all delivery orders</p>
      </div>

      {/* Filters Bar */}
      <div className="card-elevated p-3 mb-6">
        <div className="flex flex-wrap gap-2 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-white appearance-none pr-7 cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.4rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.2em 1.2em' }}
            >
              <option value="all">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="assigned">Assigned</option>
              <option value="in-transit">In Transit</option>
              <option value="delivered">Delivered</option>
            </select>

            <select
              value={riderFilter}
              onChange={(e) => setRiderFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-white appearance-none pr-7 cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.4rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.2em 1.2em' }}
            >
              <option value="all">All Riders</option>
              <option value="pisc">Pisc Nieuwekerk</option>
              <option value="ron">Ron Breuseker</option>
              <option value="mascha">Mascha Van Beek</option>
            </select>

            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 bg-white appearance-none pr-7 cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.4rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.2em 1.2em' }}
            >
              <option value="all">All Teams</option>
              <option value="confirmed">Confirmed</option>
              <option value="assigned">Assigned</option>
            </select>

            <input
              type="date"
              className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />

            <input
              type="date"
              className="px-3 py-1.5 border border-slate-200 rounded text-xs font-medium focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Deliveries Table */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                  <input type="checkbox" className="rounded border-slate-300 w-3.5 h-3.5" />
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Order #</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Actions</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Order ref</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Delivery address</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Driver</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Booked at</th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">Expected</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {deliveries.map((delivery, index) => (
                <tr key={delivery.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-3 py-2">
                    <input type="checkbox" className="rounded border-slate-300 w-3.5 h-3.5" />
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs font-medium text-slate-700">{delivery.id}</div>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => handleEditDelivery(delivery.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FFC107] hover:bg-[#FFB300] text-slate-900 text-xs font-semibold rounded shadow-sm transition-colors"
                    >
                      <Edit size={12} />
                      Edit
                    </button>
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer mb-1">
                      {delivery.orderRef}
                    </div>
                    <div>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide" style={{backgroundColor: '#FEF3C7', color: '#92400E'}}>
                        {delivery.company}
                      </span>
                    </div>
                    <div className="mt-0.5">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                        {delivery.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs text-slate-700 max-w-xs leading-tight">{delivery.address}</div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 ${getAvatarColor(index)} rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-sm`}>
                        {getAvatarInitials(delivery.driver)}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-800 leading-tight">{delivery.driver}</div>
                        {delivery.team && (
                          <div className="text-[10px] text-slate-500">{delivery.team}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs text-slate-600">{delivery.bookedAt}</div>
                    <div className="text-[10px] text-slate-500">by {delivery.bookedBy}</div>
                  </td>
                  <td className="px-3 py-2">
                    <div className="text-xs text-slate-700 font-medium">{delivery.expected}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
