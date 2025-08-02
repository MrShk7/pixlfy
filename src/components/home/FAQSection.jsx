import React, { useState } from 'react'

const FAQSection = () => {
  const [openAccordion, setOpenAccordion] = useState(0)

  const faqs = [
    {
      id: 0,
      question: "How do I create an account on the Pixlfy?",
      answer: {
        title: "What is the pixlfy?",
        content: "Pixlfy is an all-in-one platform designed for photographers. It lets you create a personalized portfolio website, manage your photography services, handle bookings, track payments, and more — all in one place. Whether you're a freelance photographer or run a full studio, Pixlfy helps you grow your online presence and manage your business with ease."
      }
    },
    {
      id: 1,
      question: "Is there a tutorial or help guide to get started?",
      answer: {
        title: "What is the pixlfy?",
        content: "Pixlfy is an all-in-one platform designed for photographers. It lets you create a personalized portfolio website, manage your photography services, handle bookings, track payments, and more — all in one place. Whether you're a freelance photographer or run a full studio, Pixlfy helps you grow your online presence and manage your business with ease."
      }
    },
    {
      id: 2,
      question: "Are there any service fees or commissions?",
      answer: {
        title: "What is the pixlfy?",
        content: "Pixlfy is an all-in-one platform designed for photographers. It lets you create a personalized portfolio website, manage your photography services, handle bookings, track payments, and more — all in one place. Whether you're a freelance photographer or run a full studio, Pixlfy helps you grow your online presence and manage your business with ease."
      }
    }
  ]

  return (
    <section id="faq" className="faq-wrapper common-gap">
      <div className="container">
        <div className="faq-title-box title-box">
          <h2>
            Frequently Asked Questions
          </h2>
          <p>
            Everything you need to know, all in one place
          </p>
        </div>
        <div className="faq-content">
          <div className="accordion" id="accordionExample">
            {faqs.map((faq, index) => (
              <div className="accordion-item" key={faq.id}>
                <h2 className="accordion-header" id={`heading${faq.id}`}>
                  <button 
                    className={`accordion-button ${openAccordion === index ? '' : 'collapsed'}`}
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === index ? -1 : index)}
                    aria-expanded={openAccordion === index}
                    aria-controls={`collapse${faq.id}`}
                  >
                    {faq.question}
                  </button>
                </h2>
                <div 
                  id={`collapse${faq.id}`}
                  className={`accordion-collapse collapse ${openAccordion === index ? 'show' : ''}`}
                  aria-labelledby={`heading${faq.id}`}
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    <h5>{faq.answer.title}</h5>
                    <p>{faq.answer.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection 