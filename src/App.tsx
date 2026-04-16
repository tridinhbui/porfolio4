import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight,
  TrendingUp,
  BarChart3,
  PieChart,
  Globe,
  Phone,
  MessageSquare,
  X
} from 'lucide-react';

import profileImg from './assets/679703b1-d0b7-4553-97be-029978b14e35.jpeg';
import './index.css';

const questions = [
  { 
    q: "What are you studying at Indiana University?", 
    a: "I am pursuing a B.S. in Business at the Kelley School of Business with majors in Information Systems and Business Analytics, plus a minor in Political Science. My current GPA is 3.82/4.00." 
  },
  { 
    q: "What experience do you have in strategy and research?", 
    a: "I have worked across business strategy, fintech market research, and national energy strategy projects. I focus on translating data and market insights into practical strategic recommendations." 
  },
  { 
    q: "What projects are you most proud of?", 
    a: "I have led analysis on Blackstone's real estate portfolio and conducted valuation research on Goldman Sachs. These projects strengthened my skills in benchmarking, valuation logic, and strategic business analysis." 
  },
  { 
    q: "What are your core skills?", 
    a: "My strengths include financial analysis, market research, business strategy, Excel-based modeling, Power BI dashboarding, and customer discovery for product strategy." 
  }
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm Minh Nguyen's virtual assistant. Ask me about his education, strategy experience, projects, or leadership work.", sender: 'bot' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleApplyQuestion = (qObj: any) => {
    setMessages(prev => [...prev, { text: qObj.q, sender: 'user' }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { text: qObj.a, sender: 'bot' }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      <motion.div 
        className="chat-bubble"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chatbot-container"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
          >
            <div className="chat-window">
              <div className="chat-header">
                <h4>Profile Assistant</h4>
                <div style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%' }} />
              </div>
              <div className="chat-body">
                {messages.map((m, i) => (
                  <motion.div 
                    key={i} 
                    className={`msg msg-${m.sender}`}
                    initial={{ opacity: 0, x: m.sender === 'bot' ? -10 : 10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {m.text}
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="msg msg-bot" style={{ opacity: 0.6 }}>typing...</div>
                )}
              </div>
              <div className="chat-footer">
                {questions.map((q, i) => (
                  <button 
                    key={i} 
                    className="suggestion-chip"
                    onClick={() => handleApplyQuestion(q)}
                  >
                    {q.q}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 1 : 100));
    }, 15);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div 
        className="loader-logo"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        M. NGUYEN
      </motion.div>
      <div className="loader-bar-bg">
        <motion.div 
          className="loader-bar-fill" 
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>
      <div className="loader-number">{progress}%</div>
    </motion.div>
  );
};

const ExperienceCard = ({ company, role, location, date, descs }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="exp-card"
  >
    <div className="exp-date">
      {date}
      <br />
      <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{location}</span>
    </div>
    <div className="exp-info">
      <h3>{company}</h3>
      <div className="exp-role">{role}</div>
      <div className="exp-desc">
        <ul>
          {descs.map((desc: string, i: number) => (
            <li key={i}>{desc}</li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const ProjectCard = ({ title, description, badge }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="crystal-panel card-3d"
  >
    <span className="badge">{badge}</span>
    <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)', marginBottom: '30px', flex: 1 }}>{description}</p>
    <motion.a 
      href="#"
      whileHover={{ x: 10 }}
      style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-primary)', textDecoration: 'none', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}
    >
      View Case Study <ArrowRight size={14} />
    </motion.a>
  </motion.div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-main">
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <div className="mesh-gradient" />
      
      <motion.div 
        style={{ 
          scaleX, 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          height: '2px', 
          background: 'var(--accent-primary)', 
          zIndex: 2000,
          transformOrigin: '0%' 
        }} 
      />

      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <nav>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span className="serif" style={{ fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-1px' }}>M. NGUYEN</span>
            </div>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Work</a></li>
              <li><a href="#skills">Capabilities</a></li>
            </ul>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="mailto:nguyemiq@iu.edu" style={{ color: 'var(--text-main)' }}><Globe size={18} /></a>
              <a href="https://linkedin.com/in/minh-nguyen-q" style={{ color: 'var(--text-main)' }}><Globe size={18} /></a>
            </div>
          </nav>

          <main>
            <section className="hero">
              <motion.div 
                className="hero-content"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <span className="hero-subtitle">Indiana University • Kelley School of Business</span>
                <h1 className="hero-title">
                  Minh <br />
                  <span className="gradient-text">Nguyen</span>
                </h1>
                
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '50px', maxWidth: '600px', fontWeight: 300, lineHeight: '2' }}>
                  Business strategy and analytics student focused on <span style={{ color: 'var(--text-main)' }}>information systems</span>, <span style={{ color: 'var(--text-main)' }}>market research</span>, and <span style={{ color: 'var(--text-main)' }}>data-driven decision support</span>.
                </p>

                <div style={{ display: 'flex', gap: '30px' }}>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ background: 'var(--accent-primary)', color: 'black', padding: '18px 40px', border: 'none', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer' }}
                  >
                    View Experience
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02, background: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    style={{ background: 'transparent', padding: '18px 40px', border: '1px solid var(--glass-border)', color: 'var(--text-main)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer' }}
                  >
                    Download Resume
                  </motion.button>
                </div>
              </motion.div>

              <motion.div 
                className="hero-image-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.4 }}
              >
                <div className="main-img-wrapper">
                  <div className="photo-badge">GPA 3.82 / 4.00</div>
                  <img src={profileImg} alt="Minh Nguyen" className="main-img" />
                </div>
              </motion.div>
            </section>

            <section id="about" style={{ borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'center' }}>
                <div>
                  <h2 className="section-title">The Foundation</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '2', marginBottom: '30px' }}>
                    I am an undergraduate at Indiana University, Kelley School of Business, building a foundation across Information Systems, Business Analytics, and Political Science.
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '2' }}>
                    My work spans strategy, market research, and product discovery across fintech, energy policy, and digital growth initiatives. I enjoy turning complex data into practical recommendations for teams and stakeholders.
                  </p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                  {[
                    { icon: TrendingUp, label: 'Education', val: 'Kelley Business' },
                    { icon: BarChart3, label: 'Analytics', val: 'Power BI / Excel' },
                    { icon: PieChart, label: 'Research', val: 'Fintech / Energy' },
                    { icon: Globe, label: 'Focus', val: 'Strategy & Product' }
                  ].map((item, i) => (
                    <div key={i} className="crystal-panel" style={{ padding: '30px', textAlign: 'center' }}>
                      <item.icon size={24} color="var(--accent-primary)" style={{ marginBottom: '15px' }} />
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</div>
                      <div style={{ fontWeight: 600, marginTop: '5px' }}>{item.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="experience">
              <h2 className="section-title">Work Experience</h2>
              <div style={{ marginTop: '40px' }}>
                <ExperienceCard 
                  company="TMT Vietnam Group"
                  role="Business Strategy Associate"
                  location="Remote"
                  date="Sep 2025 — Present"
                  descs={[
                    "Conducted digital growth and performance analysis for the corporate platform, identifying key traffic drivers and implementing strategy adjustments that increased organic traffic 155%.",
                    "Led operational improvements across the company website, resolving 8 platform performance issues and improving user conversion flow and digital engagement."
                  ]}
                />
                <ExperienceCard 
                  company="FinBud AI"
                  role="Market Research Analyst"
                  location="Chicago"
                  date="Jan 2024 — Present"
                  descs={[
                    "Conducted fintech market research across 15+ personal finance and investing apps, analyzing user behavior, feature sets, and pricing models to inform FinBud's product positioning and growth strategy.",
                    "Evaluated 3 core product lines including AI financial assistant, stock analysis tools, and investment education modules by benchmarking 10+ fintech competitors, identifying key opportunities to improve user onboarding and financial decision support."
                  ]}
                />
                <ExperienceCard 
                  company="Institute of Energy"
                  role="Energy Strategy Research Analyst"
                  location="Hanoi, Vietnam"
                  date="Jul 2024 — Sep 2024"
                  descs={[
                    "Analyzed EVN generation data and national energy statistics to identify structural trends in Vietnam's power sector, producing a 32-page strategic report informing long-term thermal and nuclear energy planning.",
                    "Synthesized insights from 20+ government and industry publications into policy briefs supporting strategic discussions on energy transition, investment priorities, and national power development strategy."
                  ]}
                />
              </div>
            </section>

            <section id="projects">
              <h2 className="section-title">Projects</h2>
              <div className="project-grid">
                <ProjectCard 
                  badge="Real Estate Analysis"
                  title="Blackstone Real Estate Portfolio Analysis"
                  description="Analyzed approximately 15 multifamily assets within an approximately $2.3B portfolio, evaluating occupancy trends, rent growth (approximately 6-8% YoY), and NOI drivers across major U.S. housing markets. Benchmarked performance against public REIT peers to identify key valuation and return drivers."
                />
                <ProjectCard 
                  badge="Equity Research"
                  title="Goldman Sachs Valuation Analysis"
                  description="Conducted equity research on Goldman Sachs, analyzing approximately $45B in annual revenue across investment banking, trading, and asset management segments, and developed strategic recommendations through business case and stakeholder-oriented analysis."
                />
              </div>
            </section>

            <section id="skills">
              <h2 className="section-title">Capabilities</h2>
              <div className="skills-container">
                <div className="skill-category">
                  <h4>Business & Financial Analysis</h4>
                  <ul className="skill-list">
                    <li>Financial Analysis</li>
                    <li>Market Research</li>
                    <li>Business Strategy</li>
                    <li>Financial Modeling in Excel</li>
                    <li>Valuation Frameworks</li>
                  </ul>
                </div>
                <div className="skill-category">
                  <h4>Data & Product Strategy</h4>
                  <ul className="skill-list">
                    <li>Data Analytics</li>
                    <li>Power BI Dashboarding</li>
                    <li>Structured Problem Solving</li>
                    <li>Insight Synthesis for Decision Support</li>
                  </ul>
                </div>
                <div className="skill-category">
                  <h4>Leadership & Involvement</h4>
                  <ul className="skill-list">
                    <li>Rem on Campus - Strategist</li>
                    <li>IU Innovates - Incubator</li>
                    <li>Customer Discovery Research</li>
                    <li>Cross-Functional Stakeholder Alignment</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="contact" style={{ paddingBottom: '150px' }}>
              <div className="crystal-panel" style={{ padding: '100px 50px', textAlign: 'center', border: '1px solid var(--accent-primary)' }}>
                <span className="hero-subtitle">Available for Opportunities</span>
                <h2 style={{ fontSize: '4rem', marginBottom: '30px' }}>Let's Connect.</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 50px auto' }}>
                  Current Address: 501 N. Sunrise Drive, Bloomington, IN 47406-7506.
                </p>
                <div className="contact-info" style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                  <a href="mailto:nguyemiq@iu.edu" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', fontWeight: 600 }}>
                    <Globe size={20} color="var(--accent-primary)" /> nguyemiq@iu.edu
                  </a>
                  <span style={{ color: 'var(--glass-border)' }}>|</span>
                  <a href="tel:+18126713624" style={{ color: 'var(--text-main)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem', fontWeight: 600 }}>
                    <Phone size={20} color="var(--accent-primary)" /> (812) 671-3624
                  </a>
                </div>
              </div>
            </section>
            
            <footer style={{ padding: '50px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
              © 2026 MINH NGUYEN • INDIANA UNIVERSITY
            </footer>
          </main>
          
          <ChatBot />
        </motion.div>
      )}
    </div>
  );
}

export default App;
