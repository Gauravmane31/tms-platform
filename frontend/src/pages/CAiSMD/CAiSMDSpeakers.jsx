import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/client';

import samuelAEgieyeh from '../../assets/speakers/SamuelAEgieyeh.png';
import vanderlan from '../../assets/speakers/KL02-Vanderlan-da-Silva-Bolzani.jpg';
import danielMadulu from '../../assets/speakers/DanielMaduluShadrack.png';
import padmika from '../../assets/speakers/OP05-Padmika-Wadanambi.jpg';
import hannah from '../../assets/speakers/YI01-Hannah Augustijn-FotoGuy-Ackermans.png';
import joseLMedina from '../../assets/speakers/JoseLMedina-Franco.png';
import fidele from '../../assets/speakers/FideleNtie-Kang.png';
import yannick from '../../assets/speakers/HS01-Yannick-Djoumbou-Feunang-modif-2-600x600.jpg';
import thommas from '../../assets/speakers/ThommasMMusyoka.png';

const staticSpeakers = [
  {
    category: 'Keynote Lectures',
    name: 'Samuel A. Egieyeh',
    role: 'Ph.D - Pharmacist',
    bio: 'Dr. Samuel Ayodele Egieyeh is a seasoned and highly experienced pharmacist (qualified in 1997) with Bachelors and Masters degrees in Pharmacy, and a Ph.D. in Bioinformatics. He also has a post-graduate diploma in clinical research and drug development from the University of Basel, Basel Switzerland. He is currently a senior lecturer at the discipline of Pharmacology and Clinical Pharmacy, School of Pharmacy, University of the Western Cape, Cape Town South Africa. He leads the Computational Pharmacology and Cheminformatics Group (CPCG). His research focuses on computational drug discovery and design; data science (including cheminformatics, bioinformatics, machine learning and biostatistics techniques) for predictive drug development and precision medicine for infectious and non-communicable diseases. His presentation will show the use of data science in drug discovery and development, therapeutics, and precision medicine. The presentation will also introduce the "University of the Western Cape\'s Computational Pharmacology and Chemoinformatic Platform" that is used to analyse hit compounds from high-throughput assays (HTS) available in public bioactivity databases. The platform provides data analytics and data mining tools for researchers in drug discovery and design to analyse and mine useful data from their in vitro experiments in order to make rational and viable drug discovery and design decisions.',
    image: samuelAEgieyeh
  },
  {
    category: 'Keynote Lectures',
    name: 'Vanderlan da Silva Bolzani',
    role: '',
    bio: 'Vanderlan da Silva Bolzani is a Full Professor at São Paulo State University (UNESP). Fellow of the Royal Society of Chemistry (UK), member of the Brazilian Academy of Science (ABC) and São Paulo Academy of Science (ACIESP), is also Science Productivity CNPq Fellow level 1A, and has received several awards; the most recently is Distinguished Woman in Science Chemistry and Chemical Engineering, conceived by ACS & IUPAC and Simão Mathias Medal and Elsevier-Capes in 2013. With Ph.D. in Organic Chemistry, under guidance of Professor Otto Richard Gottlieb, at University of São Paulo, in 1990 she was awarded with a fellowship from DAAD for a short training at University of Hannover. After a post-doctorate at Virginia Polytechnic Institute (VPISU-USA) under guidance of Professor David Kingston, she joined the São Paulo State University (UNESP), and since 2003, is member of the Biota-FAPESP Program Coordination. Currently is Director of the UNESP Technology Transfer Office (UNESP-AUIN). Her field of interest is plant science, and has been involved in the isolation, bioactivity and function of secondary metabolites and peptides from plants. Also she has studied biosynthesis of piperidine alkaloids, and recently has been involved in metabolomics of medicinal plants. She has had strong involvement in human resource training, with Over 50 Master and Ph.D. students and several Post-doctoral supervisions. She has been invited to give lectures and seminars Worldwide. Has published more than 203 articles (Index h=26, 2522 citations) 5 book chapters and 7 patents. Also has strong work collaboration with National Pharmaceutical and Cosmetic Industries looking for new drugs from plant species. Dr. Bolzani was President of the Brazilian Chemical Society from 2008-2010, and is currently Counselor. She serves as member of Editorial Boards of several Scientific Journals as Journal Natural Products, Natural Products Reports, Phytochemistry Letters and Journal of Ethnopharmacology. Since 2011 is a Visiting Professor at the Enzymologie Moléculaire et Fonctionnelle UR4-UPMC, Paris, and in 2012 she became a member of the L\'Oreal Scientific Advisory Board. In October 2013 was elected for the World Academy of Science for the Advancement of Science in Developing Countries (TWAS).',
    image: vanderlan
  },
  {
    category: 'Keynote Lectures',
    name: 'Andres Vasquez',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Keynote Lectures',
    name: 'Daniel Madulu Shadrack',
    role: '',
    bio: 'Daniel Madulu Shadrack is a trained chemist, he holds a PhD in Computational Biophysics. He works with the St John\'s University of Tanzania, Dodoma Tanzania. Daniel\'s research focuses on the use of computational methods such as molecular dynamics, metadynamics, free energy methods and molecular docking to understand biomolecular process towards drug design. Over the past five years, Daniel has acted the role as the Director and co-organizer of the Biophysics schools in Africa, of which the school has trained over 100 young scientists across the continent. Daniel has established several networks and research contacts across the world, the active network and collaborations are from Italy, Canada, South Africa, Kenya, Cameroon, Malawi and Ghana. Daniel is a Co-PI of three research projects, two projects in COVID-19 and one on malaria. Both projects involve the use of different computational and experimental techniques to identify small molecules as potential drugs.',
    image: danielMadulu
  },
  {
    category: 'Oral Presentation',
    name: 'Marko Jukic',
    role: 'Assistant Professor',
    bio: 'Assistant Professor specialising in pharmaceutical chemistry at the Faculty of Chemistry and Chemical Technology, University of Maribor and Faculty of Mathematics, Natural Sciences, and Information Technologies, University of Primorska. Entrepreneur who established the bioinformatics startup IntelliMol. He is engaged in designing novel active compounds, bioinformatics, and creating computer tools for drug design and development.',
    image: null
  },
  {
    category: 'Oral Presentation',
    name: 'Gemma Turon',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Oral Presentation',
    name: 'Joel O. Onoja',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Oral Presentation',
    name: 'Paul Zierep',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Oral Presentation',
    name: 'Padmika Wadanambi',
    role: 'Senior Research Assistant',
    bio: 'Padmika Wadanambi, currently a Senior Research Assistant at the Department of Chemistry, University of Kelaniya, Sri Lanka, is planning to embark on a PhD journey in the USA this year. He completed his bachelor\'s degree in Chemistry from the Institute of Chemistry Ceylon, Sri Lanka, followed by a master\'s degree in Biochemistry from Bangalore University, India. After his master\'s degree, Padmika gained valuable research experience in both experimental and computational domains. He honed his skills as a Research Assistant in multidisciplinary research areas with a focus on diseases, contributing to projects at prestigious institutions like the Indian Institute of Science (IISc), Bangalore, the University of Colombo, and the University of Kelaniya. He has also actively participated in review activities for international journals like Springer. Currently, Padmika is working on computational drug discovery projects specifically targeting anti-infective inhibitors.',
    image: padmika
  },
  {
    category: 'Oral Presentation',
    name: 'Boris D. Bekono',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Hannah Augustijn',
    role: 'Assistant Professor',
    bio: 'Hannah Augustijn is specialising in pharmaceutical chemistry at the Faculty of Chemistry and Chemical Technology, University of Maribor and Faculty of Mathematics, Natural Sciences, and Information Technologies, University of Primorska. Entrepreneur who established the bioinformatics startup IntelliMol. He is engaged in designing novel active compounds, bioinformatics, and creating computer tools for drug design and development.',
    image: hannah
  },
  {
    category: 'Young Investigator',
    name: 'Evgenii Ziaikin',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Kojom Foko',
    role: '',
    bio: 'Loick P. Kojom Foko is a Cameroonian early career researcher holding a Ph.D. in Biotechnology and Parasitology. Now, he is a part-time lecturer at several Cameroonian universities and institutes and a consultant. His research interests span the epidemiology, genetics, evolution, drug resistance, and green biotechnology of infectious diseases, with an emphasis on malaria. He has been serving as a reviewer for prestigious journals, and published over 100 publications in reputed journals. His major contributions are the valorization of natural substances using green nanotechnology for drug discovery, along with analyzing the epidemiology and natural history of malaria drug resistance, biomarkers, and vaccine candidates in Cameroon and India.',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Wilberforce Ndarawit',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Donatus B. Eni',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Bruno D. A. Akamba',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Kamche Aubin Youbi',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Martial Judicael Peyieno',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Jude Y. Betow',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'David Kitheka',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Samphelix O. Obende',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Young Investigator',
    name: 'Daniel Moscoh Ayine-Tora',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Round Table Discussion',
    name: 'José L. Medina-Franco',
    role: 'Professor',
    bio: 'Dr. Medina-Franco holds a B.Sc. in Chemistry (1998, National Autonomous University of Mexico (UNAM), a M.Sc. and Ph.D. degree (2005, both from the UNAM). In 2005, Dr. Medina Franco joined the University of Arizona as a postdoctoral fellow under the supervision of Prof. Gerald Maggiora and he was named Assistant Member at the Torrey Pines Institute for Molecular Studies in Florida in August 2007. In 2013, he conducted research at the Mayo Clinic. In 2014 he joined UNAM and now is Full Time Research Professor. He leads the DIFACQUIM research group at UNAM. The research focus is on chemoinformatics and computer-aided drug design with applications on epigenetic targets and natural products. He is a member of the National Researcher System, National Council of Science and Technology in Mexico with the highest level, III. In 2016, he was appointed as Research Collaborator of the Mayo Clinic and in 2017 he was named Fellow of the Royal Society of Chemistry (UK) and was Visiting Professor of the University of Montreal at Quebec in 2019. José has published 225 peer-reviewed papers, 23 books chapters and issued one international patent. He has edited the books Epi-Informatics and Food Informatics. He serves as guest editor of the Journal of Chemoinformatics, Frontiers in Chemistry and Biomolecules, and is member of the Scientific Advisory Board of the company Epigenavir, LLC (USA). Since 2007 he has been PI in several research grants funded by government institutions and pharmaceutical companies. Dr. Medina Franco has supervised the research of 8 postdoctoral fellows, 5 Ph.D. students, 5 Masters, and 18 Undergraduate students. He teaches the course Chemoinformatics at UNAM.',
    image: joseLMedina
  },
  {
    category: 'Round Table Discussion',
    name: 'Fidele Ntie-Kang',
    role: '',
    bio: 'Fidele Ntie-Kang is an Associate Professor of Pharmaceutical Chemistry at the Department of Chemistry, University of Buea in Cameroon, where he also heads the Center for Drug Discovery. After studying chemistry and physics at the University of Douala in Cameroon, he completed a PhD in computer-aided drug design. He then moved to Germany where he carried out postdoctoral research under Prof. Wolfgang Sippl leading to a habilitation in pharmaceutical chemistry. Since then, his research has been focused on chemoinformatics for natural products (NPs) research, a topic in which he is an editor of a book series. He holds several editorial board appointments and is passionate about drug discovery from NPs identified from African medicinal plants. His major contribution is the development of the African NPs Database.',
    image: fidele
  },
  {
    category: 'Hands-On Presenter',
    name: 'Yannick-Djoumbou-Feunang',
    role: '',
    bio: 'Dr. Yannick Djoumbou Feunang earned his PhD in Microbiology and Biotechnology from the University of Alberta, Canada, where his research focused on developing Cheminformatics capabilities to enhance metabolomics. Examples of notable scientific contributions include, among others, Classyfire (800+ citations), and BioTransformer (400 citations). Dr. Djoumbou Feunang is currently a Senior Data Scientist - Molecular AI/ML and Cheminformatics - at Corteva Agriscience. He leads several projects in the fields of metabolomics, predictive modeling, and generative artificial intelligence, applied towards the discovery and development of sustainable crop protection agents. His most recent publication describes how Cheminformatics and AI enhance crop protection discovery. See Djoumbou-Feunang et al. (2023), Front. Chem., 2023, Sec. Organic Chemistry, Vol 11.',
    image:yannick
  },
  {
    category: 'Hands-On Presenter',
    name: 'Janez Konc',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Hands-On Presenter',
    name: 'Paul Zierep',
    role: '',
    bio: 'Profile will be out soon',
    image: null
  },
  {
    category: 'Hands-On Presenter',
    name: 'Thommas M. Musyoka',
    role: 'Postdoc',
    bio: 'Dr. Thommas Mutemi Musyoka has a Ph.D. in bioinformatics from Rhodes University, South Africa. He is involved in several computational studies for early stage identification of potential hits against infectious agents as well as deciphering their underlying mechanisms of drug resistance. He is also involved in the maintenance and upgrading of the South African Natural Compound Database (SANCDB). Currently, he is working as a postdoctoral research fellow in the Research Unit of Bioinformatics (RUBi), Rhodes University where he also mentors several postgraduate students working on different computational studies.',
    image: thommas
  }
];

