import { useState } from 'react';
import { ChevronDown, ChevronUp, Upload, MapPin, Calendar, User, Package, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function BookPage() {
  const [uploadExpanded, setUploadExpanded] = useState(true);
  const [addressesExpanded, setAddressesExpanded] = useState(true);
  const [deliveryTypeExpanded, setDeliveryTypeExpanded] = useState(true);
  const [customerExpanded, setCustomerExpanded] = useState(true);
  const [orderDetailsExpanded, setOrderDetailsExpanded] = useState(true);
  
  const [prefillForm, setPrefillForm] = useState(true);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [liftAvailable, setLiftAvailable] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Form data
  const [pickupAddress, setPickupAddress] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [floorLevel, setFloorLevel] = useState('0');
  const [deliveryDate, setDeliveryDate] = useState('2025-10-14');
  const [recipientName, setRecipientName] = useState('Mano Salvatore');
  const [recipientPhone, setRecipientPhone] = useState('+31648332984');
  const [orderNumber, setOrderNumber] = useState('');
  const [productType, setProductType] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    
    // In a real app, you would submit the data to an API
    alert('Payment processed! Your delivery has been booked.');
  };

  const timeSlots = [
    { value: '07:30-10:30', label: '07:30 - 10:30', price: '€29.99' },
    { value: '10:30-13:30', label: '10:30 - 13:30', price: '€24.99' },
    { value: '13:30-16:30', label: '13:30 - 16:30', price: '€24.99' },
    { value: '16:30-19:30', label: '16:30 - 19:30', price: '€29.99' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">
          Book a delivery
        </h1>
        <p className="text-slate-600">Fill in the details to schedule your delivery</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Upload Section */}
        <div className="card-elevated overflow-hidden">
          <button
            type="button"
            onClick={() => setUploadExpanded(!uploadExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-indigo-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Upload size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-indigo-900">Upload an invoice or packing slip</span>
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1">
                <Sparkles size={12} />
                New
              </span>
            </div>
            {uploadExpanded ? <ChevronUp size={20} className="text-indigo-600" /> : <ChevronDown size={20} className="text-indigo-600" />}
          </button>
          
          {uploadExpanded && (
            <div className="px-6 pb-6 border-t border-indigo-50">
              <p className="text-sm text-indigo-600 mb-4 mt-4">
                Save time by uploading a packing slip or invoice for this delivery. We'll help prefill
                the form to speed things up. Uploading a packing slip will help us avoid delivery issues.
              </p>
              
              <div className="border-2 border-dashed border-indigo-200 rounded-2xl p-12 text-center bg-indigo-50/30 hover:bg-indigo-50/50 transition-colors cursor-pointer">
                <Upload size={56} className="mx-auto text-indigo-400 mb-3" />
                <p className="text-sm text-indigo-900 font-medium mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-indigo-600">Only .pdf, .png, .jpg, .jpeg files are accepted</p>
              </div>

              <div className="mt-4">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={prefillForm}
                    onChange={(e) => setPrefillForm(e.target.checked)}
                    className="w-5 h-5 text-indigo-600 rounded-lg border-indigo-300 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-indigo-900 group-hover:text-indigo-600 transition-colors">Prefill the form automatically</span>
                </label>
              </div>

              <Button 
                type="button"
                variant="secondary"
                className="w-full mt-4 bg-gradient-to-r from-yellow-200 to-yellow-300 hover:from-yellow-300 hover:to-yellow-400 text-indigo-900 border-0 shadow-lg shadow-yellow-200"
              >
                Upload Document
              </Button>

              <p className="text-xs text-indigo-600 text-center mt-3">
                You've used <span className="font-bold">0 out of 5</span> uploads this month.
                <br />
                <button type="button" className="text-indigo-600 hover:text-indigo-800 underline font-medium">Upgrade your plan</button> for unlimited uploads.
              </p>
            </div>
          )}
        </div>

        {/* Addresses Section */}
        <div className="card-elevated overflow-hidden">
          <button
            type="button"
            onClick={() => setAddressesExpanded(!addressesExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-indigo-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <MapPin size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-indigo-900">Addresses</span>
            </div>
            {addressesExpanded ? <ChevronUp size={20} className="text-indigo-600" /> : <ChevronDown size={20} className="text-indigo-600" />}
          </button>
          
          {addressesExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-indigo-50 pt-6">
              <Input
                label="Pickup address"
                placeholder="Enter pickup address"
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                icon={<MapPin size={18} />}
              />
              
              <Input
                label="Delivery address"
                placeholder="Enter delivery address"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                icon={<MapPin size={18} />}
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-2">Floor level</label>
                  <select 
                    value={floorLevel}
                    onChange={(e) => setFloorLevel(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-indigo-100 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm hover:shadow-md text-indigo-900"
                  >
                    {[...Array(11)].map((_, i) => (
                      <option key={i} value={i}>{i === 0 ? 'Ground floor' : `${i}${i === 1 ? 'st' : i === 2 ? 'nd' : i === 3 ? 'rd' : 'th'} floor`}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer group pb-3">
                    <input
                      type="checkbox"
                      checked={liftAvailable}
                      onChange={(e) => setLiftAvailable(e.target.checked)}
                      className="w-5 h-5 text-indigo-600 rounded-lg border-indigo-300 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-indigo-900 group-hover:text-indigo-600 transition-colors">Lift available</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Delivery Type Section */}
        <div className="card-elevated overflow-hidden">
          <button
            type="button"
            onClick={() => setDeliveryTypeExpanded(!deliveryTypeExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-indigo-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Calendar size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-indigo-900">Delivery date & time</span>
            </div>
            {deliveryTypeExpanded ? <ChevronUp size={20} className="text-indigo-600" /> : <ChevronDown size={20} className="text-indigo-600" />}
          </button>
          
          {deliveryTypeExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-indigo-50 pt-6">
              <Input
                label="Delivery date"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                icon={<Calendar size={18} />}
              />

              <div>
                <label className="block text-sm font-medium text-indigo-900 mb-3">Select time slot</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.value}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot.value)}
                      className={`p-4 rounded-xl border-2 transition-all text-left ${
                        selectedTimeSlot === slot.value
                          ? 'border-indigo-500 bg-indigo-50 shadow-lg'
                          : 'border-indigo-100 hover:border-indigo-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-900">{slot.label}</span>
                        <span className="text-indigo-600 font-semibold">{slot.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Customer Details Section */}
        <div className="card-elevated overflow-hidden">
          <button
            type="button"
            onClick={() => setCustomerExpanded(!customerExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-indigo-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-indigo-900">Customer details</span>
            </div>
            {customerExpanded ? <ChevronUp size={20} className="text-indigo-600" /> : <ChevronDown size={20} className="text-indigo-600" />}
          </button>
          
          {customerExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-indigo-50 pt-6">
              <Input
                label="Recipient name"
                placeholder="Enter recipient name"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                icon={<User size={18} />}
              />
              
              <Input
                label="Phone number"
                placeholder="+31 6 1234 5678"
                type="tel"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Order Details Section */}
        <div className="card-elevated overflow-hidden">
          <button
            type="button"
            onClick={() => setOrderDetailsExpanded(!orderDetailsExpanded)}
            className="w-full flex items-center justify-between p-6 hover:bg-indigo-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                <Package size={20} className="text-white" />
              </div>
              <span className="text-lg font-bold text-indigo-900">Order details</span>
            </div>
            {orderDetailsExpanded ? <ChevronUp size={20} className="text-indigo-600" /> : <ChevronDown size={20} className="text-indigo-600" />}
          </button>
          
          {orderDetailsExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-indigo-50 pt-6">
              <Input
                label="Order number"
                placeholder="Enter order number"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
              
              <Input
                label="Product type"
                placeholder="e.g., Furniture, Electronics"
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Summary and Submit */}
        <div className="card-elevated p-6">
          <h3 className="text-xl font-bold text-indigo-900 mb-4">Order summary</h3>
          
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-indigo-900">
              <span>Delivery fee</span>
              <span className="font-semibold">€24.99</span>
            </div>
            <div className="flex justify-between text-indigo-900">
              <span>Service fee</span>
              <span className="font-semibold">€2.50</span>
            </div>
            <div className="border-t border-indigo-100 pt-3 flex justify-between text-lg font-bold text-indigo-900">
              <span>Total</span>
              <span>€27.49</span>
            </div>
          </div>

          <label className="flex items-start gap-3 cursor-pointer group mb-6">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="w-5 h-5 text-indigo-600 rounded-lg border-indigo-300 focus:ring-indigo-500 mt-0.5"
            />
            <span className="text-sm text-indigo-900 group-hover:text-indigo-600 transition-colors">
              I accept the <button type="button" className="underline font-medium">terms and conditions</button> and <button type="button" className="underline font-medium">privacy policy</button>
            </span>
          </label>

          <Button 
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!acceptTerms}
          >
            <Package size={20} />
            Confirm & Pay €27.49
          </Button>
        </div>
      </form>
    </div>
  );
}
