// src/components/pricing/FAQ.tsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
} from "lucide-react";

import { faqData } from "../data/pricingData";


const FAQ = () => {

  const [activeIndex, setActiveIndex] = useState<number | null>(null);


  const toggleFAQ = (index: number) => {
    setActiveIndex(
      activeIndex === index ? null : index
    );
  };


  return (
    <section className="faq-section">


      <motion.div
        className="faq-header"

        initial={{
          opacity:0,
          y:30,
        }}

        whileInView={{
          opacity:1,
          y:0,
        }}

        transition={{
          duration:.6,
        }}

        viewport={{
          once:true,
        }}
      >

        <div className="faq-badge">

          <HelpCircle size={15}/>

          <span>
            Frequently Asked Questions
          </span>

        </div>


        <h2>
          Questions? We Have Answers.
        </h2>


        <p>
          Everything you need to know about
          our pricing, process, and services.
        </p>


      </motion.div>




      <div className="faq-container">


        {faqData.map((item,index)=>(


          <motion.div

            key={item.question}

            className={`faq-item ${
              activeIndex === index
                ? "active"
                : ""
            }`}


            initial={{
              opacity:0,
              y:20,
            }}

            whileInView={{
              opacity:1,
              y:0,
            }}

            transition={{
              duration:.4,
              delay:index*.08,
            }}

            viewport={{
              once:true,
            }}

          >


            <button

              className="faq-question"

              onClick={() =>
                toggleFAQ(index)
              }

            >

              <span>
                {item.question}
              </span>


              <ChevronDown

                size={22}

                className={
                  activeIndex === index
                  ? "rotate"
                  : ""
                }

              />

            </button>



            <AnimatePresence>


              {activeIndex === index && (

                <motion.div

                  className="faq-answer"

                  initial={{
                    height:0,
                    opacity:0,
                  }}

                  animate={{
                    height:"auto",
                    opacity:1,
                  }}

                  exit={{
                    height:0,
                    opacity:0,
                  }}

                  transition={{
                    duration:.35,
                  }}

                >

                  <p>
                    {item.answer}
                  </p>

                </motion.div>

              )}


            </AnimatePresence>


          </motion.div>


        ))}


      </div>


    </section>
  );
};


export default FAQ;