export default function CAiSMDSpeakers() {
  const [speakerCategories, setSpeakerCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSpeakers = async () => {
      try {
        let results = [...staticSpeakers];
        try {
            const response = await api.get('/speakers/');
            const apiResults = response.data.results || response.data;
            results = [...staticSpeakers, ...apiResults];
        } catch (apiErr) {
            console.warn('API speakers fetch failed, falling back to static list.', apiErr);
        }
        
        // Group speakers by category
        const grouped = results.reduce((acc, speaker) => {
          let group = acc.find(g => g.category === speaker.category);
          if (!group) {
            group = { category: speaker.category, speakers: [] };
            acc.push(group);
          }
          group.speakers.push(speaker);
          return acc;
        }, []);

        // Define desired display order for categories
        const order = [
          'Keynote Lectures',
          'Oral Presentation',
          'Young Investigator',
          'Round Table Discussion',
          'Hands-On Presenter'
        ];
        grouped.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
        
        setSpeakerCategories(grouped);
      } catch (err) {
        setError('Failed to load speakers. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchSpeakers();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center relative overflow-hidden">
        <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-md mb-4 relative z-10">Meet The Speakers</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto relative z-10 font-medium">
          Visionaries, academics, and industry leaders commanding the podium for CAiSMD 2024.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-5xl mx-auto space-y-20">
           {loading ? (
             <div className="text-center py-20">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
               <p className="mt-4 text-slate-500 font-medium">Loading speakers...</p>
             </div>
           ) : error ? (
             <div className="text-center py-20 text-red-500 font-bold bg-red-50 rounded-2xl">{error}</div>
           ) : speakerCategories.length === 0 ? (
             <div className="text-center py-20 text-slate-500 font-medium bg-white border border-slate-200 rounded-2xl shadow-sm">
               New speakers will be published shortly.
             </div>
           ) : (
             speakerCategories.map((categoryGroup, cIdx) => (
               <section key={cIdx}>
                 <h2 className="text-2xl font-bold bg-blue-100/50 text-blue-900 py-3 px-6 rounded-t-2xl border border-blue-200 border-b-0 uppercase tracking-widest text-sm">
                   — {categoryGroup.category}
                 </h2>
                 <div className="flex flex-col gap-6 bg-white p-6 border border-blue-200 rounded-b-2xl shadow-sm">
                     {categoryGroup.speakers.map((speaker, sIdx) => (
                         <div key={sIdx} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 md:items-start group">
                             <div className="flex-shrink-0 mx-auto md:mx-0">
                               {speaker.image ? (
                                 <div className="w-32 h-32 md:w-48 md:h-48 border-4 border-white shadow-md rounded-2xl md:rounded-3xl overflow-hidden group-hover:scale-105 transition-transform duration-300">
                                   <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" />
                                 </div>
                               ) : (
                                 <div className="w-32 h-32 md:w-48 md:h-48 bg-slate-200 rounded-2xl md:rounded-3xl border-4 border-white shadow-md flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                                     <span className="text-4xl font-black text-slate-400 opacity-40">{speaker.name.charAt(0)}</span>
                                 </div>
                               )}
                             </div>
                             <div className="flex-1 text-center md:text-left pt-2">
                               <h3 className="font-bold text-slate-800 text-xl md:text-3xl leading-tight border-b border-transparent group-hover:text-blue-900 transition-colors inline-block">{speaker.name}</h3>
                               {speaker.role && <p className="text-amber-600 font-bold text-xs md:text-sm mt-2 uppercase tracking-widest">{speaker.role}</p>}
                               <div className="mt-4 border-t border-slate-200/60 pt-4 max-w-4xl">
                                 <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify md:text-left">
                                   {speaker.bio || "Profile will be out soon"}
                                 </p>
                               </div>
                             </div>
                         </div>
                     ))}
                 </div>
               </section>
             ))
           )}
        </div>
      </div>
    </motion.div>
  );
}
