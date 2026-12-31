import { useState } from "react";
import api from "@/app/api";
import { toast } from "sonner";
import { getErrorMessage } from "@/utils/getErrorMessage";

const PaymentRow = (props) => {
  const { payment, setPayments, index } = props;
  const [busy, setBusy] = useState(false);

  const handleAccept = async (e) => {
    e.preventDefault();
    setBusy(true);

    try {
      const response = await api.post(`/approval/approvepayment`, {
        payment_id: payment.id,
      });

      setPayments((prev) =>
        prev.map((item) => {
          if (item.id === payment.id) {
            return { ...item, status: "ACCEPTED" };
          }
          return item;
        })
      );

      toast.success(response.data.message);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleReject = async (e) => {
    e.preventDefault();
    if (!window.confirm("Reject this payment?")) return;
    setBusy(true);

    try {
      const response = await api.post(`/approval/rejectpayment`, {
        payment_id: payment.id,
      });

      setPayments((prev) =>
        prev.map((item) => {
          if (item.id === payment.id) {
            return { ...item, status: "REJECTED" };
          }
          return item;
        })
      );

      toast.success(response.data.message);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <tr>
      <td className="border border-1 border-black p-2">{index + 1}</td>
      <td className="border border-1 border-black p-2">{payment.id}</td>
      <td className="border border-1 border-black p-2">
        {payment.first_name + " " + payment.last_name}
      </td>
      <td className="border border-1 border-black p-2">
        {payment.transaction_id}
      </td>
      <td className="border border-1 border-black p-2">{payment.amount}</td>
       <td className="border p-2">
        {payment.early_code || "NA"}
      </td>
      <td className="border border-1 border-black p-2">
        {payment.status !== "PENDING" ? (
          payment.status
        ) : (
          <div className="flex justify-center items-center gap-5">
            <button
              className="bg-green-500 px-2 py-1 rounded-md text-white disabled:opacity-60"
              disabled={busy}
              onClick={handleAccept}
            >
              Accept
            </button>
            <button
              className="bg-red-500 px-2 py-1 rounded-md text-white disabled:opacity-60"
              disabled={busy}
              onClick={handleReject}
            >
              Reject
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default PaymentRow;
