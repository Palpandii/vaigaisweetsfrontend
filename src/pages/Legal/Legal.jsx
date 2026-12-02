import SectionHeading from '@/components/common/SectionHeading';

const CONTENT = {
  privacy: ['Privacy Policy', 'We collect only the details needed to deliver your order: name, mobile number and address. We never sell your data. We use them only to confirm and deliver your order.'],
  terms: ['Terms & Conditions', 'Orders are confirmed on WhatsApp or by phone. Snacks are made fresh, so cancellations are accepted only before preparation begins. Delivery charges, if any, are confirmed with you before the order is finalised.'],
};

export default function Legal({ type }) {
  const [title, text] = CONTENT[type];
  return <div className="container-x section-y max-w-3xl"><SectionHeading title={title} /><p className="leading-loose">{text}</p></div>;
}
