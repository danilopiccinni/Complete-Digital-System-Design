import { useState } from 'react';
import { ArrowLeft, CreditCard, Building, Truck, CheckCircle } from 'lucide-react';
import { Product } from '../data/products';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CheckoutPageProps {
  items: CartItem[];
  onBack: () => void;
  onComplete: () => void;
}

export function CheckoutPage({ items, onBack, onComplete }: CheckoutPageProps) {
  const [step, setStep] = useState<'info' | 'payment' | 'confirm'>('info');
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  const [formData, setFormData] = useState({
    // Dati personali
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Dati azienda
    company: '',
    vatNumber: '',
    
    // Indirizzo fatturazione
    billStreet: '',
    billCity: '',
    billProvince: '',
    billZip: '',
    billCountry: 'Italia',
    
    // Indirizzo spedizione
    sameAddress: true,
    shipStreet: '',
    shipCity: '',
    shipProvince: '',
    shipZip: '',
    shipCountry: 'Italia',
    
    // Note
    notes: ''
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.22;
  const shipping = subtotal > 500 ? 0 : 45;
  const total = subtotal + tax + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'info') {
      setStep('payment');
    } else if (step === 'payment') {
      setStep('confirm');
      // Simula processamento pagamento
      setTimeout(() => {
        onComplete();
      }, 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-black mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Torna al carrello
      </button>

      <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

      {/* Progress indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === 'info'
                  ? 'bg-black text-white'
                  : 'bg-green-600 text-white'
              }`}
            >
              {step === 'info' ? '1' : <CheckCircle className="w-6 h-6" />}
            </div>
            <span className="ml-3 font-medium">Dati di spedizione</span>
          </div>
          <div className="w-16 h-0.5 bg-gray-300" />
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === 'payment'
                  ? 'bg-black text-white'
                  : step === 'confirm'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
            >
              {step === 'confirm' ? <CheckCircle className="w-6 h-6" /> : '2'}
            </div>
            <span className="ml-3 font-medium">Pagamento</span>
          </div>
          <div className="w-16 h-0.5 bg-gray-300" />
          <div className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === 'confirm'
                  ? 'bg-black text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
            >
              3
            </div>
            <span className="ml-3 font-medium">Conferma</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            {step === 'info' && (
              <div className="space-y-8">
                {/* Dati personali */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Dati cliente
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nome *</Label>
                      <Input
                        id="firstName"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Cognome *</Label>
                      <Input
                        id="lastName"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefono *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Azienda</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="vatNumber">Partita IVA</Label>
                      <Input
                        id="vatNumber"
                        value={formData.vatNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, vatNumber: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Indirizzo fatturazione */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Indirizzo di fatturazione
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label htmlFor="billStreet">Via e numero civico *</Label>
                      <Input
                        id="billStreet"
                        required
                        value={formData.billStreet}
                        onChange={(e) =>
                          setFormData({ ...formData, billStreet: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="md:col-span-2">
                        <Label htmlFor="billCity">Città *</Label>
                        <Input
                          id="billCity"
                          required
                          value={formData.billCity}
                          onChange={(e) =>
                            setFormData({ ...formData, billCity: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="billProvince">Provincia *</Label>
                        <Input
                          id="billProvince"
                          required
                          maxLength={2}
                          placeholder="BZ"
                          value={formData.billProvince}
                          onChange={(e) =>
                            setFormData({ ...formData, billProvince: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="billZip">CAP *</Label>
                        <Input
                          id="billZip"
                          required
                          value={formData.billZip}
                          onChange={(e) =>
                            setFormData({ ...formData, billZip: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Indirizzo spedizione */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Indirizzo di spedizione
                  </h3>
                  <div className="mb-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.sameAddress}
                        onChange={(e) =>
                          setFormData({ ...formData, sameAddress: e.target.checked })
                        }
                        className="rounded"
                      />
                      <span className="text-sm">
                        Uguale all'indirizzo di fatturazione
                      </span>
                    </label>
                  </div>
                  {!formData.sameAddress && (
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor="shipStreet">Via e numero civico *</Label>
                        <Input
                          id="shipStreet"
                          required={!formData.sameAddress}
                          value={formData.shipStreet}
                          onChange={(e) =>
                            setFormData({ ...formData, shipStreet: e.target.value })
                          }
                        />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                          <Label htmlFor="shipCity">Città *</Label>
                          <Input
                            id="shipCity"
                            required={!formData.sameAddress}
                            value={formData.shipCity}
                            onChange={(e) =>
                              setFormData({ ...formData, shipCity: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="shipProvince">Provincia *</Label>
                          <Input
                            id="shipProvince"
                            required={!formData.sameAddress}
                            maxLength={2}
                            placeholder="BZ"
                            value={formData.shipProvince}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                shipProvince: e.target.value
                              })
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor="shipZip">CAP *</Label>
                          <Input
                            id="shipZip"
                            required={!formData.sameAddress}
                            value={formData.shipZip}
                            onChange={(e) =>
                              setFormData({ ...formData, shipZip: e.target.value })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Note */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <Label htmlFor="notes">Note ordine (opzionale)</Label>
                  <textarea
                    id="notes"
                    rows={4}
                    className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Eventuali richieste particolari..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-black hover:bg-gray-800">
                  Continua al pagamento
                </Button>
              </div>
            )}

            {step === 'payment' && (
              <div className="space-y-8">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Metodo di pagamento
                  </h3>

                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <RadioGroupItem value="card" id="card" />
                        <div className="flex-1">
                          <div className="font-medium">Carta di credito/debito</div>
                          <div className="text-sm text-gray-600">
                            Visa, Mastercard, American Express
                          </div>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <RadioGroupItem value="bank" id="bank" />
                        <div className="flex-1">
                          <div className="font-medium">Bonifico bancario</div>
                          <div className="text-sm text-gray-600">
                            Riceverai i dettagli via email
                          </div>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <RadioGroupItem value="invoice" id="invoice" />
                        <div className="flex-1">
                          <div className="font-medium">Pagamento a 30 giorni</div>
                          <div className="text-sm text-gray-600">
                            Solo per clienti aziendali registrati
                          </div>
                        </div>
                      </label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === 'card' && (
                    <div className="mt-6 space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Numero carta</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Scadenza</Label>
                          <Input id="expiry" placeholder="MM/AA" required />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input id="cvv" placeholder="123" required />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={() => setStep('info')}
                  >
                    Indietro
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 bg-black hover:bg-gray-800"
                  >
                    Conferma ordine
                  </Button>
                </div>
              </div>
            )}

            {step === 'confirm' && (
              <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Ordine confermato!
                </h2>
                <p className="text-gray-600 mb-8">
                  Grazie per il tuo ordine. Riceverai una conferma via email a breve.
                </p>
                <div className="inline-flex items-center justify-center animate-spin">
                  <div className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full" />
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Riepilogo */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
            <h3 className="font-semibold text-lg mb-6">Riepilogo ordine</h3>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-50 rounded overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {item.product.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      Qtà: {item.quantity}
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-700">
                <span>Subtotale</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>IVA</span>
                <span>€{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Spedizione</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600">Gratuita</span>
                  ) : (
                    `€${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex justify-between items-center">
              <span className="font-semibold text-lg">Totale</span>
              <span className="font-bold text-2xl">€{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
