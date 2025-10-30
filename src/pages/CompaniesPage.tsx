import Header from '../components/Header';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import { Plus } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  kvk: string;
  btw: string;
  contact: string;
  email: string;
  phone: string;
}

const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'HORNBACH',
    kvk: '12345678',
    btw: 'NL123456789B01',
    contact: 'Jan de Vries',
    email: 'contact@hornbach.nl',
    phone: '+31 20 123 4567',
  },
  {
    id: '2',
    name: 'Praxis',
    kvk: '87654321',
    btw: 'NL987654321B01',
    contact: 'Maria van Dam',
    email: 'info@praxis.nl',
    phone: '+31 20 765 4321',
  },
  {
    id: '3',
    name: 'Gamma',
    kvk: '11223344',
    btw: 'NL112233445B01',
    contact: 'Peter Jansen',
    email: 'service@gamma.nl',
    phone: '+31 20 334 5566',
  },
];

export default function CompaniesPage() {
  const columns = [
    { key: 'id', header: '#' },
    { key: 'name', header: 'Company Name' },
    { key: 'kvk', header: 'KvK Number' },
    { key: 'btw', header: 'BTW Number' },
    { key: 'contact', header: 'Contact Person' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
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
      <Header title="Companies" />

      <div className="mb-6">
        <Button variant="primary" icon={<Plus size={18} />}>
          Add New Company
        </Button>
      </div>

      <Table data={mockCompanies} columns={columns} />
    </div>
  );
}



