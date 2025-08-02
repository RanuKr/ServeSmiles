import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { useNavigate } from "react-router-dom";

function ContactFAQ() {
  const form = useRef();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm('service_6oyebi6', 'template_nz820yw', form.current, 'k5t8CvKD-tnTZnjES')
      .then(
        (result) => {
          console.log(result.text);
          setIsSubmitting(false);
          alert('Message sent successfully!');
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          setIsSubmitting(false);
          alert('Failed to send message. Please try again later.');
        }
      );
  };

  const handleNavigation = (path) => {
    navigate(`/${path}`);
  };

  const FAQButton = ({ section, label }) => (
    <button
      onClick={() => handleNavigation(section)}
      className="mb-4 text-lg text-white bg-[#5A6A6B] hover:bg-[#7E8F90] rounded-lg py-3 px-6 transition duration-300 w-full text-left"
    >
      {label}
    </button>
  );

  const FAQItem = ({ question, answer }) => (
    <div className="mb-8 p-4 bg-gray-50 rounded-lg">
      <p className="mb-3 text-lg font-semibold text-[#5A6A6B]">{question}</p>
      <p className="text-gray-600">{answer}</p>
    </div>
  );

  const faqCategories = {
    general: [
      {
        question: "How often are meals distributed?",
        answer: "We distribute meals every Saturday and Sunday from 10 AM to 2 PM. Special holiday distributions are announced in advance on our website and social media."
      },
      {
        question: "Where are your distribution centers located?",
        answer: "We currently operate in three locations across the city: Downtown Community Center, Northside Park, and West End Shelter. Visit our Locations page for addresses."
      }
    ],
    volunteers: [
      {
        question: "How can I volunteer with your organization?",
        answer: "We'd love to have you! Please fill out our volunteer application form on the Join Us page. All volunteers must attend a brief orientation session."
      },
      {
        question: "What volunteer roles are available?",
        answer: "We need help with meal preparation, distribution, transportation, fundraising, and administrative tasks. Let us know your skills and availability!"
      }
    ],
    donations: [
      {
        question: "What items do you accept as donations?",
        answer: "We accept non-perishable food items, fresh produce (with advance notice), kitchen equipment, and monetary donations. See our Donate page for a complete list."
      },
      {
        question: "Is my donation tax-deductible?",
        answer: "Yes, we are a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the extent allowed by law. You'll receive a receipt for your records."
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section with Background Image */}
      <div 
        className="relative py-20 px-4 text-center text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(90, 106, 107, 0.8), rgba(90, 106, 107, 0.8)), url(https://images.unsplash.com/photo-1606787366850-de6330128bfc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">We're Here to Help</h1>
          <p className="text-xl md:text-2xl mb-8">
            Find answers to common questions or reach out to our team directly
          </p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-[#5A6A6B] hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition duration-300"
            >
              Contact Us
            </button>
            <button 
              onClick={() => document.getElementById('faq-section').scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border-2 border-white hover:bg-white hover:text-[#5A6A6B] px-6 py-3 rounded-lg font-bold transition duration-300"
            >
              Browse FAQs
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form Section */}
          <div id="contact-form" className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-[#5A6A6B] p-3 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#5A6A6B]">Contact Us</h2>
            </div>
            
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">Your Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="user_name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A6A6B] focus:border-transparent"
                  placeholder="Your Name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">Your Email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  name="user_email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A6A6B] focus:border-transparent"
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">Subject</label>
                <select
                  name="subject"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5A6A6B] focus:border-transparent"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Volunteer Opportunity">Volunteer Opportunity</option>
                  <option value="Donation Question">Donation Question</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">Your Message <span className="text-red-500">*</span></label>
                <textarea
                  name="message"
                  className="w-full p-3 border border-gray-300 rounded-lg h-40 focus:ring-2 focus:ring-[#5A6A6B] focus:border-transparent"
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-lg font-bold transition duration-300 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-[#5A6A6B] hover:bg-[#7E8F90] text-white'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : 'Send Message'}
              </button>
            </form>
            
            <div className="mt-10 bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-[#5A6A6B] mb-4">Other Ways to Reach Us</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-[#5A6A6B] p-2 rounded-full mr-4 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Phone Support</p>
                    <p className="text-gray-600">+91 7055727303 / +91 7091725456</p>
                    <p className="text-sm text-gray-500">Monday to Friday, 9 AM to 5 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#5A6A6B] p-2 rounded-full mr-4 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Email Us</p>
                    <a href="mailto:servesmiles.info.co.in" className="text-[#5A6A6B] hover:underline">servesmiles.info.co.in</a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-[#5A6A6B] p-2 rounded-full mr-4 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Visit Us</p>
                    <p className="text-gray-600">123 Service Lane, Compassion City, IN 560001</p>
                    <p className="text-sm text-gray-500">By appointment only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div id="faq-section" className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-[#5A6A6B] p-3 rounded-full mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#5A6A6B]">Frequently Asked Questions</h2>
            </div>

            {/* FAQ Navigation Tabs */}
            <div className="flex overflow-x-auto mb-8 pb-2 scrollbar-hide">
              <button
                onClick={() => setActiveTab('general')}
                className={`px-6 py-3 rounded-lg font-medium mr-2 whitespace-nowrap ${
                  activeTab === 'general' 
                    ? 'bg-[#5A6A6B] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                General
              </button>
              <button
                onClick={() => setActiveTab('volunteers')}
                className={`px-6 py-3 rounded-lg font-medium mr-2 whitespace-nowrap ${
                  activeTab === 'volunteers' 
                    ? 'bg-[#5A6A6B] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Volunteers
              </button>
              <button
                onClick={() => setActiveTab('donations')}
                className={`px-6 py-3 rounded-lg font-medium mr-2 whitespace-nowrap ${
                  activeTab === 'donations' 
                    ? 'bg-[#5A6A6B] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Donations
              </button>
              <button
                onClick={() => setActiveTab('programs')}
                className={`px-6 py-3 rounded-lg font-medium mr-2 whitespace-nowrap ${
                  activeTab === 'programs' 
                    ? 'bg-[#5A6A6B] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Programs
              </button>
            </div>

            {/* FAQ Content */}
            <div className="space-y-6">
              {faqCategories[activeTab]?.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                  <h3 className="text-xl font-semibold text-[#5A6A6B] mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>

            {/* Quick Links Section */}
            <div className="mt-12 bg-[#F5F7F6] p-6 rounded-lg">
              <h3 className="text-xl font-bold text-[#5A6A6B] mb-4">Quick Links</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FAQButton section="about" label="About Our Mission" />
                <FAQButton section="volunteer" label="Volunteer Opportunities" />
                <FAQButton section="donate" label="Donation Information" />
                <FAQButton section="events" label="Upcoming Events" />
              </div>
            </div>

            {/* Still Have Questions */}
            <div className="mt-8 p-6 bg-[#5A6A6B] rounded-lg text-white">
              <h3 className="text-xl font-bold mb-3">Still have questions?</h3>
              <p className="mb-4">We're happy to help with any other questions you might have.</p>
              <button 
                onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-[#5A6A6B] hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition duration-300"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactFAQ;