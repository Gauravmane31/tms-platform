import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import api from '../../api/client';
import tmsImage from '../../assets/tms.png';

const staticFaqs = [
  {
    id: 'static-1',
    question: "What is तरुणावदानेनसह मुक्तभारतोन्नयनसंस्था mean?",
    answer: <img src={tmsImage} alt="TMS Logo Meaning" className="max-w-full h-auto rounded-lg shadow-sm" />
  },
  {
    id: 'static-2',
    question: "What is Tarunavadaanenasaha Muktbharatonnayana Samstha (TMS) or IndiaYouth(IY) in simple words?",
    answer: "TMS (Indiayouth info) is a virtual place to contribute our energies in the development of India. It spreads itself into all the areas and fields which are necessary for the development of India. In other words it is a virtual world to all the young minded persons of India to share their knowledge for the competitive developmentof India. Our vision is to form a Virtual Network spreading throughout India with all virtual world equipment to the members."
  },
  {
    id: 'static-3',
    question: "Why TMS (indiayouth.info)?",
    answer: (
      <>
        Let's start a small real time example. You are working for some Y company and it takes some X time to go to the office everyday. If you are given a chance to work at home, you will save that X time everyday. But you/your company is not sure with the results of your work at home as it is so hard to communicate with your teammates. But if you are independent with your tasks, for sure it is the same whether you are at home or you are at the company or you are in some other country. If you are at home, you are benefited with that X time and most importantly there is flexibility and freedom in doing things at home.
        <br /><br />
        Likewise, TMS provides the flexibility and freedom in doing things of your own interest from any part of the world. TMS acts as a platform to excel your skills by interacting in the group to contribute to our Nation.
      </>
    )
  },
  {
    id: 'static-4',
    question: "Why the term Indiayouth.info why not just Indiayouth?",
    answer: "The extension .info stands for information. Indiayouth.info's focus is to reach rural areas with all the useful information and educating the farmers, villagers with the important information and latest updates. The people who are associating Indiayouth should not forget the motto of the formation of Indiayouth and it is just a reminder for everybody to spread all the positive and useful information as much as. Thus Indiayouth is always termed as Indiayouth.info"
  },
  {
    id: 'static-5',
    question: "What Indiayouth.info is expecting from the people?",
    answer: "Most importantly the zeal to do something for others and then comes the gained knowledge, available resources, little bit free time and organizing things in accordance with the personal life as personal life should be the highest priority for everybody."
  },
  {
    id: 'static-6',
    question: "I have heard the word PURA, what is it all about?",
    answer: "One of Indiayouth.info's esteemed projects EViNetCo is inspired from the PURA project. PURA stands for Provision of Urban amenities in Rural Areas and was introduced by famous Indian scientist and former Indian president Dr.A.P.J. Abdul Kalam. In short PURA's mission is Providing connectivities to village complexes in an urgent need to bridge the rural-urban divide, generate employment and enhance rural prosperity. The integrated methods which will bring prosperity to rural India is through PURA."
  },
  {
    id: 'static-7',
    question: "How can we reach rural areas from the rest of the world?",
    answer: "The Internet is the biggest tool or medium to reach anybody anywhere in the world and it is the easiest, most effective way of information sharing medium of all. In addition, the Internet is getting faster and cheaper every day. If there is a node (person with computer and internet) in a village, that person can act as a medium between village and rest of the world through the Internet."
  },
  {
    id: 'static-8',
    question: "What are the benefits/What we can expect from this?",
    answer: "From the statistics, it can be seen that everybody is preferring to live in urban areas by leaving rural places aside. Day-by-day all the villages are getting emptied. All the people are migrating to cities with the hope of getting a job easily, with better facilities and better education for their children. Indiayouth.info is focusing on helping villagers to stop migrating to cities for their survival and helping the villagers with various business chances and work opportunities and educating them with the information what Indiayouth.info has. The members who associate most of the time are students, technocrats with at least little internet knowledge can see the rest of the world with a real view to provide some help to the people who live in rural areas."
  },
  {
    id: 'static-9',
    question: "How can I be benefited?",
    answer: "One can explore opportunities possible with their knowledge in contributing to Bharat. When we work on many new things we gain experience and it gives us the opportunity to work on new challenges. You will also gain information from other fields and one can work as a team with others to get some better works accomplished."
  },
  {
    id: 'static-10',
    question: "Who can assist in these projects?",
    answer: "Although TMS expects to work independently but if there are people who already worked on any subject they can surely avail their experience. And as the time goes on human brain resources in the group keeps increasing and so you can get more assistance. If you are a beginner in your career then it is the best place to get to know about the real working nature."
  },
  {
    id: 'static-11',
    question: "How do we find people in villages?",
    answer: "As of now we are searching people through social networks and mouth to mouth. And if you know anyone who is interested and from a village background please do tell us about them here, please inform us if you find any difficulty in filling the form."
  },
  {
    id: 'static-12',
    question: "Still there is so much unemployment in most cities in India, why do you want to educate villagers and send them to un-employed crowd?",
    answer: "Yes, there is a lot of unemployment in cities which is increasing with one of the reasons due to people coming to cities. By educating villagers it will give opportunity to villagers to develop their place and give scope to other people and themselves to lead a better life in villages instead of migrating to cities. We encourage people to stay back in villages and try to improve their living in villages."
  },
  {
    id: 'static-13',
    question: "Money is the most important thing of all, how do you fund?",
    answer: "Money is the important thing but not the most important thing of all. Most of the people replaced the word contribution with money, but here contribution means not only money but utilising whatever the possible resources you have e.g. your skills, computer knowledge, time and if possible money. But money is not the only resource we meant. This is also a great investment and funding for TMS."
  }
];

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border hover:border-amber-400 border-slate-200 rounded-xl mb-4 bg-white shadow-sm overflow-hidden transition-colors duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className={`text-lg font-bold ${isOpen ? 'text-amber-600' : 'text-slate-800'}`}>
          {question}
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-slate-400 ml-4 flex-shrink-0">
          <ChevronDown size={24} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-slate-50 text-slate-600 text-lg leading-relaxed bg-slate-50/50">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get('/faqs/');
        const data = response.data.results || response.data;
        setFaqs([...staticFaqs, ...data]);
      } catch (err) {
        console.error('API FAQs fetch failed:', err);
        setFaqs(staticFaqs);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-20 px-6 sm:px-12 text-center relative">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 drop-shadow-md relative z-10">Frequently Asked Questions</h1>
        <p className="text-slate-300 mt-6 text-xl max-w-2xl mx-auto relative z-10">
          Find answers to common queries about BharatYuva, our upcoming workshops, and long-term initiatives.
        </p>
      </div>

      {/* Accordion Container */}
      <div className="py-24 px-6 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto">
          {loading ? (
             <div className="text-center py-20 text-slate-500 font-medium">Loading FAQs...</div>
          ) : error ? (
             <div className="text-center py-20 text-red-500 font-bold bg-red-50 rounded-2xl">{error}</div>
          ) : faqs.length === 0 ? (
             <div className="text-center py-20 text-slate-500 font-medium">No FAQs listed at the moment.</div>
          ) : (
            faqs.map((item, idx) => (
              <AccordionItem key={item.id || idx} question={item.question} answer={item.answer} />
            ))
          )}
          <div className="text-center mt-12 text-slate-500">
            <p>Still have questions? Feel free to <Link to="/caismd/contact" className="text-amber-600 font-bold hover:underline">contact us</Link>.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
