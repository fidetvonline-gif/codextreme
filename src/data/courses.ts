import { Course } from '@/types';

export const courses: Course[] = [
  {
    id: 'web-dev-fullstack',
    title: 'Full-Stack Web Development',
    category: 'Software Development',
    description: 'Master the complete web development lifecycle. From crafting pixel-perfect interfaces with HTML5 and CSS3 to building robust backends with Node.js and Express, this course transforms you into a versatile Full-Stack Engineer. You will build high-performance applications like a real-time E-commerce platform and a Social Media Dashboard, gaining the skills to land high-paying roles in top tech firms or launch your own digital products.',
    duration: '6 Months',
    level: 'Beginner',
    fee: '₦150,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Course Syllabus', url: '#', type: 'pdf' },
      { title: 'Introductory Slides', url: '#', type: 'slide' }
    ],
    startDate: 'May 15, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'HTML5 & CSS3 Fundamentals',
      'JavaScript ES6+ and DOM Manipulation',
      'React.js & State Management',
      'Node.js & Express Backend',
      'Database Management (MongoDB/SQL)',
      'Deployment & Version Control (Git)'
    ],
    requirements: [
      'Basic computer literacy',
      'A personal laptop',
      'Dedication to learning'
    ],
    status: 'Published',
    is_popular: true
  },
  {
    id: 'cybersecurity-pro',
    title: 'Cybersecurity & Ethical Hacking',
    category: 'Cybersecurity',
    description: 'Step into the frontlines of digital defense. This comprehensive program equips you with the mindset and tools of both a defender and an ethical hacker. Master network security, penetration testing, and digital forensics using industry-standard tools like Kali Linux and Burp Suite. Prepare for globally recognized certifications and secure high-demand roles as a Security Analyst or Penetration Tester in an era where data protection is paramount.',
    duration: '4 Months',
    level: 'Intermediate',
    fee: '₦200,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Training Manual', url: '#', type: 'pdf' },
      { title: 'Resource Links', url: '#', type: 'link' }
    ],
    startDate: 'June 1, 2026',
    mode: 'Physical',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Introduction to Cybersecurity',
      'Network Security & Protocols',
      'Ethical Hacking Techniques',
      'Penetration Testing',
      'Digital Forensics',
      'Security Operations Center (SOC)'
    ],
    requirements: [
      'Basic networking knowledge',
      'Familiarity with Linux is a plus',
      'Laptop with at least 8GB RAM'
    ],
    status: 'Published',
    is_popular: true
  },
  {
    id: 'data-science-ai',
    title: 'Data Science & Machine Learning',
    category: 'Data & Analytics',
    description: 'Turn raw data into strategic insights. This course takes you on a journey from Python programming and statistical analysis to building sophisticated Machine Learning models. You will work with real-world datasets to solve complex problems, mastering tools like Scikit-Learn and TensorFlow. By the end, you will be prepared for a career as a Data Scientist or AI Engineer, helping organizations make data-driven decisions in the age of artificial intelligence.',
    duration: '5 Months',
    level: 'Intermediate',
    fee: '₦180,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Dataset Pack', url: '#', type: 'link' },
      { title: 'Reference Guide', url: '#', type: 'pdf' }
    ],
    startDate: 'May 20, 2026',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1551288049-bbda4e238c76?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Python for Data Science',
      'Data Analysis with Pandas & NumPy',
      'Data Visualization (Matplotlib/Seaborn)',
      'Statistical Analysis',
      'Machine Learning Algorithms',
      'Introduction to AI & Deep Learning'
    ],
    requirements: [
      'Basic Mathematics knowledge',
      'Python basics (recommended)',
      'Laptop with good processing power'
    ],
    status: 'Published',
    is_popular: true
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Product Design',
    category: 'Design & Creative Tech',
    description: 'Design digital experiences that users love. This course blends creative artistry with psychological principles to teach you how to build intuitive, beautiful, and functional products. Master Figma for high-fidelity prototyping, conduct professional user research, and build a world-class portfolio. Whether you are looking to work at a design agency or lead product design at a startup, this course provides the foundation for a successful career as a UI/UX Designer.',
    duration: '3 Months',
    level: 'Beginner',
    fee: '₦100,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Design Assets', url: '#', type: 'slide' },
      { title: 'Project Brief', url: '#', type: 'pdf' }
    ],
    startDate: 'June 10, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fece?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Design Thinking Process',
      'User Research & Personas',
      'Wireframing & Prototyping',
      'Visual Design Principles',
      'Figma Mastery',
      'Portfolio Building'
    ],
    requirements: [
      'Creative mindset',
      'Laptop capable of running Figma',
      'Interest in user behavior'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'digital-marketing-mastery',
    title: 'Digital Marketing & SEO',
    category: 'Digital Skills',
    description: 'Master the art of online growth. In this results-driven course, you will learn to dominate search engines with SEO, create viral social media campaigns, and optimize paid advertising for maximum ROI. We cover everything from content strategy to advanced data analytics, giving you the tools to grow any business or build your own personal brand. Become a certified Digital Marketing Specialist and lead the marketing efforts of modern digital-first companies.',
    duration: '2 Months',
    level: 'Beginner',
    fee: '₦80,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Marketing Kit', url: '#', type: 'link' },
      { title: 'Social Media Calendar', url: '#', type: 'slide' }
    ],
    startDate: 'May 25, 2026',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Search Engine Optimization (SEO)',
      'Social Media Marketing',
      'Content Marketing Strategy',
      'Email Marketing',
      'Google Ads & PPC',
      'Analytics & Reporting'
    ],
    requirements: [
      'Basic internet knowledge',
      'Active social media presence',
      'Laptop or Tablet'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'mobile-app-dev',
    title: 'Mobile App Development (Flutter)',
    category: 'Software Development',
    description: 'Build high-performance, natively compiled applications for iOS and Android from a single codebase. Using Google\'s Flutter framework and the Dart programming language, you will learn to create stunning user interfaces and integrate complex features like real-time databases and cloud functions. This course is perfect for developers looking to dominate the mobile market with fast development cycles and beautiful, consistent app experiences across all platforms.',
    duration: '4 Months',
    level: 'Intermediate',
    fee: '₦160,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Flutter Starter Kit', url: '#', type: 'link' },
      { title: 'Dart Docs', url: '#', type: 'pdf' }
    ],
    startDate: 'July 1, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Introduction to Dart',
      'Flutter Framework Basics',
      'Widget Lifecycle & State Management',
      'API Integration & Firebase',
      'App Store & Play Store Deployment'
    ],
    requirements: [
      'Basic programming knowledge',
      'Laptop with 8GB+ RAM',
      'Android Studio/VS Code installed'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'cloud-computing-aws',
    title: 'Cloud Computing with AWS',
    category: 'Cloud & DevOps',
    description: 'Architect the future on the world\'s leading cloud platform. This advanced course dives deep into AWS infrastructure, teaching you to design scalable, fault-tolerant, and highly available systems. Master EC2, S3, Lambda, and more while preparing for the AWS Solutions Architect certification. As companies migrate to the cloud, your expertise in cloud architecture and DevOps will make you an invaluable asset to any modern engineering team.',
    duration: '3 Months',
    level: 'Advanced',
    fee: '₦220,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'AWS Cheat Sheet', url: '#', type: 'pdf' },
      { title: 'Architecture Diagram', url: '#', type: 'slide' }
    ],
    startDate: 'August 15, 2026',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Cloud Fundamentals',
      'AWS Core Services (EC2, S3, RDS)',
      'Serverless with Lambda',
      'Cloud Security & IAM',
      'DevOps Practices'
    ],
    requirements: [
      'Basic Linux knowledge',
      'Familiarity with networking',
      'AWS Free Tier account'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'backend-engineering',
    title: 'Backend Engineering (Node.js & Go)',
    category: 'Software Development',
    description: 'Become the architect of the digital world. This course focuses on the "engine room" of software—server-side logic, database optimization, and high-performance system design. You will master Node.js for asynchronous processing and Go for high-concurrency systems, building scalable microservices that can handle millions of users. This is the ultimate path for developers who want to build the backbone of the next generation of web applications.',
    duration: '5 Months',
    level: 'Advanced',
    fee: '₦190,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Node.js Patterns', url: '#', type: 'pdf' },
      { title: 'Backend Roadmap', url: '#', type: 'link' }
    ],
    startDate: 'September 1, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc91?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Advanced Node.js Patterns',
      'Go Programming Language',
      'Microservices Architecture',
      'Redis & Caching Strategies',
      'Docker & Kubernetes'
    ],
    requirements: [
      'Solid JavaScript knowledge',
      'Basic understanding of HTTP',
      'Laptop with 16GB RAM recommended'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'php-mysql-mastery',
    title: 'Advanced PHP & MySQL Mastery',
    category: 'Software Development',
    description: 'Master the classic powerhouse of web development. This course dives deep into PHP 8+, Object-Oriented Programming (OOP), and advanced MySQL database management. You will build robust, secure, and professional web applications using frameworks like Laravel and learn to generate professional reports with TCPDF. Master DataTables for dynamic data grids, Select2 for enhanced interfaces, and Bootstrap for responsive design. Perfect for building corporate-grade enterprise solutions.',
    duration: '4 Months',
    level: 'Intermediate',
    fee: '₦120,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'PHP OOP Guide', url: '#', type: 'pdf' },
      { title: 'MySQL Cheat Sheet', url: '#', type: 'link' }
    ],
    startDate: 'June 1, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'PHP 8+ Fundamentals & OOP',
      'MySQL Database Design & Optimization',
      'PDO & Prepared Statements (Security)',
      'Bootstrap 5 & Interface Design',
      'DataTables & Select2 Integration',
      'PDF Generation with TCPDF',
      'Laravel Framework Introduction'
    ],
    requirements: [
      'Basic HTML/CSS knowledge',
      'Personal laptop',
      'Passion for backend development'
    ],
    status: 'Published',
    is_popular: true
  },
  {
    id: 'blockchain-dev',
    title: 'Blockchain & Smart Contracts',
    category: 'Web3 & Blockchain',
    description: 'Build the decentralized future. This course takes you deep into the world of Web3, mastering Solidity for smart contract development on the Ethereum blockchain. You will learn to architect DeFi protocols, create NFT marketplaces, and ensure the security of your code through rigorous auditing. As blockchain technology disrupts industries from finance to supply chain, your skills as a Blockchain Developer will place you at the forefront of the next internet revolution.',
    duration: '4 Months',
    level: 'Advanced',
    fee: '₦250,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Whitepaper', url: '#', type: 'pdf' },
      { title: 'Web3 Starter Template', url: '#', type: 'link' }
    ],
    startDate: 'October 15, 2026',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1639710193481-27514812c05e?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Blockchain Fundamentals',
      'Solidity Programming',
      'Web3.js & Ethers.js',
      'DeFi Protocol Design',
      'Smart Contract Auditing'
    ],
    requirements: [
      'Strong programming background',
      'Understanding of cryptography',
      'Metamask wallet'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'game-dev-unity',
    title: 'Game Development with Unity & C#',
    category: 'Software Development',
    description: 'Bring your imagination to life in the world of interactive entertainment. This course provides a hands-on journey through the Unity engine, teaching you to script complex game mechanics with C#, design immersive 2D and 3D environments, and optimize performance for various platforms. Whether you dream of working at a AAA studio or launching your own indie hit, you will gain the technical expertise and creative confidence to build games that captivate players worldwide.',
    duration: '4 Months',
    level: 'Beginner',
    fee: '₦140,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Unity Manual', url: '#', type: 'pdf' },
      { title: 'Asset Pack List', url: '#', type: 'link' }
    ],
    startDate: 'November 1, 2026',
    mode: 'Physical',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Unity Interface & Basics',
      'C# Scripting for Games',
      '2D Game Mechanics',
      '3D Modeling & Animation',
      'Game Optimization & Publishing'
    ],
    requirements: [
      'Basic computer literacy',
      'Laptop with dedicated GPU',
      'Passion for gaming'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'ai-data-engineering',
    title: 'AI & Data Engineering',
    category: 'Data & Analytics',
    description: 'Power the AI revolution by mastering the infrastructure that makes it possible. This course bridges the gap between data science and software engineering, teaching you to build robust ETL pipelines, process massive datasets with Spark and Hadoop, and implement MLOps for seamless model deployment. You will learn to architect data systems that are scalable, reliable, and ready for the demands of modern artificial intelligence, preparing you for high-impact roles as a Data or AI Engineer.',
    duration: '6 Months',
    level: 'Advanced',
    fee: '₦230,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Data Pipeline Design', url: '#', type: 'slide' },
      { title: 'Ethics in AI', url: '#', type: 'pdf' }
    ],
    startDate: 'December 1, 2026',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Big Data Fundamentals',
      'Apache Spark & Hadoop',
      'Data Pipeline Orchestration (Airflow)',
      'Cloud Data Warehousing',
      'MLOps & Model Deployment'
    ],
    requirements: [
      'Proficiency in Python',
      'Understanding of SQL',
      'Basic knowledge of Cloud'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'cloud-native-devops',
    title: 'Cloud Native DevOps',
    category: 'Cloud & DevOps',
    description: 'Master the art of high-velocity software delivery. This course dives into the core of the DevOps movement, teaching you to containerize applications with Docker, orchestrate them with Kubernetes, and automate everything with CI/CD pipelines and Infrastructure as Code (Terraform). You will learn to bridge the gap between development and operations, creating resilient, scalable systems that can be deployed with confidence. Become a DevOps leader and drive digital transformation in any organization.',
    duration: '4 Months',
    level: 'Advanced',
    fee: '₦210,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'K8s Handbook', url: '#', type: 'pdf' },
      { title: 'Deployment Scripts', url: '#', type: 'link' }
    ],
    startDate: 'January 15, 2027',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1667372333374-0d445838583e?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Containerization with Docker',
      'Kubernetes Orchestration',
      'CI/CD with GitHub Actions',
      'Infrastructure as Code (Terraform)',
      'Monitoring & Logging'
    ],
    requirements: [
      'Basic Linux administration',
      'Understanding of networking',
      'Experience with at least one cloud provider'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'ui-ux-advanced',
    title: 'Advanced UI/UX: Design Systems',
    category: 'Design & Creative Tech',
    description: 'Elevate your design career by mastering the systems that power modern digital products. This advanced course teaches you to build and maintain scalable design systems, create complex component libraries in Figma, and implement advanced user testing methodologies. You will learn the "Atomic Design" philosophy and how to bridge the gap between design and development. Perfect for designers looking to lead large-scale projects and establish design excellence within their organizations.',
    duration: '3 Months',
    level: 'Advanced',
    fee: '₦130,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Style Guide', url: '#', type: 'slide' },
      { title: 'User Testing Plan', url: '#', type: 'pdf' }
    ],
    startDate: 'February 1, 2027',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Atomic Design Principles',
      'Building Component Libraries',
      'Advanced Figma Prototyping',
      'Accessibility in Design',
      'Design to Code Handoff'
    ],
    requirements: [
      'Completion of UI/UX Basics',
      'Portfolio of at least 2 projects',
      'Proficiency in Figma'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'data-viz-d3',
    title: 'Data Visualization with D3.js',
    category: 'Data & Analytics',
    description: 'Master the art of data storytelling. This course teaches you to transform complex datasets into stunning, interactive, and highly customized web visualizations using D3.js. You will learn to manipulate the DOM with data, create intricate SVG graphics, and build interactive dashboards that reveal hidden insights. As organizations increasingly rely on data-driven decisions, your ability to communicate complex information visually will make you a highly sought-after Data Visualization Specialist.',
    duration: '2 Months',
    level: 'Advanced',
    fee: '₦110,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Visualisation Patterns', url: '#', type: 'pdf' },
      { title: 'D3 Samples', url: '#', type: 'link' }
    ],
    startDate: 'March 10, 2027',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1551288049-bbda4e238c76?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'SVG & Canvas Fundamentals',
      'D3.js Selections & Data Binding',
      'Scales, Axes & Transitions',
      'Mapping & Geospatial Data',
      'Interactive Dashboards'
    ],
    requirements: [
      'Strong JavaScript skills',
      'Basic understanding of SVG',
      'Interest in data storytelling'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'react-native-mobile',
    title: 'Mobile Dev with React Native',
    category: 'Software Development',
    description: 'Leverage your JavaScript and React skills to build truly native mobile applications. This course teaches you to create high-performance apps for both iOS and Android from a single codebase using React Native. You will master native modules, complex navigation, and state management, while learning to deliver a seamless user experience that feels truly native. Perfect for web developers looking to expand their reach into the mobile market without learning separate languages.',
    duration: '4 Months',
    level: 'Intermediate',
    fee: '₦170,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Native Bridge Guide', url: '#', type: 'pdf' },
      { title: 'App Store Guidelines', url: '#', type: 'link' }
    ],
    startDate: 'April 5, 2027',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'React Native Architecture',
      'Navigation & Deep Linking',
      'Native Modules & APIs',
      'State Management (Redux/Zustand)',
      'App Store Optimization'
    ],
    requirements: [
      'Proficiency in React.js',
      'Basic understanding of mobile UI',
      'Mac or Windows with Android Studio'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'python-finance',
    title: 'Python for Algorithmic Trading',
    category: 'Data & Analytics',
    description: 'Apply the power of Python to the fast-paced world of quantitative finance. This course teaches you to build automated trading systems, analyze vast amounts of market data, and implement sophisticated financial models. You will learn to backtest strategies, manage risk, and integrate with exchange APIs. Whether you are looking to work at a hedge fund or build your own trading bots, this course provides the technical foundation for a career at the intersection of finance and technology.',
    duration: '3 Months',
    level: 'Advanced',
    fee: '₦200,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Trading Algorithms', url: '#', type: 'slide' },
      { title: 'Risk Management', url: '#', type: 'pdf' }
    ],
    startDate: 'May 15, 2027',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1611974714024-4607a5a48191?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Financial Data Analysis',
      'Technical Indicators with Pandas',
      'Backtesting Strategies',
      'API Integration with Exchanges',
      'Risk Management Systems'
    ],
    requirements: [
      'Strong Python skills',
      'Basic understanding of markets',
      'Mathematical background'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'web-pentesting',
    title: 'Web Application Pentesting',
    category: 'Cybersecurity',
    description: 'Master the art of identifying and exploiting vulnerabilities in web applications before the bad actors do. This advanced course dives deep into the OWASP Top 10, teaching you to perform sophisticated attacks like SQL injection, XSS, and authentication bypass in controlled environments. You will learn to use professional tools like Burp Suite and develop the reporting skills needed to help organizations secure their digital assets. Prepare for a high-impact career as a Security Researcher or Bug Bounty Hunter.',
    duration: '3 Months',
    level: 'Advanced',
    fee: '₦180,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'OWASP Guide', url: '#', type: 'pdf' },
      { title: 'Pentest Checklist', url: '#', type: 'link' }
    ],
    startDate: 'June 1, 2027',
    mode: 'Physical',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Web Architecture Security',
      'XSS, SQLi & CSRF Attacks',
      'Authentication Bypass',
      'API Security Testing',
      'Reporting & Remediation'
    ],
    requirements: [
      'Basic Web Development knowledge',
      'Familiarity with HTTP/HTTPS',
      'Laptop with Kali Linux'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'cloud-security',
    title: 'Cloud Security Specialist',
    category: 'Cybersecurity',
    description: 'Secure the backbone of the modern enterprise. This course focuses on the unique security challenges of cloud-native environments, teaching you to protect multi-cloud infrastructures across AWS, Azure, and GCP. You will master identity management, network security, and data encryption while learning to implement robust compliance and governance frameworks. As businesses move their most sensitive data to the cloud, your expertise as a Cloud Security Specialist will be in extreme demand.',
    duration: '4 Months',
    level: 'Advanced',
    fee: '₦240,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Security Architectures', url: '#', type: 'slide' },
      { title: 'Compliance Standards', url: '#', type: 'pdf' }
    ],
    startDate: 'July 10, 2027',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc91?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Cloud Identity & Access Management',
      'Network Security in Cloud',
      'Data Encryption at Rest & Transit',
      'Compliance & Governance',
      'Incident Response in Cloud'
    ],
    requirements: [
      'AWS/Azure Fundamentals',
      'Basic Cybersecurity knowledge',
      'Understanding of Virtualization'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'product-management',
    title: 'Tech Product Management',
    category: 'Digital Skills',
    description: 'Bridge the gap between business, design, and technology. This course equips you with the strategic mindset and practical tools to lead successful product teams. You will master product discovery, roadmap planning, and agile methodologies while learning to use data to drive product decisions. Whether you are an aspiring PM or looking to level up your leadership skills, this course provides the foundation to build products that solve real user problems and achieve business goals.',
    duration: '3 Months',
    level: 'Intermediate',
    fee: '₦120,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'PM Toolkit', url: '#', type: 'pdf' },
      { title: 'Roadmap Templates', url: '#', type: 'link' }
    ],
    startDate: 'August 20, 2027',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Product Discovery & Vision',
      'User Story Mapping',
      'Agile & Scrum Frameworks',
      'Product Analytics & KPIs',
      'Stakeholder Management'
    ],
    requirements: [
      'Basic understanding of tech industry',
      'Strong communication skills',
      'Analytical mindset'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'technical-writing',
    title: 'Technical Writing & Docs',
    category: 'Digital Skills',
    description: 'Master the art of communicating complex technical information with clarity and precision. This course teaches you to write world-class documentation that developers actually want to read, from API references and user guides to technical blog posts. You will learn to use modern documentation tools, master information architecture, and develop a professional writing style. As the tech industry grows, the ability to bridge the communication gap between engineers and users is becoming a vital and highly valued skill.',
    duration: '2 Months',
    level: 'Beginner',
    fee: '₦70,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Style Guide for Writers', url: '#', type: 'pdf' },
      { title: 'Doc Tooling', url: '#', type: 'link' }
    ],
    startDate: 'September 15, 2027',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Writing for Developers',
      'API Documentation (Swagger/OpenAPI)',
      'Markdown & Static Site Generators',
      'Information Architecture',
      'Editing & Proofreading'
    ],
    requirements: [
      'Good command of English',
      'Basic tech curiosity',
      'Laptop'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'sql-data-analysis',
    title: 'SQL for Data Analysis',
    category: 'Data & Analytics',
    description: 'Unlock the full potential of your organization\'s data by mastering the universal language of databases. This course takes you from SQL basics to advanced data analysis techniques, teaching you to query, join, and aggregate large datasets to find actionable insights. You will learn to build complex reports, perform window functions, and understand database design. This is a fundamental skill for anyone looking to enter the fields of data analysis, business intelligence, or data engineering.',
    duration: '2 Months',
    level: 'Beginner',
    fee: '₦60,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'SQL Joins Cheat Sheet', url: '#', type: 'pdf' },
      { title: 'Practice Problems', url: '#', type: 'link' }
    ],
    startDate: 'October 1, 2027',
    mode: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'SQL Basics (SELECT, WHERE, JOIN)',
      'Aggregations & Grouping',
      'Subqueries & CTEs',
      'Window Functions',
      'Database Design Basics'
    ],
    requirements: [
      'Basic computer literacy',
      'Logical thinking',
      'Laptop'
    ],
    status: 'Published',
    is_popular: false
  },
  {
    id: 'devops-automation',
    title: 'DevOps & Automation with Python',
    category: 'Cloud & DevOps',
    description: 'Supercharge your engineering efficiency by automating the mundane. This course teaches you to leverage Python to automate infrastructure management, streamline CI/CD pipelines, and build custom DevOps tools. You will master Ansible for configuration management and Terraform for infrastructure as code, all powered by Python scripting. This is the ultimate program for developers and sysadmins who want to scale their impact and lead the automation efforts in modern, high-growth tech companies.',
    duration: '3 Months',
    level: 'Advanced',
    fee: '₦180,000',
    instructor: 'Codextreme',
    author: 'Codextreme',
    materials: [
      { title: 'Ansible Playbooks', url: '#', type: 'link' },
      { title: 'Automation Best Practices', url: '#', type: 'pdf' }
    ],
    startDate: 'November 10, 2027',
    mode: 'Online',
    image: 'https://images.unsplash.com/photo-1518433278981-1127cc340b09?auto=format&fit=crop&q=80&w=800',
    curriculum: [
      'Python Scripting for SysAdmins',
      'Ansible Configuration Management',
      'Terraform with Python',
      'Automated Testing in CI/CD',
      'Monitoring Automation'
    ],
    requirements: [
      'Proficiency in Python',
      'Basic DevOps knowledge',
      'Linux command line'
    ],
    status: 'Published',
    is_popular: false
  }
];
