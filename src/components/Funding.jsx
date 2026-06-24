import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Laptop, User, CheckCircle2 } from 'lucide-react';

const Funding = () => {
  const terms = [
    {
      title: "FIRST TERM",
      date: "SEPTEMBER – DECEMBER 2026",
      items: [
        { name: "Food & Nutrition Support", desc: "JHS 8 Students • 4 Months", amount: "GHC 8,000", icon: <Apple size={20}/> },
        { name: "Food & Nutrition Support", desc: "SHS 5 Students • 4 Months", amount: "GHC 2,500", icon: <Apple size={20}/> },
        { name: "Mono Recycled Desks", desc: "8 Desks × GHC 300", amount: "GHC 2,400", icon: <CheckCircle2 size={20}/> },
        { name: "Laptops for STEAM Training", desc: "5 Units × GHC 3,000", amount: "GHC 15,000", icon: <Laptop size={20}/> },
        { name: "Staff Operational Stipends", desc: "3 Months", amount: "GHC 3,200", icon: <User size={20}/> },
        { name: "Miscellaneous General Support", desc: "Operational Funds", amount: "GHC 1,000", icon: <CheckCircle2 size={20}/> }
      ],
      subtotal: "GHC 32,100"
    },
    {
      title: "SECOND TERM",
      date: "JANUARY – APRIL 2027",
      items: [
        { name: "Food & Nutrition Support", desc: "JHS 8 Students • 4 Months", amount: "GHC 2,400", icon: <Apple size={20}/> },
        { name: "Food & Nutrition Support", desc: "SHS 5 Students • 4 Months", amount: "GHC 1,200", icon: <Apple size={20}/> },
        { name: "Staff Operational Stipends", desc: "3 Months", amount: "GHC 600", icon: <User size={20}/> }
      ],
      subtotal: "GHC 4,200"
    },
    {
      title: "THIRD TERM",
      date: "MAY – JULY 2027",
      items: [
        { name: "Food & Nutrition Support", desc: "JHS 8 Students • 3 Months", amount: "GHC 2,400", icon: <Apple size={20}/> },
        { name: "Food & Nutrition Support", desc: "SHS 5 Students • 3 Months", amount: "GHC 600", icon: <Apple size={20}/> },
        { name: "Staff Operational Stipends", desc: "3 Months", amount: "GHC 1,600", icon: <User size={20}/> }
      ],
      subtotal: "GHC 4,200"
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-bg-darker)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ marginBottom: '5rem' }}
        >
          <h2 className="heading-md text-accent">2026–2027 Academic Year Funding Request</h2>
          <p className="text-lg text-muted" style={{ maxWidth: '800px', margin: '0 auto' }}>
            "To expand our scale and secure the futures of these learners, we seek sustainable funding and equipment partnerships."
          </p>
        </motion.div>

        <div className="grid gap-8">
          {terms.map((term, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card"
            >
              <div className="flex justify-between items-center" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 className="heading-md" style={{ fontSize: '1.5rem', margin: 0, color: 'var(--color-accent)' }}>{term.title}</h3>
                  <p className="text-muted text-sm">{term.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted text-sm" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Subtotal</p>
                  <p className="text-xl font-bold">{term.subtotal}</p>
                </div>
              </div>

              <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                {term.items.map((item, iIndex) => (
                  <motion.div 
                    key={iIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (iIndex * 0.1) }}
                    className="flex gap-4 p-4"
                    style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0))', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}
                  >
                    <div className="text-accent mt-1 p-2" style={{ background: 'rgba(212, 175, 55, 0.1)', borderRadius: '10px', height: 'fit-content' }}>{item.icon}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: '500', color: '#fff', marginBottom: '0.25rem', fontSize: '1.05rem' }}>{item.name}</p>
                      <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>{item.desc}</p>
                      <p className="text-accent" style={{ fontWeight: '600', fontSize: '1.1rem', letterSpacing: '0.5px' }}>{item.amount}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Funding;
