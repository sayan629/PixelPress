import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, Badge } from '../components/ui';
import api from '../api/axios';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    api.get('/payments/history').then((res) => setPayments(res.data.payments || [])).catch(() => {});
  }, []);
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">Payment History</h1>
          <p className="mt-1 text-sm text-[#A1A1AA]">View your Razorpay Test Mode subscription transactions.</p>
        </div>

        <Card className="overflow-x-auto p-0">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#29293A] bg-[#12121C] text-xs uppercase text-[#A1A1AA]">
              <tr>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Plan</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Order ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#29293A]">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-[#A1A1AA]">
                    No payments recorded yet.
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p._id}>
                    <td className="px-5 py-3.5 text-[#F8FAFC]">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3.5 capitalize text-[#F8FAFC]">{p.planName}</td>
                    <td className="px-5 py-3.5 font-mono text-[#F8FAFC]">₹{p.amount}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant="success">{p.paymentStatus}</Badge>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#A1A1AA]">{p.razorpayOrderId}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardLayout>
  );
}
