// Central content + image URLs. Edit text/images here once; pages consume it.
const U = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMG = {
  heroBg: U('1451187580459-43490279c0fa', 1600),
  heroDash: U('1551288049-bebda4e38f71'),
  heroTeam: U('1522071820081-009f0129c71c', 600),
  heroTech: U('1518770660439-4636190af475', 600),
  about: U('1600880292203-757bb62b4baf', 1000),
  companyAbout: U('1542744173-8e7e53415bb0', 1000),
  ctaBg: U('1497366811353-6870744d04b2', 1600),
  bannerCompany: U('1497366216548-37526070297c', 1600),
  bannerServices: U('1531973576160-7125cd663d86', 1600),
  bannerProducts: U('1633356122544-f134324a6cee', 1600),
  bannerCareer: U('1522071820081-009f0129c71c', 1600),
  bannerContact: U('1423666639041-f56000c27a9a', 1600),
  careerTeam: U('1521737711867-e3b97375f902', 1000),
  prodPentaho: U('1551288049-bebda4e38f71', 900),
  prodElastic: U('1504384308090-c894fdcc538d', 900),
  prodEdb: U('1544383835-bda2bc66a55d', 900),
  prodMaria: U('1558494949-ef010cbdcc31', 900),
}

const portrait = (g, n) => `https://randomuser.me/api/portraits/${g}/${n}.jpg`

export const STATS = [
  { to: 50, suffix: '+', label: 'Projects Delivered' },
  { to: 20, suffix: '+', label: 'Happy Clients' },
  { to: 15, suffix: '+', label: 'Tech Experts' },
  { to: 99.9, suffix: '%', label: 'Uptime Delivered' },
]

export const FEATURES = [
  { icon: 'fa-chart-line', title: 'Impact-Ready Analytics', text: 'Turn raw data into decisions with integration, governance, dashboards and predictive models.' },
  { icon: 'fa-bolt', title: 'Always ON Architecture', text: 'Resilient, fault-tolerant systems engineered for 24/7 availability and effortless scale.' },
  { icon: 'fa-handshake-angle', title: 'Reliable IT Partner', text: 'Flexible outsourcing models that extend your team — not replace it — with real ownership.' },
]

export const SERVICE_CARDS = [
  { img: U('1517694712202-14dd9538aa97'), icon: 'fa-code', title: 'Custom App Development', text: 'Tailored enterprise applications designed around your processes and built to last.' },
  { img: U('1551288049-bebda4e38f71'), icon: 'fa-database', title: 'Big Data Analytics', text: 'Integration, governance, visualization and predictive & perceptive modeling.' },
  { img: U('1558494949-ef010cbdcc31'), icon: 'fa-diagram-project', title: 'System Integration', text: 'Connect platforms, data and services into one coherent, reliable ecosystem.' },
  { img: U('1518770660439-4636190af475'), icon: 'fa-rotate', title: 'App Modernization', text: 'Migrate legacy systems to modern, scalable, cloud-ready architectures.' },
  { img: U('1512941937669-90a1b58e7e9c'), icon: 'fa-mobile-screen', title: 'Enterprise Mobility', text: 'Secure, always-available mobile experiences for your workforce and customers.' },
  { img: U('1581091226825-a6a2a5aee158'), icon: 'fa-gears', title: 'Application Management', text: 'Proactive support, maintenance and continuous optimization with real SLAs.' },
]

export const ENTERPRISE_SERVICES = [
  { id: 'cad', img: U('1517694712202-14dd9538aa97'), icon: 'fa-code', title: 'Custom App Development', text: 'Bespoke enterprise apps designed around your workflows, built on stable, future-proof architectures.' },
  { id: 'app_management', img: U('1581091226825-a6a2a5aee158'), icon: 'fa-gears', title: 'Application Management', text: 'Proactive monitoring, support, maintenance and continuous improvement of your applications.' },
  { id: 'app_modernization', img: U('1518770660439-4636190af475'), icon: 'fa-rotate', title: 'App Modernization', text: 'Re-platform and refactor legacy systems into scalable, cloud-ready solutions.' },
  { id: 'system_integration', img: U('1558494949-ef010cbdcc31'), icon: 'fa-diagram-project', title: 'System Integration', text: 'Connect disparate systems, APIs and data into one reliable, coherent ecosystem.' },
  { id: 'open_source', img: U('1555066931-4365d14bab8c'), icon: 'fa-osi', brand: true, title: 'Open-Source Platforms', text: 'Architect, deploy and support enterprise-grade open-source platforms with confidence.' },
  { id: 'enterprise_mobility', img: U('1512941937669-90a1b58e7e9c'), icon: 'fa-mobile-screen', title: 'Enterprise Mobility', text: 'Secure, always-available mobile experiences for your workforce and customers.' },
]

