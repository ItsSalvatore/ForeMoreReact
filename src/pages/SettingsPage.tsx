import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">Settings</h1>
        <p className="text-slate-600">Manage your company settings and preferences</p>
      </div>

      <div className="max-w-4xl space-y-6">
        {/* Company Settings */}
        <div className="card-elevated p-8">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Company Information</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Company Name" defaultValue="Foremore" />
              <Input label="KvK Number" defaultValue="87891026" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="BTW Number" defaultValue="NL864438977B01" />
              <Input label="Phone" defaultValue="+31 6 819 289 37" />
            </div>
            <Input label="Email" type="email" defaultValue="contact@foremore.com" />
            <Input label="Address" defaultValue="Amsterdam, Netherlands" />
            <div className="pt-4">
              <Button variant="primary" icon={<Save size={18} />}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="card-elevated p-8">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Notifications</h2>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" defaultChecked />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">Email notifications for new bookings</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" defaultChecked />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">SMS alerts for delivery status updates</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">Weekly performance reports</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" defaultChecked />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">Driver activity notifications</span>
            </label>
            <div className="pt-4">
              <Button variant="primary" icon={<Save size={18} />}>
                Save Preferences
              </Button>
            </div>
          </div>
        </div>

        {/* API Settings */}
        <div className="card-elevated p-8">
          <h2 className="text-xl font-bold mb-6 text-slate-900">API Configuration</h2>
          <div className="space-y-4">
            <Input label="API Key" type="password" defaultValue="••••••••••••••••" />
            <Input label="Webhook URL" placeholder="https://your-domain.com/webhook" />
            <div className="pt-4">
              <Button variant="primary" icon={<Save size={18} />}>
                Update API Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Zone Settings */}
        <div className="card-elevated p-8">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Zone Configuration</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Default Zone" defaultValue="Rotterdam-The Hague" />
              <Input label="Max Delivery Radius (km)" type="number" defaultValue="50" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" defaultChecked />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">Auto-assign deliveries to nearest driver</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded-lg border-slate-300 focus:ring-indigo-500" defaultChecked />
              <span className="text-slate-700 group-hover:text-slate-900 transition-colors">Enable route optimization</span>
            </label>
            <div className="pt-4">
              <Button variant="primary" icon={<Save size={18} />}>
                Save Zone Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



