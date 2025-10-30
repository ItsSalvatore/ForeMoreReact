import Header from '../components/Header';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import { Plus } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string;
  status: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Pisc Nieuwekerk',
    email: 'pisc.n@foremore.com',
    role: 'Driver',
    phone: '+31 6 123 456 78',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Ron Breuseker',
    email: 'ron.b@foremore.com',
    role: 'Driver',
    phone: '+31 6 234 567 89',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Houdaifa Akachar',
    email: 'houdaifa.a@foremore.com',
    role: 'Driver',
    phone: '+31 6 345 678 90',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Donevan Purperhart',
    email: 'donevan.p@foremore.com',
    role: 'Driver',
    phone: '+31 6 456 789 01',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Admin User',
    email: 'admin@foremore.com',
    role: 'Administrator',
    phone: '+31 6 819 289 37',
    status: 'Active',
  },
];

export default function UsersPage() {
  const columns = [
    { key: 'id', header: '#' },
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    {
      key: 'role',
      header: 'Role',
      render: (user: User) => (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            user.role === 'Administrator'
              ? 'bg-purple-100 text-purple-800'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {user.role}
        </span>
      ),
    },
    { key: 'phone', header: 'Phone' },
    {
      key: 'status',
      header: 'Status',
      render: (user: User) => (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            user.status === 'Active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {user.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            Edit
          </Button>
          <Button variant="ghost" size="sm">
            View
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header title="Users" />

      <div className="mb-6">
        <Button variant="primary" icon={<Plus size={18} />}>
          Add New User
        </Button>
      </div>

      <Table data={mockUsers} columns={columns} />
    </div>
  );
}