export const DATA_SERVICES = [
  { id: 'big_data_analytics', icon: 'fa-database', title: 'Big Data Integration', text: 'Ingest, transform and unify data from every source into a single source of truth.' },
  { id: 'information_strategy', icon: 'fa-sitemap', title: 'Information Strategy', text: 'Define the roadmap that turns your data into a strategic, governed asset.' },
  { id: 'data_governance', icon: 'fa-shield-halved', title: 'Data Governance', text: 'Policies, quality and security controls so your data stays trustworthy and compliant.' },
  { id: 'data_visualization', icon: 'fa-chart-pie', title: 'Data Visualization', text: 'Dashboards and reporting that make complex data instantly understandable.' },
  { id: 'predictive_preceptive', icon: 'fa-brain', title: 'Predictive & Perceptive Modeling', text: 'Machine-learning models that forecast outcomes and surface what matters next.' },
  { id: 'ai', icon: 'fa-robot', title: 'AI Solutions', text: 'Integrate modern AI into your products and operations, responsibly and reliably.' },
]

export const PLANS = [
  { tag: 'Project', title: 'Fixed-Scope Delivery', items: ['Defined scope & timeline', 'Milestone-based delivery', 'Dedicated project manager', 'Fixed budget'], featured: false },
  { tag: 'Most Popular', title: 'Dedicated Team', items: ['Hand-picked engineers', 'Scales up or down', 'You set the priorities', 'Monthly billing'], featured: true },
  { tag: 'Outsourcing', title: 'Managed Services', items: ['24/7 support & SLAs', 'Application management', 'Continuous improvement', 'Predictable retainer'], featured: false },
]

export const TESTIMONIALS = [
  { quote: 'UA-95 rebuilt our legacy platform without a single day of downtime. Their architecture decisions saved us months.', name: 'Daniel Roberts', role: 'CTO, NorthBank', img: portrait('men', 32) },
  { quote: 'The analytics dashboards they delivered changed how our leadership makes decisions. Genuinely impact-ready.', name: 'Sarah Lim', role: 'Head of Data, RetailHub', img: portrait('women', 44) },
  { quote: 'Reliable is in the name and the work. Responsive team, clean code, and they actually own the outcome.', name: 'Marcus Hill', role: 'VP Engineering, LogiX', img: portrait('men', 76) },
]

export const TEAM = [
  { name: 'Dhruv Kataria', role: 'Founder & CEO', img: portrait('men', 45) },
  { name: 'Aarav Mehta', role: 'Head of Engineering', img: portrait('men', 22) },
  { name: 'Priya Sharma', role: 'Head of Analytics', img: portrait('women', 65) },
  { name: 'Rohan Patel', role: 'Head of Delivery', img: portrait('men', 52) },
]

export const VALUES = [
  { q: 'Reliability', a: "We say what we'll deliver, and we deliver it. Stable architectures and dependable delivery are non-negotiable." },
  { q: 'Technical Excellence', a: 'Deep engineering strength is our identity. We invest continuously in our people and our craft.' },
  { q: 'Client Success', a: "Our wins are measured by our clients' outcomes — not lines of code, but business impact." },
  { q: 'Integrity', a: 'Honest advice, transparent communication, and doing the right thing even when no one is watching.' },
]

export const TIMELINE = [
  { yr: 'Founded', title: 'UA-95 begins', text: 'Started as a pure software services company with a small team of engineers.' },
  { yr: 'Growth', title: 'Into analytics', text: 'Expanded into advanced analytics and big-data integration for enterprise clients.' },
  { yr: 'Today', title: 'Domain solutions', text: 'Now delivering domain-specific products alongside integration and outsourcing services.' },
  { yr: 'Next', title: 'Scaling reliably', text: 'Building the team, partnerships and platforms to serve clients worldwide.' },
]

export const JOBS = [
  { title: 'Full-Stack Developer', text: 'Build web applications end-to-end with modern JavaScript frameworks, REST/GraphQL APIs and SQL databases. 2+ years experience preferred.' },
  { title: 'Data / Analytics Engineer', text: 'Design ETL pipelines and analytics on Pentaho, Elastic and SQL platforms. Strong data modeling and problem-solving skills.' },
  { title: 'DevOps Engineer', text: 'Own CI/CD, cloud infrastructure and observability for enterprise systems. Experience with Docker, Linux and cloud platforms.' },
  { title: 'Internship Program', text: 'A hands-on program for students and recent graduates. Work alongside our engineers on real projects, with mentorship and a clear learning path.', id: 'internship' },
]

export const PARTNERS = ['Pentaho', 'Elastic', 'EnterpriseDB', 'MariaDB', 'PostgreSQL', 'Apache Kafka', 'Docker']
