export interface ProjectEntry {
  id: number;
  key: string;
  company: string;
  title: string;
  title2: string;
  caption: string;
  testimonialAuthorName: string;
  testimonialAuthorTitle: string;
  testimonialQuote: string;
  testimonialQuoteFontSize: number;
  /** PDF download. Omit to hide the "Download Case Study" buttons. */
  downloadUrl?: string;
  /**
   * Phone screenshots cropped to the device edge (828x1746), shown on `bgGradient` in place of
   * the bg-project{key}1-3 cover photos. In the home page banner the first is shown large with
   * the second smaller behind it; on the project page they sit side by side.
   */
  devices?: [string, string];
  logoUrl: string;
  logoWidth: number;
  logoHeight: number;
  body: string;
  executiveSummary: string;
  conclusion: string;
  bgGradient: string;
  hasTestimonial: boolean;
}

const data: ProjectEntry[] = [
  {
    id: 4,
    key: 'Trivent',
    company: 'Trivent Safety Consulting',
    title: 'Putting a Safety Expert in Every Worker’s Pocket',
    title2:
      'How Trivent Safety Consulting leveraged native mobile technology and AI to bring their expertise to the jobsite.',
    caption:
      'The TriventGO mobile app puts AI-powered OSHA answers and certified safety experts in every worker’s pocket.',
    testimonialAuthorName: 'Bryan McClure',
    testimonialAuthorTitle: 'CEO',
    testimonialQuote:
      'Working with Rocket Jones to bring TriventGo to life was an outstanding experience from start to finish. Their pricing was transparent, the entire process was simple and seamless, and they handled the complexities of getting our app approved by both Apple and Google. What impressed me most was their flexibility and willingness to adapt as our vision evolved. They made what could have been a complicated process feel effortless. I highly recommend Rocket Jones!',
    testimonialQuoteFontSize: 15,
    devices: ['/img/client-images/trivent-phone-1.jpg', '/img/client-images/trivent-phone-2.jpg'],
    logoUrl: '/img/client-logos/trivent.svg',
    logoWidth: 220,
    logoHeight: 50,
    bgGradient: 'bg-gradient-to-tr from-[#0b1640] to-[#2847b8]',
    body: ` \
      <h2>About Trivent</h2> \
      <p>Trivent Safety Consulting is a national leader in job site safety training. Led by Bryan McClure from their headquarters in Wheat Ridge, Colorado, their team of dedicated professionals delivers OSHA training and certifications, from rigging and fall protection to confined space and HAZWOPER, along with safety staffing and on-site audits for workers and firms across construction industries.</p> \
      <p>The thoughtful approach that they use with their clients carried over into this project, as made evident by the app’s features outlined below. We truly enjoyed working with Bryan and his team to make their vision a reality, and we are proud to be a small part of the great impact they continue to have on the construction industry nationwide.</p> \
      <h2>Dedicated to Saving Lives</h2> \
      <p>Touring their headquarters made it clear: there’s no messing around when it comes to job site safety. Trivent operates a dedicated training facility capable of staging almost any scenario a worker might encounter. It’s hands-on, realistic, and serious, and it reflects how the team works: with integrity, deep expertise, and genuine care about getting every worker home safe every day.</p> \
      <h2>What Was Needed</h2> \
      <p>The Trivent team saw the opportunity to use a mobile app with modern features to place their expertise closer to their clients when it’s needed the most: on the jobsite, when no instructor is around. Trivent wanted a mobile app that would:</p> \
      <ul> \
      <li>Give users fast, trustworthy answers grounded in OSHA standards</li> \
      <li>Put a certified Trivent expert’s eyes on real hazards without waiting for a site visit</li> \
      <li>Keep certifications up to date</li> \
      <li>Deliver toolbox talks and training content on demand</li> \
      <li>Create recurring revenue and a natural path back to Trivent’s classes, staffing, and audits</li> \
      </ul> \
      <p>It also had to be simple enough to use in the field, and on brand.</p> \
      <h2>The Process</h2> \
      <p>Part of the Rocket Jones process is to begin with Discovery, which involves working alongside our client to map every screen, user flow, and access rule before writing a line of code. The build moved through staged milestones, with Trivent reviewing and signing off at each checkpoint. When their vision grew mid-project to include a content management web portal and wallet QR code capture, we scoped the additions transparently and got sign off through an addendum to the original Statement of Work. TriventGO went live on the Apple App Store and Google Play in September, and Trivent unveiled it at their annual Safety Summit, where Rocket Jones was honored to be in the room.</p> \
      <h2>Designed to Look and Feel Like Trivent</h2> \
      <p>The app opens onto video of Trivent’s training center, so users see the same place they may have received training. Trivent’s black, royal blue, and silver carry the brand, while a safety yellow accent is reserved for key highlights. Frosted glass tiles give the interface a modern, premium feel, and the whole experience lives on a single home screen built around TriventGO’s promise: Three Taps To A Safer Jobsite.</p> \
      <h2>Inside the App</h2> \
      <p>The app includes the following features, thoughtfully specified by Trivent to provide practical support to users:</p> \
      <ul> \
      <li><strong>Ask AI:</strong> A safety assistant that answers OSHA questions on the spot and cites the specific standard behind each answer.</li> \
      <li><strong>Hazard Review:</strong> Users can snap a photo of a jobsite concern and get it reviewed by a certified Trivent consultant within 24 hours, with a one-tap path to book a full on-site audit.</li> \
      <li><strong>My Certifications:</strong> Built in capability to track every cert in one place, with color-coded alerts and a “Book Refresher Now” button before anything expires. Users can also scan their certification wallet card’s QR code for instant access to their records.</li> \
      <li><strong>Toolbox Talks:</strong> Free safety talks plus premium training modules, ready to use in the field.</li> \
      <li><strong>Trivent Pro and For Teams:</strong> A paid monthly Pro tier unlocks unlimited AI questions, hazard reviews, and premium content, while For Teams opens the door for commercial and industrial firms.</li> \
      </ul> \
      <h2>AI Built Responsibly</h2> \
      <p>When it comes to safety, a wrong answer can cost more than time. AI was incorporated with the need for accuracy at the forefront.</p> \
      <ul> \
      <li><strong>Responsible AI integration:</strong> Built on the Anthropic Claude API, scoped to OSHA 1910 and 1926, instructed to cite specific standards, and paired with a clear disclaimer to verify critical information. By design, the chat bot cannot deviate from the specified standards, ensuring the right information is conveyed with each request.</li> \
      <li><strong>Human oversight of the AI:</strong> The admin portal enables Trivent staff to audit each chat session with the AI for quality, so they can see what workers are asking and how the assistant answers.</li> \
      </ul> \
      <h2>What Makes It Different</h2> \
      <p>The TriventGO app is unique in that it offers both instant AI guidance for standard questions and a path for expert consultation when needed. Strategically, each feature leads back to Trivent’s services. An expiring certification leads to a refresher class, a hazard review leads to an on-site audit, and team interest leads to a conversation. The app is a powerful extension of Trivent’s business, connecting with clients and users wherever they may be.</p> \
    `,
    executiveSummary:
      'Trivent Safety Consulting, a national leader in job site safety training based in Wheat Ridge, Colorado, partnered with Rocket Jones to build TriventGO: a native mobile app for iOS and Android, plus an admin web portal. Launched in September 2026, TriventGO puts Trivent’s expertise in workers’ hands on the jobsite, combining AI-powered OSHA answers, expert hazard reviews, certification tracking, and on-demand training, with every feature leading back to Trivent’s services.',
    conclusion:
      '<p>We really enjoyed this project and the relationship that we built with Bryan, Dax, and the Trivent team. It’s incredibly rewarding when we get to craft a tool that will have a clear, positive impact on its users as well as the company that envisioned it. Visiting Trivent’s headquarters and participating in their annual Safety Summit to see TriventGO announced was a highlight and an honor for our team.</p>' +
      '<p>Have expertise you want in your customers’ hands? Rocket Jones has spent more than two decades building custom software for growing businesses like yours. Let’s talk.</p>',
    hasTestimonial: true,
  },
  {
    id: 1,
    key: 'Prosci',
    company: 'Prosci',
    title: 'Empowering Change Management Excellence',
    title2: 'A Decade of Partnership between Prosci and Rocket Jones',
    caption:
      'Prosci needed a way to consolidate vast amounts of data and manage access and membership payments.',
    testimonialAuthorName: 'Tim Creasey',
    testimonialAuthorTitle: 'Chief Development Officer',
    testimonialQuote:
      'Of all their great qualities, collaboration is probably the top one for Rocket Jones. They know how to juggle business needs, user experience, and our vision. Plus, they are incredibly adept at understanding the impact of one on the other.',
    testimonialQuoteFontSize: 21,
    downloadUrl: '/files/rocketjones-case-study-prosci.pdf',
    logoUrl: '/img/client-logos/prosci.svg',
    logoWidth: 197,
    logoHeight: 57,
    bgGradient: 'bg-gradient-to-tr from-blue-700 to-[#312f82]',
    body: ` \
      <h2>Introduction</h2> \
      <p>Prosci stands as a beacon of excellence in the realm of change management. Their impressive client portfolio speaks volumes about their expertise: Edward Jones, Microsoft, Unilever, to name a few. Prosci’s mission is to provide guidance for organizations navigating the turbulent waters of change. They quickly became a recognized expert, but over time their business systems and platforms struggled to keep up with their growth. Needing a major technology solution, they sought a strategic ally and found one in Rocket Jones.</p> \
      <h2>The Original Problem</h2> \
      <p>A decade ago, Prosci faced two major challenges:</p> \
      <ol> \
      <li><strong>Document Disarray:</strong> Prosci primarily relied on traditional tools like Word documents and Excel spreadsheets to convey their insights and procedures to clients. While effective in conveying knowledge, these methods lacked a centralized management system, leading to myriad problems, including inability to track which revision of a document a customer possessed, lack of control over changes to document content, and inconsistent updates. Poised for growth as the leading expert in the field of change management, the Prosci team knew they needed the processes in place commensurate with their expertise to build credibility with clients.</li> \
      <li><strong>Need for a Hub:</strong> Prosci realized the necessity for a professional, centralized platform, a single landing place that would facilitate client access to the tools and documents that they needed.</li> \
      </ol> \
      <h2>The Original Solution</h2> \
      <p>Recognizing the gravity of these challenges, Prosci turned to Rocket Jones for assistance creating a digital portal that addressed these issues head-on. Rocket Jones built an array of tools that streamlined document management, provided real-time updates, and increased the overall level of professionalism in their interaction and management of clients.</p> \
      <h2>RJ and Prosci's Changing Business Needs</h2> \
      <p>Over the past decade, Rocket Jones has been a strategic partner deeply integrated into Prosci's operations. Here are some highlights of this journey:</p> \
      <ol> \
      <li><strong>Internal Development Team:</strong> Rocket Jones became Prosci's contract development team through a software support agreement.</li> \
      <li><strong>Adaptability:</strong> Rocket Jones demonstrated remarkable adaptability as Prosci's methodologies and models evolved. This involved reworking tools and phasing out tools as they reached the end of their lifecycle.</li> \
      <li><strong>Integration:</strong> Prosci's expanding toolkit included third-party support tools, and Rocket Jones worked alongside Prosci’s other vendors to help seamlessly integrate SalesForce and Auth0 in their existing system.</li> \
      <li><strong>Cross-functional Collaboration:</strong> As Prosci expanded its teams and competencies, Rocket Jones evolved in tandem, collaborating across departments and working closely with their internal product teams and other vendors.</li> \
      <li><strong>Real-time Communication:</strong> Collaboration tools like Asana enabled real-time communication between Rocket Jones and Prosci, fostering efficient teamwork.</li> \
      <li><strong>Internal Development Team Launch:</strong> Prosci has since established its own internal development team, a testament to their growth and maturity.</li> \
      <li><strong>Celebrating Success:</strong> Rocket Jones recognizes that there may come a day when clients like Prosci no longer require their services. This would mark the ultimate success of the partnership, indicating that they facilitated their client's growth and self-sufficiency.</li> \
      </ol> \
    `,
    executiveSummary: `In today's dynamic business landscape, the old adage holds true: change is the only constant. Companies must adapt swiftly to thrive, and wise business leaders turn to experts for guidance. Enter Prosci, a vanguard in change management research, training programs, and tools, boasting a client roster that includes 80% of Fortune 100 companies. Prosci was founded in 1994, and they embarked on a transformative journey with Rocket Jones in 2013. This case study unveils the remarkable evolution of this partnership, chronicling how Rocket Jones helped Prosci surmount their original challenges and continue to flourish.`,
    conclusion: `The journey of Prosci and Rocket Jones over the past decade is a testament to the power of strategic partnerships in navigating change. What began as a solution to document management challenges evolved into a deep-rooted collaboration, adapting to changing methodologies, integrating new tools, and fostering sustainable growth. Prosci's successful launch of an internal development team is not a farewell but a celebration of progress—one in which Rocket Jones played a pivotal role in enabling Prosci to mature and scale. This partnership is an example of how organizations can thrive in the ever-evolving landscape of change management. Together, they continue to empower organizations worldwide to lead their employees through increasing market and industry change, making the business world a better-prepared place for the future.`,
    hasTestimonial: true,
  },
  {
    id: 2,
    key: 'Metolius',
    company: 'Metolius Golf',
    title: 'Streamlining Data Access and Onboarding for Metolius',
    title2: 'A Rocket Jones Success Story',
    caption:
      'Learn how our custom web application portal brought business intelligence to the next level.',
    testimonialAuthorName: 'Ross Liggett',
    testimonialAuthorTitle: 'Founder and Managing Partner',
    testimonialQuote:
      'Rocket Jones makes custom web development easy. In Rocket Jones, we have a partner who has invested in understanding our technology and bringing it to life in a web application. As developers ourselves, we can attest to the quality of their work. The team is very responsive and invested in productive outcomes.',
    testimonialQuoteFontSize: 18,
    downloadUrl: '/files/rocketjones-case-study-metolius.pdf',
    logoUrl: '/img/client-logos/metolius.svg',
    logoWidth: 252,
    logoHeight: 23,
    bgGradient: 'bg-gradient-to-tr from-green-500 to-green-700',
    body: ` \
      <h2>Introduction</h2> \
      <p>Metolius Golf is a leader in delivering real-time business intelligence and analytics to its clients in the golf industry. To achieve this, they aggregate data from various sources, including Google Analytics, Lightspeed POS, and Lightspeed Retail. However, they faced significant hurdles in securely collecting this data from clients and simplifying their complex onboarding process.</p> \
      <h2>The Original Problem</h2> \
      <p>Two years ago, Metolius identified two key challenges:</p> \
      <ol> \
      <li><strong>Secure Data Collection:</strong> They needed a secure method to collect sensitive data from clients, including authorization to access various data sources.</li> \
      <li><strong>Complex Onboarding:</strong> Streamlining the onboarding process for clients was essential. Reducing friction while ensuring data security was the top priority.</li> \
      </ol> \
      <h2>The Solution by Rocket Jones</h2> \
      <p>Metolius Golf turned to Rocket Jones for a solution. Rocket Jones recognized the need for a simplified process for both Metolius and its clients. Here's how the partnership evolved:</p> \      
      <ol> \
      <li><strong>Automated Authorization:</strong> Rocket Jones built a simple admin interface for Metolius admins, enabling them to auto-generate OAuth links for clients. This streamlined the authorization process.</li> \
      <li><strong>Data Integration:</strong> Over time, Metolius realized the potential to do more with client and user data. They moved away from using Google Sheets for data collection and integrated additional tools.</li> \
      <li><strong>Enhanced Client Access:</strong> Clients could now access reports, update budgets, and perform tasks more efficiently thanks to automated integrations for authentication and identity verification through Google.</li> \
      <li><strong>User Management:</strong> Rocket Jones expanded into user management, simplifying data access, increasing visibility into reports and tools for users, and enhancing onboarding.</li> \
      <li><strong>Improved Data Accuracy:</strong> The automation reduced reliance on the human factor, resulting in faster data analysis and increased data accuracy.</li> \      
      </ol> \
    `,
    executiveSummary:
      "In the dynamic world of the golf industry, timely access to business intelligence is essential for informed decision-making. Metolius Golf, a pioneering provider of real-time business intelligence, analytics services, and cloud marketing, specializes in serving golf courses and pro shops across the United States as they address increasingly competitive markets. Metolius Golf recognized the need to securely collect data from clients and streamline their onboarding process. Two years ago, they turned to Rocket Jones for a solution, setting in motion a journey that not only solved their immediate challenges but also expanded their capabilities. This case study chronicles the evolution of this partnership, highlighting the impact on Metolius Golf's operations, client satisfaction, and recognition in the industry.",
    conclusion:
      '<p>The partnership between Metolius and Rocket Jones is a testament to how technology can transform businesses. What began as a quest to simplify data collection and onboarding has evolved into a comprehensive solution that empowers Metolius to provide even greater value to its clients.</p>' +
      "<p>Metolius' commitment to innovation and Rocket Jones' expertise in automating complex processes have not only streamlined their operations but have also elevated their standing in the industry. Together, they have paved the way for businesses to access critical business intelligence seamlessly, enabling informed and timely decision-making in an ever-evolving market.</p>" +
      '<p>As Metolius continues to innovate and expand its offerings, they stand as an example of success in the world of real-time business intelligence and analytics, setting a standard for excellence that their competitors aspire to achieve.</p>',
    hasTestimonial: true,
  },
  {
    id: 3,
    key: 'Experience',
    company: 'Experience Plus',
    title: 'Transforming Experience Plus with Ongoing Development and Innovation',
    title2: 'Exploring the partnership between Experience Plus and Rocket Jones.',
    caption:
      'Our automated web application system handles all bookings and provides the backbone for operations.',
    testimonialAuthorName: 'Seth Jansen',
    testimonialAuthorTitle: 'Founder and Managing Partner',
    testimonialQuote:
      'I don’t view Rocket Jones as a vendor; rather, I view them as a partner. During a recent project they proved excellent to work with. Rocket Jones has skilled technical resources, and I will continue to consult them for all my future needs. They offer great value for expert level service',
    testimonialQuoteFontSize: 19,
    downloadUrl: '/files/rocketjones-case-study-experience.pdf',
    logoUrl: '/img/client-logos/experience.svg',
    logoWidth: 229,
    logoHeight: 50,
    bgGradient: 'bg-gradient-to-tr from-[#fecf0a] to-[#d5ac00]',
    body: ` \
      <h2>Introduction</h2> \
      <p>Experience Plus engaged Rocket Jones in early 2019 with a vision to revamp their existing bicycle tour management system. This platform was essential for their operations, which involved organizing and conducting bicycle tours throughout Europe and Latin America. Rocket Jones was sought as a long-term partner capable of maintaining and enhancing the project, aligning with Experience Plus’s growth plans.</p> \
      <h2>Initial Assessment and Code Review</h2> \
      <p>Rocket Jones commenced its partnership by conducting a comprehensive code review of Experience Plus’s existing application infrastructure. The review aimed to identify areas of improvement, including security concerns, minor feature enhancements, and bug fixes stemming from the initial development of the site. This initial step laid the foundation for the transformation that would follow.</p> \
      <h2>Maintaining Atlas: A Comprehensive Trip Logistics Tool</h2> \
      <p>A pivotal milestone in Experience Plus’s growth is the development of the Atlas tool. Atlas was designed by a third party to manage complex trip logistics, ensuring that every aspect of the bicycle tours that Experience Plus hosted would be meticulously planned and executed. It is the heart of their operation, covering a wide array of components, including client interest tracking, booking management, invoicing, hotel accommodations, and bicycle rental logistics. While Atlas was not developed by Rocket Jones, the Rocket team has supported the application by porting it over to the CakePHP 4 framework, and by providing ongoing maintenance and improvement to ensure it will continue as the central hub for managing all trip-related details and providing a seamless experience for both staff and clients.</p> \
      <h2>Challenges Amidst the Pandemic</h2> \
      <p>In 2020, the global COVID-19 pandemic heavily impacted the travel and tourism industry, causing Experience Plus’s business to slow down. However, Experience Plus and Rocket Jones remained committed to their partnership. As the company emerged from the pandemic's challenges, they took the opportunity to revisit their codebase. Rocket Jones successfully managed the migration from CakePHP 2 to CakePHP 4, ensuring that Experience Plus had an up-to-date and robust system for their operations.</p> \
      <h2>Building New Features and Enhancements</h2> \
      <p>Experience Plus didn't stop after launching their Atlas tool and completing code migrations; they also collaborated with Rocket Jones to develop new features and enhancements for the benefit of both their customers and their operations. Previously, the Experience Plus team invested significant effort in manually tracking crucial pre-trip client details, including passport information, travel insurance, waivers, and bike selections. They recognized that a robust client portal could manage those details centrally, and effectively eliminate the hours their team spent tracking this information down. The upside would be additional time proactively focusing on client care and customer service. Working with Rocket Jones, Experience Plus kicked off the creation of My Trip Portal, a tailored solution designed to simplify administrative interactions between Experience Plus and their clients. This digital platform empowers customers to fulfill essential pre-trip tasks, such as signing waivers and receiving information from Experience Plus, all in one user-friendly location.</p> \
      <h2>Integrating Klaviyo for Marketing</h2> \
      <p>Experience Plus identified the importance of direct marketing and reached out to Rocket Jones for assistance in integrating Klaviyo, a third-party email marketing platform, into the Atlas tool. With this integration, Experience Plus can effortlessly sync client contact information, ensuring a more personalized and effective marketing strategy.</p> \
    `,
    executiveSummary:
      'This case study explores the partnership between Experience Plus and Rocket Jones, which began in early 2019. Experience Plus sought a long-term collaboration to enhance their bicycle tour management platform, streamline operations, and prepare for growth. The document outlines the key milestones of this partnership, including comprehensive code reviews, updates to the code base, the creation of new products like the My Trip Portal, and the integration of third-party tools like Klaviyo. Through this collaboration, Experience Plus is set up to achieve a more efficient and robust system, improving both internal and external operations.',
    conclusion:
      "The collaboration between two dynamic companies like Experience Plus and Rocket Jones has proven to be a transformative partnership. Rocket Jones' technical expertise, ongoing maintenance, and development support have allowed Experience Plus to adapt to a rapidly changing environment, emerging from the challenges posed by the pandemic stronger than ever. Through the development of My Trip Portal, the maintenance and improvement of Atlas, and the integration of Klaviyo, Experience Plus will boast a more efficient and comprehensive system for managing their bicycle tours. This partnership underscores the significance of long-term collaboration in achieving lasting success and innovation within the travel and tourism industry.",
    hasTestimonial: true,
  },
];

export default data;
