// src/components/pricing/PaymentTerms.tsx

import { motion } from "framer-motion";
import {
  CreditCard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { paymentTerms } from "../data/pricingData";

const PaymentTerms = () => {
  return (
    <section className="payment-section">

      <motion.div
        className="payment-header"

        initial={{
          opacity: 0,
          y: 30,
        }}

        whileInView={{
          opacity: 1,
          y: 0,
        }}

        transition={{
          duration: 0.6,
        }}

        viewport={{
          once: true,
        }}
      >

        <div className="payment-badge">
          <Sparkles size={15} />
          <span>
            Flexible Payment Structure
          </span>
        </div>


        <h2>
          Simple & Transparent Payments
        </h2>


        <p>
          We use a milestone-based payment approach
          that keeps projects organized, predictable,
          and comfortable for our clients.
        </p>

      </motion.div>



      <div className="payment-grid">

        {paymentTerms.map((payment, index) => (

          <motion.div

            key={payment.percentage}

            className="payment-card"

            initial={{
              opacity: 0,
              y: 40,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.5,
              delay: index * 0.12,
            }}

            viewport={{
              once: true,
            }}

            whileHover={{
              y: -10,
            }}

          >

            <div className="payment-circle">

              <span>
                {payment.percentage}
              </span>

            </div>



            <div className="payment-icon">

              {index === 0 && (
                <CreditCard size={22}/>
              )}

              {index === 1 && (
                <ShieldCheck size={22}/>
              )}

              {index === 2 && (
                <Sparkles size={22}/>
              )}

            </div>



            <h3>
              {payment.title}
            </h3>


            <p>
              {payment.description}
            </p>


          </motion.div>

        ))}

      </div>



      <motion.div
        className="payment-note"

        initial={{
          opacity:0,
        }}

        whileInView={{
          opacity:1,
        }}

        transition={{
          duration:0.6,
          delay:.3,
        }}

        viewport={{
          once:true,
        }}
      >

        <p>
          Alternative payment plans can be arranged
          for larger projects depending on scope
          and project requirements.
        </p>

      </motion.div>


    </section>
  );
};


export default PaymentTerms;