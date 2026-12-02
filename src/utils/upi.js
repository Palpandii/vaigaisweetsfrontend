/** Link that opens (the UPI ID is validated by the server, so it is safe to leave unencoded; apps expect name@bank). Opens GPay, PhonePe, Paytm or any UPI app with the amount and payee already filled in. */
export const upiLink = ({ id, name, amount, note }) =>
    `upi://pay?pa=${id}&pn=${encodeURIComponent(name)}&am=${Number(amount).toFixed(2)}&cu=INR&tn=${encodeURIComponent(note)}`;

export const paymentText = (method, status) => {
    if (method !== 'UPI') return status === 'PAID' ? 'Cash on delivery: paid' : 'Cash on delivery: pay when your order arrives';
    return {
        PENDING: 'UPI: payment not received yet',
        SUBMITTED: 'UPI: we received your reference and are checking your payment',
        PAID: 'UPI: payment received. Thank you!',
        FAILED: 'UPI: we could not match your payment. Please check the reference and send it again',
    }[status] || '';
};