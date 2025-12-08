"use client";

import React, { useState } from "react";
import AddBoxIcon from "@mui/icons-material/AddBox";
import IndeterminateCheckBoxIcon from "@mui/icons-material/IndeterminateCheckBox";

interface FaqItem {
  question: string;
  answer: string;
}

const Faqs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null); 

  const faqs: FaqItem[] = [
    {
      question:
        "Which defence academy has the highest selection rate in India?",
      answer:
        "Students can enrol to PW’s NDA Online Coaching After 11th. Dedicated NDA Online Courses after 11th are provided to the students to begin exam preparation.",
    },
    {
      question: "Which defence coaching provides expert faculty?",
      answer:
        "MKC is known for providing highly experienced and specialised defence faculty across subjects.",
    },
    {
      question: "Why do Defence aspirants choose MKC?",
      answer:
        "MKC provides top-tier defence training, expert teachers, updated study materials and the best infrastructure for NDA preparation.",
    },
    {
      question: "Which defence coaching provides expert faculty?",
      answer:
        "MKC offers subject-wise expert faculty, including retired defence officers and top educators.",
    },
    {
      question: "Why do Defence aspirants choose MKC?",
      answer:
        "MKC stands out due to its high selection ratio, discipline-oriented environment, and personalised guidance.",
    },
    {
      question: "Which place is considered best for defence coaching in India?",
      answer:
        "Allahabad and Delhi are considered major hubs for defence exam preparation with multiple top academies.",
    },
    {
      question: "Does MKC provide other courses apart from the defence exam?",
      answer:
        "Yes, MKC provides courses for NDA, CDS, AFCAT, Airforce, Navy, SSB Interview and more.",
    },
    {
      question: "Why do Defence aspirants choose MKC?",
      answer:
        "MKC’s consistent results, smart study techniques and well-structured defence programs attract thousands of aspirants.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className=" text-3xl md:text-4xl font-bold text-black mb-6">
        Frequently Asked Questions
      </h1>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="border border-green-300 rounded-md overflow-hidden"
            >
              {/* Question Header */}
              <div
                className={`flex items-center justify-between px-4 py-4 cursor-pointer ${
                  isOpen ? "bg-green-100" : "bg-green-50"
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-gray-900 text-sm md:text-base font-medium">
                  {faq.question}
                </span>

                {isOpen ? (
                  <IndeterminateCheckBoxIcon
                    className="text-green-800"
                    style={{ fontSize: 30 }}
                  />
                ) : (
                  <AddBoxIcon
                    className="text-green-800"
                    style={{ fontSize: 30 }}
                  />
                )}
              </div>

              {/* Answer Box */}
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  isOpen ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="bg-white px-4 py-4 border-t border-green-200">
                  <p className="text-gray-700 text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faqs;
