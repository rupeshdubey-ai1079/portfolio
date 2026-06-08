/* =============================================
   RUPESH DUBEY — PORTFOLIO v3.0
   Improved JavaScript
   ============================================= */

   'use strict';

   /* ========== DATA ========== */
   const DATA = {
     skills: [
       { name: 'Python',           pct: 80 },
       { name: 'Data Science',     pct: 80 },
       { name: 'Machine Learning', pct: 65 },
       { name: 'C++',              pct: 75 },
       { name: 'Java',             pct: 70 },
       { name: 'Deep Learning',    pct: 60 },
       { name: 'R Language',       pct: 65 },
       { name: 'Generative AI',    pct: 72 },
     ],
   
     techStack: [
       { name: 'Python',     icon: '🐍', color: '#3572A5' },
       { name: 'TensorFlow', icon: '🔶', color: '#FF6F00' },
       { name: 'PyTorch',    icon: '🔥', color: '#EE4C2C' },
       { name: 'Scikit',     icon: '📊', color: '#F7931E' },
       { name: 'Pandas',     icon: '🐼', color: '#150458' },
       { name: 'NumPy',      icon: '🔢', color: '#013243' },
       { name: 'Flask',      icon: '⚗️', color: '#000000' },
       { name: 'OpenCV',     icon: '👁️', color: '#5C3EE8' },
       { name: 'SQL',        icon: '🗄️', color: '#336791' },
       { name: 'Git',        icon: '📌', color: '#F05032' },
       { name: 'Power BI',   icon: '📈', color: '#F2C811' },
       { name: 'Excel',      icon: '📋', color: '#217346' },
       { name: 'Java',       icon: '☕', color: '#b07219' },
       { name: 'C++',        icon: '⚡', color: '#f34b7d' },
       { name: 'R',          icon: '📉', color: '#198CE7' },
       { name: 'Tableau',    icon: '📊', color: '#E97627' },
     ],
   
     proSkills: [
       { name: 'Team Work',          pct: 90 },
       { name: 'Project Management', pct: 70 },
       { name: 'Model Training',     pct: 80 },
       { name: 'Communication',      pct: 75 },
     ],
   
     services: [
       { icon: 'bx bx-data',    title: 'Data Analytics',                 desc: 'Unlock hidden patterns, trends, and insights using powerful data analytics to drive smarter decisions and transform business performance.', link: 'image/Data_Analytics.pdf' },
       { icon: 'bx bx-code-alt',title: 'Programming & Development',      desc: 'Building software, solving problems, automating tasks, and creating innovative digital solutions through code and logic.',                link: 'image/Programming_Development.pdf' },
       { icon: 'bx bx-brain',   title: 'Generative AI',                  desc: 'Generative AI creates new content—text, images, and more—by learning patterns from data and generating human-like, original outputs.',     link: 'image/Generative AI.pdf' },
       { icon: 'bx bx-chip',    title: 'Machine Learning & Deep Learning',desc: 'Systems that learn, predict, and automate tasks, powering AI innovations like computer vision and speech recognition.',                    link: 'image/Machine_Learning_Deep_Learning.pdf' },
       { icon: 'bx bx-cloud',   title: 'Cloud Computing',                 desc: 'Delivery of computing services—storage, servers, databases, and software—over the internet for flexible, scalable resources.',              link: 'image/Cloud_Computing.pdf' },
       { icon: 'bx bx-terminal',title: 'Prompt Engineering',              desc: 'Crafting effective input queries to guide AI models for accurate, relevant, and desired outputs with precision and clarity.',                link: 'image/Prompt_Engineering.pdf' },
     ],
   
     projects: [
       { cat:'ml',     title:'House Price Prediction',          desc:'Linear & Ridge Regression to predict housing prices using Kaggle dataset with full EDA.',                               year:2022, tech:['Scikit-learn','Pandas','Matplotlib'], link:null },
       { cat:'ml',     title:'Spam Email Classifier',           desc:'Naive Bayes & SVM spam detection using NLP preprocessing and TF-IDF features.',                                         year:2023, tech:['NLTK','Scikit-learn','Flask'],        link:null },
       { cat:'ml',     title:'Customer Churn Prediction',       desc:'XGBoost model for telecom churn prediction with SMOTE for class imbalance handling.',                                    year:2023, tech:['XGBoost','Seaborn','SMOTE'],          link:'https://github.com/rupeshdubey-ai1079/Customer-Churn-Prediction' },
       { cat:'ml',     title:'Movie Recommendation System',     desc:'Collaborative & content-based filtering hybrid recommendation engine for movies.',                                        year:2024, tech:['Scikit-learn','Surprise','Pandas'],   link:null },
       { cat:'ml',     title:'Credit Risk Scoring',             desc:'Random Forest ensemble for predicting loan default risk with SHAP explainability.',                                       year:2025, tech:['RandomForest','SHAP','Streamlit'],    link:null },
       { cat:'dl',     title:'MNIST Digit Recognizer',          desc:'CNN built from scratch achieving 99.2% accuracy on handwritten digit classification.',                                   year:2022, tech:['TensorFlow','Keras','NumPy'],          link:null },
       { cat:'dl',     title:'Sentiment Analysis (LSTM)',       desc:'Bidirectional LSTM for Twitter sentiment analysis trained on 1.6M tweets.',                                               year:2023, tech:['PyTorch','LSTM','HuggingFace'],        link:null },
       { cat:'dl',     title:'Face Mask Detection',             desc:'Transfer learning with MobileNetV2 to detect face mask usage in real-time via webcam.',                                  year:2023, tech:['OpenCV','MobileNetV2','Keras'],        link:'https://github.com/rupeshdubey-ai1079/Face-detection' },
       { cat:'dl',     title:'Plant Disease Detection',         desc:'ResNet-50 deep learning model to identify 38 plant disease classes with 96% accuracy.',                                  year:2024, tech:['ResNet50','PyTorch','Grad-CAM'],       link:null },
       { cat:'dl',     title:'Text-to-Image Generator',         desc:'Diffusion model fine-tuned on custom dataset for generating artwork from text prompts.',                                 year:2025, tech:['Diffusers','CLIP','Gradio'],           link:null },
       { cat:'ds',     title:'COVID-19 Data Analysis',          desc:'Exploratory analysis of global COVID-19 spread with interactive maps using Johns Hopkins data.',                         year:2022, tech:['Pandas','Plotly','Folium'],            link:'https://github.com/rupeshdubey-ai1079/-COVID-19-Data-Analysis-Project-' },
       { cat:'ds',     title:'IPL Cricket Analysis',            desc:'Deep-dive statistical analysis of 10 IPL seasons — batting, bowling & team performance.',                               year:2023, tech:['Pandas','Seaborn','Tableau'],          link:null },
       { cat:'ds',     title:'E-Commerce Sales Insights',       desc:'End-to-end pipeline: cohort analysis, RFM segmentation & customer lifetime value prediction.',                           year:2023, tech:['Python','Power BI','SQL'],             link:'https://github.com/rupeshdubey-ai1079/sales-data-analysis' },
       { cat:'ds',     title:'Stock Market EDA',                desc:'Technical & fundamental analysis dashboard for NSE stocks with moving averages & volatility.',                           year:2024, tech:['yFinance','Plotly','Streamlit'],       link:null },
       { cat:'ds',     title:'Social Media Trend Analysis',     desc:'Twitter & Reddit data pipeline for tracking trending topics using NLP and time-series analysis.',                        year:2025, tech:['Tweepy','spaCy','Airflow'],            link:null },
       { cat:'python', title:'CLI Task Manager',                desc:'Feature-rich command-line to-do app with SQLite storage, reminders and priority levels.',                               year:2022, tech:['Python','SQLite','Click'],             link:null },
       { cat:'python', title:'Web Scraper — Job Listings',      desc:'Automated scraper for Naukri & LinkedIn job postings with email alert system.',                                         year:2022, tech:['BeautifulSoup','Selenium','SMTP'],      link:null },
       { cat:'python', title:'PDF Automation Tool',             desc:'Bulk PDF merger, splitter and form-filler using PyPDF2 with a Tkinter UI.',                                             year:2023, tech:['PyPDF2','Tkinter','ReportLab'],         link:null },
       { cat:'python', title:'Telegram News Bot',               desc:'News aggregator Telegram bot delivering daily topic summaries using NewsAPI.',                                           year:2024, tech:['python-telegram-bot','NewsAPI','APScheduler'], link:null },
       { cat:'python', title:'AI Resume Analyzer',              desc:'FastAPI service that parses resumes and scores them against job descriptions using AI.',                                 year:2025, tech:['FastAPI','Claude API','pdfplumber'],    link:'https://github.com/rupeshdubey-ai1079/AI-Resume-Analyzer' },
       { cat:'java',   title:'Library Management System',       desc:'OOP-based desktop library app with CRUD operations, book issue/return and fine calculation.',                           year:2022, tech:['Java','JDBC','MySQL'],                  link:null },
       { cat:'java',   title:'Online Banking System',           desc:'Simulated banking app with account management, fund transfer and transaction history.',                                   year:2022, tech:['Java','Swing','MySQL'],                 link:null },
       { cat:'java',   title:'Hospital Appointment System',     desc:'RESTful Spring Boot API for managing hospital appointments with role-based authentication.',                             year:2023, tech:['Spring Boot','Hibernate','JWT'],        link:null },
       { cat:'java',   title:'E-Commerce Backend API',          desc:'Full-featured backend for an e-commerce platform with cart, orders and payment flow.',                                   year:2024, tech:['Spring Boot','PostgreSQL','Docker'],     link:null },
       { cat:'java',   title:'Real-time Chat Application',      desc:'Scalable WebSocket-based group chat with Spring Boot and React frontend.',                                               year:2025, tech:['Spring Boot','WebSocket','React'],       link:null },
       { cat:'da',     title:'Sales Dashboard — Power BI',      desc:'Interactive sales dashboard with KPIs, regional breakdown and monthly trend analysis.',                                  year:2022, tech:['Power BI','DAX','Excel'],               link:null },
       { cat:'da',     title:'HR Analytics Dashboard',          desc:'Attrition & workforce planning dashboard built in Tableau with predictive overlays.',                                    year:2023, tech:['Tableau','Python','Excel'],             link:null },
       { cat:'da',     title:'Superstore Profit Analysis',      desc:'Looker Studio report for retail chain with drill-down category-level P&L views.',                                       year:2023, tech:['Looker Studio','BigQuery','SQL'],        link:null },
       { cat:'da',     title:'Financial KPI Tracker',           desc:'Excel-based dynamic financial model with automated KPI scorecards and pivot dashboards.',                               year:2024, tech:['Excel','VBA','Power Query'],            link:null },
       { cat:'da',     title:'Marketing Funnel Analytics',      desc:'GA4 & Meta Ads performance dashboard with full attribution and ROI tracking.',                                           year:2025, tech:['GA4','Looker Studio','Python'],          link:null },
       { cat:'c',      title:'Student Record System',           desc:'File I/O based student database in C with add, search, update and delete operations.',                                  year:2022, tech:['C','File I/O','GCC'],                   link:null },
       { cat:'c',      title:'Calculator with Memory',          desc:'Scientific CLI calculator supporting history, memory store/recall and expression parsing.',                             year:2022, tech:['C','stdio','math.h'],                   link:null },
       { cat:'c',      title:'Mini Shell (Command Interpreter)', desc:'Unix-like shell in C supporting piping, I/O redirection and background processes.',                                    year:2023, tech:['C','POSIX','fork/exec'],                link:null },
       { cat:'c',      title:'Matrix Operations Library',       desc:'Optimized C library for matrix multiplication, inversion and decomposition with benchmarks.',                           year:2023, tech:['C','Makefile','Valgrind'],               link:null },
       { cat:'c',      title:'Simple HTTP Server',              desc:'Lightweight multi-threaded HTTP/1.1 server in C supporting static file serving.',                                       year:2024, tech:['C','Sockets','pthreads'],               link:null },
     ],
   
     catConfig: {
       ml:     { label:'ML Project',     color:'#a78bfa', bg:'rgba(167,139,250,0.12)' },
       dl:     { label:'DL Project',     color:'#38bdf8', bg:'rgba(56,189,248,0.12)'  },
       ds:     { label:'DS Project',     color:'#34d399', bg:'rgba(52,211,153,0.12)'  },
       python: { label:'Python Project', color:'#fbbf24', bg:'rgba(251,191,36,0.12)'  },
       java:   { label:'Java Project',   color:'#fb923c', bg:'rgba(251,146,60,0.12)'  },
       da:     { label:'DA Project',     color:'#f472b6', bg:'rgba(244,114,182,0.12)' },
       c:      { label:'C Project',      color:'#60a5fa', bg:'rgba(96,165,250,0.12)'  },
     },
   
     certificates: [
       { org:'Coursera / DeepLearning.AI', title:'Machine Learning Specialization', desc:'Supervised, unsupervised, and reinforcement learning with real-world projects.', date:'Jan 2025', badge:'ML', badgeStyle:'background:rgba(99,102,241,.2);color:#818cf8;border:1px solid #818cf8', icon:'bx bxs-brain', view:'#', download:'#' },
       { org:'iStudio',  title:'Data Science Internship', desc:'Data cleaning, visualization, SQL, Python and hands-on case studies.', date:'Sep 2025', badge:'DS', badgeStyle:'background:rgba(34,197,94,.15);color:#4ade80;border:1px solid #4ade80', icon:'bx bx-data', view:'image/Rupesh Dubey - Data Science Internship - Internship.pdf', download:'image/Rupesh Dubey - Data Science Internship - Internship.pdf' },
       { org:'LinkedIn Learning', title:'Generative AI', desc:'Transformers, large language models and hands-on prompt engineering projects.', date:'Aug 2025', badge:'Gen AI', badgeStyle:'background:rgba(8,189,186,.15);color:#08BDBA;border:1px solid #08BDBA', icon:'bx bx-chip', view:'image/linkdin learning.pdf', download:'image/linkdin learning.pdf' },
       { org:'DigiSaksham', title:'Python Programming — Advanced', desc:'OOP, data structures, algorithms, and automation with Python.', date:'Jul 2025', badge:'Python', badgeStyle:'background:rgba(250,204,21,.15);color:#facc15;border:1px solid #facc15', icon:'bx bxl-python', view:'image/python.pdf', download:'image/python.pdf' },
       { org:'DigiSaksham', title:'Fundamentals of MS Excel', desc:'Microsoft Excel for data analysis, calculations, visualization, and information management.', date:'Apr 2025', badge:'Excel', badgeStyle:'background:rgba(14,165,233,.15);color:#38bdf8;border:1px solid #38bdf8', icon:'bx bx-table', view:'image/excel.pdf', download:'image/excel.pdf' },
       { org:'Skill India', title:'AI Entrepreneurship', desc:'Building innovative AI businesses to solve real-world problems and create impactful digital solutions.', date:'May 2025', badge:'AI', badgeStyle:'background:rgba(167,139,250,.15);color:#a78bfa;border:1px solid #a78bfa', icon:'bx bx-bot', view:'image/ai enterp.pdf', download:'image/ai enterp.pdf' },
     ],
   
     timeline: [
       { date:'2025 – Present', title:'B.Tech Final Year',     org:'Computer Science (AI & ML)',   desc:'Thesis: Heart & Diabetes Disease Prediction using XAI. Achieved 97% accuracy with SHAP and LIME explainability.' },
       { date:'Sep 2025',       title:'Data Science Intern',   org:'iStudio',                      desc:'Worked on data cleaning, visualization, SQL pipelines and machine learning projects in a professional environment.' },
       { date:'2024',           title:'AI Resume Analyzer',    org:'Personal Project',              desc:'Built a FastAPI service that parses resumes and scores them against job descriptions using Claude API.' },
       { date:'2023',           title:'Multiple ML Projects',  org:'Academic & Self-initiated',     desc:'Built Face Mask Detection, Customer Churn Prediction, COVID-19 Analysis, and more across various domains.' },
       { date:'2022',           title:'B.Tech Started',        org:'Computer Science (AI & ML)',    desc:'Began B.Tech journey focusing on AI, Machine Learning, Deep Learning and Data Science fundamentals.' },
     ],
   
     chatResponses: {
       skills:       'Rupesh is skilled in Python (80%), Data Science (80%), C++ (75%), Java (70%), Machine Learning (65%), and more. He also works with TensorFlow, PyTorch, Scikit-learn, Flask, and Power BI!',
       projects:     'Rupesh has built 40+ projects across Machine Learning, Deep Learning, Data Science, Python, Java, and more. His flagship project is a Heart & Diabetes Disease Predictor with 97% accuracy!',
       experience:   'Rupesh completed a Data Science Internship at iStudio and is currently in his final year of B.Tech CS (AI & ML). He has 6 months of professional experience.',
       contact:      "You can reach Rupesh at rupeshdubey1079@gmail.com or connect on LinkedIn. He's open to collaborations, internships, and full-time AI/ML roles!",
       thesis:       'His B.Tech thesis is "Heart and Diabetes Disease Prediction Using Explainable AI (XAI)" — it uses Random Forest, SHAP, and LIME and achieved 97% accuracy for heart disease and 90% for diabetes!',
       certificates: 'Rupesh holds 6+ certificates including ML Specialization (Coursera), Data Science Internship (iStudio), Generative AI (LinkedIn), Python (DigiSaksham), Excel, and AI Entrepreneurship (Skill India).',
       default:      "I'm Rupesh's AI assistant! You can ask me about his skills, projects, experience, thesis, certificates, or how to contact him. 😊",
     },
   };
   
   /* ========== PRELOADER ========== */
   window.addEventListener('load', () => {
     setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 2000);
   });
   
   /* ========== CUSTOM CURSOR ========== */
   const cursorDot  = document.getElementById('cursorDot');
   const cursorRing = document.getElementById('cursorRing');
   
   if (window.innerWidth > 768) {
     let mx = 0, my = 0, rx = 0, ry = 0;
     document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
     (function animCursor() {
       rx += (mx - rx) * 0.12;
       ry += (my - ry) * 0.12;
       if (cursorDot)  { cursorDot.style.left  = mx + 'px'; cursorDot.style.top  = my + 'px'; }
       if (cursorRing) { cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px'; }
       requestAnimationFrame(animCursor);
     })();
     document.querySelectorAll('a, button, .project-card, .gh-repo-card, .service-card, .cert-card').forEach(el => {
       el.addEventListener('mouseenter', () => cursorRing && cursorRing.classList.add('hovering'));
       el.addEventListener('mouseleave', () => cursorRing && cursorRing.classList.remove('hovering'));
     });
   }
   
   /* ========== PARTICLE CANVAS ========== */
   (function initParticles() {
     const canvas = document.getElementById('particleCanvas');
     if (!canvas) return;
     const ctx = canvas.getContext('2d');
     let W, H, particles = [];
   
     function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
     resize();
     window.addEventListener('resize', resize);
   
     function Particle() {
       this.x    = Math.random() * W;
       this.y    = Math.random() * H;
       this.r    = Math.random() * 1.4 + 0.3;
       this.vx   = (Math.random() - 0.5) * 0.28;
       this.vy   = (Math.random() - 0.5) * 0.28;
       this.life = Math.random();
       this.inc  = (Math.random() * 0.003 + 0.001) * (Math.random() < 0.5 ? 1 : -1);
     }
     Particle.prototype.update = function() {
       this.x += this.vx; this.y += this.vy;
       this.life += this.inc;
       if (this.life <= 0 || this.life >= 1) this.inc *= -1;
       if (this.x < 0) this.x = W; if (this.x > W) this.x = 0;
       if (this.y < 0) this.y = H; if (this.y > H) this.y = 0;
     };
     Particle.prototype.draw = function() {
       ctx.beginPath();
       ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
       ctx.fillStyle = `rgba(8,189,186,${this.life * 0.45})`;
       ctx.fill();
     };
   
     for (let i = 0; i < 75; i++) particles.push(new Particle());
   
     function connectParticles() {
       for (let i = 0; i < particles.length; i++) {
         for (let j = i + 1; j < particles.length; j++) {
           const dx = particles[i].x - particles[j].x;
           const dy = particles[i].y - particles[j].y;
           const d  = Math.sqrt(dx * dx + dy * dy);
           if (d < 115) {
             ctx.beginPath();
             ctx.strokeStyle = `rgba(8,189,186,${(1 - d / 115) * 0.07})`;
             ctx.lineWidth = 0.5;
             ctx.moveTo(particles[i].x, particles[i].y);
             ctx.lineTo(particles[j].x, particles[j].y);
             ctx.stroke();
           }
         }
       }
     }
   
     function loop() {
       ctx.clearRect(0, 0, W, H);
       particles.forEach(p => { p.update(); p.draw(); });
       connectParticles();
       requestAnimationFrame(loop);
     }
     loop();
   })();
   
   /* ========== HEADER ========== */
   const header   = document.getElementById('header');
   const menuBtn  = document.getElementById('menuBtn');
   const navLinks = document.getElementById('navLinks');
   
   window.addEventListener('scroll', () => {
     header.classList.toggle('scrolled', window.scrollY > 50);
     updateActiveNav();
   });
   
   menuBtn.addEventListener('click', () => {
     menuBtn.classList.toggle('open');
     navLinks.classList.toggle('open');
   });
   
   document.querySelectorAll('.nav-link').forEach(link => {
     link.addEventListener('click', () => {
       menuBtn.classList.remove('open');
       navLinks.classList.remove('open');
     });
   });
   
   function updateActiveNav() {
     const sections = document.querySelectorAll('section[id]');
     let current = '';
     sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 200) current = sec.id; });
     document.querySelectorAll('.nav-link').forEach(link => {
       link.classList.toggle('active', link.dataset.section === current);
     });
   }
   
   /* ========== THEME TOGGLE ========== */
   const themeToggle = document.getElementById('themeToggle');
   const themeIcon   = document.getElementById('themeIcon');
   let isDark = true;
   themeToggle.addEventListener('click', () => {
     isDark = !isDark;
     document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
     themeIcon.className = isDark ? 'bx bx-sun' : 'bx bx-moon';
   });
   
   /* ========== ROLES TICKER ========== */
   (function initTicker() {
     const spans = document.querySelectorAll('.roles-ticker span');
     if (!spans.length) return;
     let idx = 0;
     spans[0].classList.add('active');
     setInterval(() => {
       spans[idx].classList.remove('active');
       spans[idx].classList.add('exit');
       setTimeout(() => spans[idx].classList.remove('exit'), 500);
       idx = (idx + 1) % spans.length;
       spans[idx].classList.add('active');
     }, 2800);
   })();
   
   /* ========== SCROLL REVEAL ========== */
   const revealObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         entry.target.classList.add('revealed');
         if (entry.target.classList.contains('skill-fill'))      animateSkillBar(entry.target);
         if (entry.target.classList.contains('pro-circle-fill')) animateCircle(entry.target);
       }
     });
   }, { threshold: 0.15 });
   
   document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));
   
   /* ========== SKILLS BARS ========== */
   function buildSkillBars() {
     const container = document.getElementById('skillBars');
     if (!container) return;
     DATA.skills.forEach(s => {
       const el = document.createElement('div');
       el.className = 'skill-item';
       el.innerHTML = `
         <div class="skill-info">
           <span class="skill-name">${s.name}</span>
           <span class="skill-pct">${s.pct}%</span>
         </div>
         <div class="skill-track">
           <div class="skill-fill" data-pct="${s.pct}" style="width:0"></div>
         </div>`;
       container.appendChild(el);
     });
     document.querySelectorAll('.skill-fill').forEach(el => revealObserver.observe(el));
   }
   function animateSkillBar(el) { el.style.width = el.dataset.pct + '%'; }
   
   /* ========== TECH STACK ========== */
   function buildTechStack() {
     const container = document.getElementById('techStackGrid');
     if (!container) return;
     DATA.techStack.forEach(t => {
       const el = document.createElement('div');
       el.className = 'tech-item';
       el.innerHTML = `<span class="ticon">${t.icon}</span><span>${t.name}</span>`;
       el.title = t.name;
       container.appendChild(el);
     });
   }
   
   /* ========== PRO SKILLS CIRCLES ========== */
   function buildProSkills() {
     const container = document.getElementById('proSkillsGrid');
     if (!container) return;
     const C = 2 * Math.PI * 45;
     DATA.proSkills.forEach(s => {
       const offset = C * (1 - s.pct / 100);
       const el = document.createElement('div');
       el.className = 'pro-skill';
       el.innerHTML = `
         <div class="pro-skill-circle">
           <svg viewBox="0 0 100 100">
             <circle class="pro-circle-bg" cx="50" cy="50" r="45"/>
             <circle class="pro-circle-fill" cx="50" cy="50" r="45"
               stroke-dasharray="${C}" stroke-dashoffset="${C}" data-offset="${offset}"/>
           </svg>
           <div class="pro-circle-text">
             <strong>${s.pct}%</strong>
             <small>${s.name.split(' ')[0]}</small>
           </div>
         </div>
         <span class="pro-skill-label">${s.name}</span>`;
       container.appendChild(el);
     });
     document.querySelectorAll('.pro-circle-fill').forEach(el => revealObserver.observe(el));
   }
   function animateCircle(el) { el.style.strokeDashoffset = el.dataset.offset; }
   
   /* ========== SERVICES ========== */
   function buildServices() {
     const container = document.getElementById('servicesGrid');
     if (!container) return;
     DATA.services.forEach((s, i) => {
       const el = document.createElement('div');
       el.className = 'service-card reveal-up';
       el.style.setProperty('--d', (i * 0.08) + 's');
       el.innerHTML = `
         <div class="service-icon-wrap"><i class="${s.icon}"></i></div>
         <h3>${s.title}</h3>
         <p>${s.desc}</p>
         <a href="${s.link}" class="service-link" target="_blank">Read More <i class="bx bx-right-arrow-alt"></i></a>`;
       container.appendChild(el);
       revealObserver.observe(el);
     });
   }
   
   /* ========== PROJECTS ========== */
   function buildProjects() {
     const grid    = document.getElementById('projectsGrid');
     const counter = document.getElementById('projectCount');
     if (!grid) return;
   
     DATA.projects.forEach((p, i) => {
       const cfg = DATA.catConfig[p.cat];
       const el  = document.createElement('div');
       el.className = 'project-card';
       el.dataset.cat = p.cat;
       el.style.setProperty('--card-accent', cfg.color);
       el.style.animationDelay = (i * 0.025) + 's';
   
       const techHTML = p.tech.map(t =>
         `<span class="proj-tech" style="background:${cfg.bg};color:${cfg.color}">${t}</span>`
       ).join('');
   
       const ghLink = p.link
         ? `<a href="${p.link}" target="_blank" class="proj-gh-link" onclick="event.stopPropagation()"><i class="bx bxl-github"></i>GitHub</a>`
         : '';
   
       el.innerHTML = `
         <span class="proj-cat-badge" style="background:${cfg.bg};color:${cfg.color};border:1px solid ${cfg.color}">${cfg.label}</span>
         <div class="proj-title">${p.title}</div>
         <div class="proj-desc">${p.desc}</div>
         <div class="proj-footer">
           <span class="proj-year">${p.year}</span>
           <div class="proj-techs">${techHTML}</div>
           ${ghLink}
         </div>`;
   
       if (p.link) {
         el.style.cursor = 'pointer';
         el.addEventListener('click', () => window.open(p.link, '_blank'));
       }
       grid.appendChild(el);
     });
   
     if (counter) counter.textContent = DATA.projects.length;
   
     document.querySelectorAll('.pf-btn').forEach(btn => {
       btn.addEventListener('click', function() {
         document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
         this.classList.add('active');
         const filter = this.dataset.filter;
         let count = 0;
         document.querySelectorAll('.project-card').forEach(card => {
           const show = filter === 'all' || card.dataset.cat === filter;
           card.classList.toggle('hidden', !show);
           if (show) count++;
         });
         if (counter) counter.textContent = count;
       });
     });
   }
   
   /* ========== CERTIFICATES ========== */
   function buildCertificates() {
     const grid = document.getElementById('certGrid');
     if (!grid) return;
     DATA.certificates.forEach(c => {
       const el = document.createElement('div');
       el.className = 'cert-card';
       el.innerHTML = `
         <div class="cert-ribbon">Verified</div>
         <div class="cert-icon-wrap"><i class="${c.icon}"></i></div>
         <div>
           <div class="cert-org">${c.org}</div>
           <div class="cert-title">${c.title}</div>
         </div>
         <div class="cert-desc">${c.desc}</div>
         <div class="cert-meta">
           <span class="cert-meta-date"><i class="bx bx-calendar"></i>${c.date}</span>
           <span class="cert-badge" style="${c.badgeStyle}">${c.badge}</span>
         </div>
         <div class="cert-actions">
           <a href="${c.view}" class="cert-btn-view" target="_blank"><i class="bx bx-show"></i> View</a>
           <a href="${c.download}" class="cert-btn-dl" download><i class="bx bx-download"></i> PDF</a>
         </div>`;
       grid.appendChild(el);
     });
   }
   
   /* ========== TIMELINE ========== */
   function buildTimeline() {
     const el = document.getElementById('timelineEl');
     if (!el) return;
     DATA.timeline.forEach(item => {
       const div = document.createElement('div');
       div.className = 'timeline-item';
       div.innerHTML = `
         <div class="tl-date">${item.date}</div>
         <div class="tl-title">${item.title}</div>
         <div class="tl-org">${item.org}</div>
         <div class="tl-desc">${item.desc}</div>`;
       el.appendChild(div);
     });
   }
   
   /* ========== ACHIEVEMENTS TABS ========== */
   document.querySelectorAll('.ach-tab').forEach(tab => {
     tab.addEventListener('click', () => {
       document.querySelectorAll('.ach-tab').forEach(t => t.classList.remove('active'));
       document.querySelectorAll('.ach-panel').forEach(p => p.classList.remove('active'));
       tab.classList.add('active');
       const panel = document.getElementById('tab-' + tab.dataset.tab);
       if (panel) panel.classList.add('active');
     });
   });
   
   /* ============================================
      GITHUB LIVE FETCH — Improved
      ============================================ */
   const LANG_COLORS = {
     Python:'#3572A5', JavaScript:'#f1e05a', Java:'#b07219', 'C++':'#f34b7d',
     R:'#198CE7', TypeScript:'#2b7489', HTML:'#e34c26', CSS:'#563d7c',
     'Jupyter Notebook':'#DA5B0B', Shell:'#89e051', C:'#555555', Go:'#00ADD8',
     Rust:'#dea584', Swift:'#FA7343', Kotlin:'#A97BFF',
   };
   const ACCENT_FALLBACKS = ['#a78bfa','#38bdf8','#34d399','#fbbf24','#fb923c','#f472b6','#60a5fa'];
   
   async function fetchGitHub() {
     const username   = 'rupeshdubey-ai1079';
     const grid       = document.getElementById('ghReposGrid');
     const langFilter = document.getElementById('ghLangFilter');
     const countBar   = document.getElementById('ghCountBar');
   
     try {
       // Parallel fetch — user info + repos
       const [userRes, repoRes] = await Promise.all([
         fetch(`https://api.github.com/users/${username}`, { headers: { Accept: 'application/vnd.github.v3+json' } }),
         fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers: { Accept: 'application/vnd.github.v3+json' } }),
       ]);
   
       // User stats
       if (userRes.ok) {
         const user = await userRes.json();
         const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
         setEl('ghRepos',     user.public_repos || 0);
         setEl('ghFollowers', user.followers    || 0);
       }
   
       if (!repoRes.ok) {
         const err = await repoRes.json();
         throw new Error(err.message || `HTTP ${repoRes.status}`);
       }
   
       const repos    = await repoRes.json();
       const filtered = repos.filter(r => !r.fork);   // exclude pure forks
   
       // Aggregate stars / forks / languages
       let totalStars = 0, totalForks = 0;
       const langs = {};
       filtered.forEach(r => {
         totalStars += r.stargazers_count;
         totalForks += r.forks_count;
         if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
       });
   
       const setNum = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
       setNum('ghStars', totalStars);
       setNum('ghForks', totalForks);
   
       // Language buttons
       const sortedLangs = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 8);
       if (langFilter) {
         langFilter.innerHTML = '';
         const makeBtn = (label, filter) => {
           const btn = document.createElement('button');
           btn.className = 'gh-lang-btn' + (filter === null ? ' active' : '');
   
           if (filter !== null && LANG_COLORS[filter]) {
             btn.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:${LANG_COLORS[filter]};display:inline-block"></span>${label}`;
           } else {
             btn.textContent = label;
           }
   
           btn.addEventListener('click', () => {
             document.querySelectorAll('.gh-lang-btn').forEach(b => b.classList.remove('active'));
             btn.classList.add('active');
             renderGhCards(filtered, filter, countBar);
           });
           langFilter.appendChild(btn);
         };
   
         makeBtn('All', null);
         sortedLangs.forEach(([lang]) => makeBtn(lang, lang));
       }
   
       renderGhCards(filtered, null, countBar);
   
     } catch (err) {
       console.warn('GitHub fetch error:', err.message);
       if (grid) {
         grid.innerHTML = `
           <div class="gh-loading" style="grid-column:1/-1; padding:3rem; text-align:center;">
             <i class="bx bxl-github" style="color:var(--accent);font-size:2.5rem;display:block;margin-bottom:1rem;opacity:0.5"></i>
             <p style="color:var(--text-2);margin-bottom:0.8rem">
               ${err.message.includes('rate limit')
                 ? 'GitHub API rate limit reached. Please try again in a few minutes.'
                 : 'Could not fetch GitHub repositories.'}
             </p>
             <a href="https://github.com/${err.username || 'rupeshdubey-ai1079'}" target="_blank"
                style="color:var(--accent);font-weight:600;display:inline-flex;align-items:center;gap:6px">
               <i class="bx bxl-github"></i> View all repositories on GitHub →
             </a>
           </div>`;
       }
       // Still show stat placeholders with links
       ['ghRepos','ghStars','ghForks','ghFollowers'].forEach(id => {
         const el = document.getElementById(id);
         if (el) el.innerHTML = `<a href="https://github.com/rupeshdubey-ai1079" target="_blank" style="color:var(--accent)">—</a>`;
       });
     }
   }
   
   function renderGhCards(repos, langFilterVal, countBar) {
     const grid = document.getElementById('ghReposGrid');
     if (!grid) return;
   
     const filtered = langFilterVal ? repos.filter(r => r.language === langFilterVal) : repos;
     const sorted   = [...filtered].sort((a, b) =>
       b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at)
     );
   
     if (countBar) {
       countBar.innerHTML = `Showing <span>${sorted.length}</span> ${langFilterVal ? `<strong>${langFilterVal}</strong> ` : ''}repositories`;
     }
     grid.innerHTML = '';
   
     if (!sorted.length) {
       grid.innerHTML = `<div class="gh-loading" style="grid-column:1/-1">No repositories found for <strong>${langFilterVal}</strong>.</div>`;
       return;
     }
   
     sorted.slice(0, 24).forEach((repo, i) => {
       const accent  = LANG_COLORS[repo.language] || ACCENT_FALLBACKS[i % ACCENT_FALLBACKS.length];
       const updated = new Date(repo.updated_at).toLocaleDateString('en-IN', { month:'short', year:'numeric' });
       const isActive = (Date.now() - new Date(repo.updated_at)) < 90 * 24 * 60 * 60 * 1000;
   
       const card = document.createElement('div');
       card.className = 'gh-repo-card';
       card.style.setProperty('--repo-accent', accent);
   
       const topics = (repo.topics || []).slice(0, 3)
         .map(t => `<span class="repo-topic">${t}</span>`).join('');
   
       card.innerHTML = `
         <div class="repo-name">
           <i class="bx bxl-github"></i>
           <span>${repo.name.replace(/-/g,' ').replace(/\b\w/g, c => c.toUpperCase())}</span>
           ${isActive ? '<span class="repo-badge">Active</span>' : ''}
         </div>
         <div class="repo-desc">${repo.description
           ? repo.description
           : '<span style="color:var(--text-3);font-style:italic;font-size:0.78rem">No description provided</span>'
         }</div>
         ${topics ? `<div style="display:flex;gap:4px;flex-wrap:wrap">${topics}</div>` : ''}
         <div class="repo-footer">
           ${repo.language ? `<span class="repo-lang"><span class="lang-dot" style="background:${accent}"></span>${repo.language}</span>` : ''}
           ${repo.stargazers_count ? `<span class="repo-meta"><i class="bx bx-star"></i>${repo.stargazers_count}</span>` : ''}
           ${repo.forks_count      ? `<span class="repo-meta"><i class="bx bx-git-repo-forked"></i>${repo.forks_count}</span>` : ''}
           <span class="repo-meta" style="margin-left:auto"><i class="bx bx-time-five"></i>${updated}</span>
         </div>`;
   
       card.addEventListener('click', () => window.open(repo.html_url, '_blank'));
       // staggered fade-in
       card.style.opacity = '0';
       card.style.transform = 'translateY(14px)';
       card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
       card.style.transitionDelay = (i * 0.04) + 's';
       setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 30);
   
       grid.appendChild(card);
     });
   }
   
   /* ============================================
      MINI AI CHATBOT — smarter keyword matching
      ============================================ */
   function initChatBot() {
     const input   = document.getElementById('miniChatInput');
     const sendBtn = document.getElementById('miniChatSend');
     const msgs    = document.getElementById('miniChatMsgs');
     if (!input || !sendBtn || !msgs) return;
   
     function getResponse(q) {
       q = q.toLowerCase();
       if (/skill|know|tech|stack|python|java|ml|language|profici/.test(q)) return DATA.chatResponses.skills;
       if (/project|build|work|github|code|portfolio|make/.test(q))          return DATA.chatResponses.projects;
       if (/experience|intern|job|career|professional/.test(q))               return DATA.chatResponses.experience;
       if (/contact|email|reach|hire|available|dm|message/.test(q))          return DATA.chatResponses.contact;
       if (/thesis|research|paper|heart|diabetes|xai|disease|accuracy/.test(q)) return DATA.chatResponses.thesis;
       if (/certif|course|award|achieve|linkedin|coursera/.test(q))           return DATA.chatResponses.certificates;
       if (/who|about|rupesh|yourself|introduce/.test(q))
         return "Rupesh Dubey is a 20-year-old B.Tech CS (AI & ML) student who loves building intelligent systems. He's passionate about Python, deep learning, and making data do cool things! 🚀";
       if (/hello|hi|hey|sup|namaste/.test(q))
         return "Hey there! 👋 I'm Rupesh's AI assistant. Ask me anything about his skills, projects, certifications, or how to get in touch!";
       return DATA.chatResponses.default;
     }
   
     function addMessage(text, type) {
       const div = document.createElement('div');
       div.className = `chat-msg ${type}`;
       div.textContent = text;
       msgs.appendChild(div);
       msgs.scrollTop = msgs.scrollHeight;
       return div;
     }
   
     function showTyping() {
       const t = document.createElement('div');
       t.className = 'chat-typing';
       t.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
       msgs.appendChild(t);
       msgs.scrollTop = msgs.scrollHeight;
       return t;
     }
   
     function send() {
       const text = input.value.trim();
       if (!text) return;
       input.value = '';
       addMessage(text, 'user');
       const typing = showTyping();
       const delay  = 700 + Math.random() * 700;
       setTimeout(() => { typing.remove(); addMessage(getResponse(text), 'bot'); }, delay);
     }
   
     sendBtn.addEventListener('click', send);
     input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
   }
   
   /* ========== CONTACT FORM (EmailJS) ========== */
   function initContactForm() {
     const form      = document.getElementById('contactForm');
     const submitBtn = document.getElementById('formSubmitBtn');
     const statusEl  = document.getElementById('formStatus');
     if (!form) return;
   
     form.addEventListener('submit', function(e) {
       e.preventDefault();
       submitBtn.disabled = true;
       submitBtn.innerHTML = '<i class="bx bx-loader-circle bx-spin"></i> <span>Sending...</span>';
   
       emailjs.sendForm('service_8112641079', 'Shivam', this)
         .then(() => {
           statusEl.className  = 'form-status success';
           statusEl.textContent = '✓ Message sent! I\'ll reply within 24 hours.';
           form.reset();
           submitBtn.disabled  = false;
           submitBtn.innerHTML = '<i class="bx bx-send"></i> <span>Send Message</span>';
           setTimeout(() => { statusEl.textContent = ''; statusEl.className = 'form-status'; }, 6000);
         })
         .catch(err => {
           statusEl.className  = 'form-status error';
           statusEl.textContent = 'Oops! Something went wrong. Email directly: rupeshdubey1079@gmail.com';
           submitBtn.disabled  = false;
           submitBtn.innerHTML = '<i class="bx bx-send"></i> <span>Send Message</span>';
           console.error(err);
         });
     });
   }
   
   /* ========== INIT ========== */
   document.addEventListener('DOMContentLoaded', () => {
     buildSkillBars();
     buildTechStack();
     buildProSkills();
     buildServices();
     buildProjects();
     buildCertificates();
     buildTimeline();
     initChatBot();
     initContactForm();
     fetchGitHub();
   
     setTimeout(() => {
       document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));
       document.querySelectorAll('.skill-fill').forEach(el => revealObserver.observe(el));
       document.querySelectorAll('.pro-circle-fill').forEach(el => revealObserver.observe(el));
     }, 120);
   });