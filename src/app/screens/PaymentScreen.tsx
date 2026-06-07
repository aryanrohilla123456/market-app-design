import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, CreditCard, Smartphone, Building2, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import confetti from 'canvas-confetti';
import { useCart } from '../contexts/CartContext';

interface PaymentScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  amount?: number;
}

const paymentMethods = [
  {
    id: 'mpaisa',
    name: 'M-Paisa',
    icon: '📱',
    type: 'mobile',
    description: 'Pay with M-Paisa wallet',
    color: '#00B894',
  },
  {
    id: 'etisalat',
    name: 'Etisalat Money',
    icon: '💳',
    type: 'mobile',
    description: 'Pay with Etisalat Money',
    color: '#00D4AA',
  },
  {
    id: 'mtn',
    name: 'MTN MobileMoney',
    icon: '📲',
    type: 'mobile',
    description: 'Pay with MTN wallet',
    color: '#FFA502',
  },
  {
    id: 'azapay',
    name: 'AzaPay',
    icon: '💰',
    type: 'wallet',
    description: 'Digital wallet payment',
    color: '#6C5CE7',
  },
  {
    id: 'kabulbank',
    name: 'Kabul Bank',
    icon: '🏦',
    type: 'bank',
    description: 'Online banking',
    color: '#FF6B6B',
  },
  {
    id: 'card',
    name: 'Credit/Debit Card',
    icon: '💳',
    type: 'card',
    description: 'Visa, Mastercard',
    color: '#4ECDC4',
  },
];

export default function PaymentScreen({ onNavigate, amount = 85075 }: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const { clearCart } = useCart();

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setPaymentSuccess(true);

    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    // Clear cart
    clearCart();

    // Navigate to success after 2 seconds
    setTimeout(() => {
      onNavigate('order-success');
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-32 h-32 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center"
          >
            <CheckCircle2 className="w-16 h-16 text-green-600" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold mb-2"
          >
            Payment Successful!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground"
          >
            Your order has been confirmed
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('checkout')}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">Payment</h1>
            <p className="text-sm text-muted-foreground">Select payment method</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Amount to Pay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-0 shadow-md bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] text-white">
            <CardContent className="p-6 text-center">
              <p className="text-white/80 mb-2">Amount to Pay</p>
              <p className="text-4xl font-bold">${amount.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-bold mb-4">Choose Payment Method</h2>
          <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
            <div className="space-y-3">
              {paymentMethods.map((method, index) => (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <div
                    className={`flex items-center space-x-3 p-4 rounded-2xl border-2 transition-all ${
                      selectedMethod === method.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value={method.id} id={method.id} />
                    <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                          style={{ backgroundColor: `${method.color}15` }}
                        >
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    </Label>
                  </div>
                </motion.div>
              ))}
            </div>
          </RadioGroup>
        </motion.div>

        {/* Payment Details Form */}
        <AnimatePresence mode="wait">
          {selectedMethod && (
            <motion.div
              key={selectedMethod}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold mb-4">
                    {paymentMethods.find(m => m.id === selectedMethod)?.name} Details
                  </h3>

                  {(selectedMethod === 'mpaisa' ||
                    selectedMethod === 'etisalat' ||
                    selectedMethod === 'mtn') && (
                    <>
                      <div>
                        <Label htmlFor="mobile">Mobile Number</Label>
                        <Input
                          id="mobile"
                          type="tel"
                          placeholder="+93 70 123 4567"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="pin">PIN</Label>
                        <Input
                          id="pin"
                          type="password"
                          placeholder="Enter your PIN"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                    </>
                  )}

                  {selectedMethod === 'azapay' && (
                    <>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter password"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                    </>
                  )}

                  {selectedMethod === 'kabulbank' && (
                    <>
                      <div>
                        <Label htmlFor="account">Account Number</Label>
                        <Input
                          id="account"
                          placeholder="1234567890"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="bankpin">Internet Banking PIN</Label>
                        <Input
                          id="bankpin"
                          type="password"
                          placeholder="Enter PIN"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                    </>
                  )}

                  {selectedMethod === 'card' && (
                    <>
                      <div>
                        <Label htmlFor="cardnumber">Card Number</Label>
                        <Input
                          id="cardnumber"
                          placeholder="1234 5678 9012 3456"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input
                            id="expiry"
                            placeholder="MM/YY"
                            className="mt-2 h-12 rounded-xl"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            type="password"
                            placeholder="123"
                            className="mt-2 h-12 rounded-xl"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cardname">Cardholder Name</Label>
                        <Input
                          id="cardname"
                          placeholder="AHMAD KARIMI"
                          className="mt-2 h-12 rounded-xl"
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Security Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-muted/50"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-sm mb-1">Secure Payment</p>
            <p className="text-xs text-muted-foreground">
              Your payment information is encrypted and secure. We never store your card details.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t p-4">
        <div className="max-w-lg mx-auto">
          <Button
            size="lg"
            className="w-full rounded-full"
            disabled={!selectedMethod || isProcessing}
            onClick={handlePayment}
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
                Processing...
              </span>
            ) : (
              `Pay $${amount.toLocaleString()}`
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
