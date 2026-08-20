// PaymentService abstraction — supports Razorpay, Stripe, and UPI-compatible
// gateways. No raw card information is ever stored. Real payment credentials
// must live in backend secrets, never in frontend code. In DEMO_MODE the
// checkout runs in a clearly marked test/sandbox mode.
import { DEMO_MODE } from './config';

export const PAYMENT_METHODS = [
  { id: 'razorpay', label: 'Razorpay', available: false },
  { id: 'stripe', label: 'Stripe', available: false },
  { id: 'upi', label: 'UPI', available: false },
  { id: 'test', label: 'Test / Sandbox', available: true },
];

export const PaymentService = {
  isLiveMode() {
    return !DEMO_MODE && PAYMENT_METHODS.some((m) => m.id !== 'test' && m.available);
  },

  async createOrder({ amount, method, billing_period }) {
    if (DEMO_MODE || method === 'test') {
      // Sandbox: no real charge. Returns a test order + payment record.
      return {
        order_id: 'test_order_' + Date.now(),
        amount,
        method: 'test',
        status: 'pending',
        sandbox: true,
      };
    }
    // Real implementation: call a backend function that creates a provider order
    // using server-side secrets (Razorpay/Stripe keys) and returns checkout details.
    // return await base44.functions.createPaymentOrder({ amount, method, billing_period });
    throw new Error('Live payment gateway not connected. Use test mode.');
  },

  async confirmPayment({ order_id, payment_id, method }) {
    if (DEMO_MODE || method === 'test') {
      return { status: 'paid', transaction_id: 'test_txn_' + Date.now(), sandbox: true };
    }
    throw new Error('Live payment gateway not connected.');
  },
};