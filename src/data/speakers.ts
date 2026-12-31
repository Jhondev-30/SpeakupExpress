export type SpeakerCategory = 'Finance' | 'Leadership' | 'Entrepreneurship' | 'General speaking';

export type SpeakerFeeBand =
  | 'under-5000'
  | '5000-10000'
  | '10000-20000'
  | '20000-plus'
  | '1500-5000'
  | 'on-request';

export interface SpeakerTalk {
  title: string;
  description?: string;
  takeaways?: string[];
}

export interface SpeakerEngagement {
  name: string;
  detail?: string;
  href?: string;
}

export interface SpeakerLink {
  label: string;
  href: string;
}

export interface SpeakerQuote {
  text: string;
  name: string;
  role?: string;
}

export interface SpeakerAudience {
  title: string;
  detail: string;
}

export interface Speaker {
  slug: string;
  name: string;
  firstName: string;
  headline: string;
  category: SpeakerCategory;
  role: string;
  location?: string;
  feeBand?: SpeakerFeeBand;
  feeLabel?: string;
  formats: string[];
  audiences: SpeakerAudience[];
  topics: string[];
  summary: string;
  bio: string[];
  message?: string;
  turningPoint?: string;
  talks: SpeakerTalk[];
  engagements: SpeakerEngagement[];
  portrait?: string;
  portraitPosition?: string;
  initials: string;
  featured?: boolean;
  indexable?: boolean;
  links?: SpeakerLink[];
  reel?: string;
  quotes?: SpeakerQuote[];
}

export const speakers: Speaker[] = [
  {
    slug: 'rick-barker',
    name: 'Rick Barker',
    firstName: 'Rick',
    headline: 'Realizing human potential in a rapidly changing world',
    category: 'Leadership',
    role: 'Keynote Speaker, #1 Bestselling Author & Chief AI Officer · Former Manager of Taylor Swift',
    location: 'United States · Worldwide',
    formats: ['In person', 'Virtual', 'Hybrid', 'Keynote', 'Workshop'],
    audiences: [
      { title: 'Corporate executives & CEOs', detail: 'Leadership teams navigating AI adoption and organizational culture' },
      { title: 'Associations & peer groups', detail: 'Vistage style executive rooms seeking practical, human centered AI insights' },
      { title: 'Universities & educators', detail: 'Students and faculty preparing to thrive in a rapidly changing world' },
    ],
    topics: ['AI for Humans', 'Human potential', 'Organizational culture', 'Differentiation', 'Leadership'],
    summary:
      'Former first manager of Taylor Swift and #1 bestselling author of AI for Humans, Rick helps leaders, teams and students recognize their value and amplify human strengths in the age of AI.',
    bio: [
      'Rick Barker is a keynote speaker, Chief AI Officer and #1 bestselling author of AI for Humans in the Amazon Generative AI category. As Taylor Swift’s first manager, he helped her recognize what made her different and embrace it as her greatest advantage.',
      'Today, Rick brings that same philosophy to CEOs, employees, educators and students navigating rapid technological change. Whether helping executives uncover hidden talent inside their organizations or giving audiences the confidence to use AI thoughtfully, his mission remains focused on what humans can become.',
    ],
    message:
      'In an age where everyone is focused on what technology can do, Rick remains focused on what humans can become.',
    turningPoint:
      'As Taylor Swift’s first manager, Rick saw firsthand that the very traits that make someone different are often their greatest competitive advantage, a lesson he now brings to executive teams and universities navigating the AI era.',
    talks: [
      {
        title: 'WEIRD WINS™: The Competitive Advantage of Being Different',
        description:
          'What if the very things that make us different are the things that give us our greatest advantage? Rick challenges audiences to question conventional thinking, embrace what makes them unique and stop allowing other people’s expectations to define their potential.',
      },
      {
        title: 'AI FOR HUMANS™: Realizing Human Potential in the Age of AI',
        description:
          'In a world obsessed with what AI can do, Rick asks a different question: What can humans become because of it? An engaging, accessible experience exploring how AI can amplify human strengths, creativity, curiosity and problem solving.',
      },
      {
        title: 'CULTURE IS THE BRAND™: Unlocking the Intelligence Already Inside Your Organization',
        description:
          'Before you invest in artificial intelligence, discover the human intelligence you are already paying for. Rick helps leaders uncover hidden talent, capture institutional knowledge and create environments where people can do their best work.',
      },
    ],
    engagements: [
      { name: 'TEDxCoolSprings Youth', detail: 'TEDx Speaker' },
      { name: 'Vistage', detail: 'Executive AI Speaker' },
      { name: 'Middle Tennessee State University (MTSU)', detail: 'College of Media and Entertainment Keynote' },
    ],
    portrait: '/images/people/rick-barker.webp',
    initials: 'RB',
    featured: true,
    quotes: [
      {
        text: 'You were probably the best AI speaker I’ve heard through Vistage, and definitely the most engaging. I left yours feeling like I could actually go do something with what I’d learned.',
        name: 'Andrew White',
        role: 'Vistage participant',
      },
      {
        text: 'In all my years at MTSU, I have never seen our students so engaged. It was the first time I’ve seen them keep their phones in their pockets for 90 minutes.',
        name: 'Beverly Keel',
        role: 'Dean, College of Media and Entertainment, MTSU',
      },
    ],
  },
  {
    slug: 'nick-rogers',
    name: 'Nick Rogers',
    firstName: 'Nick',
    headline: 'Nonconformist thinking, leadership and the freedom to reinvent',
    category: 'Leadership',
    role: 'Speaker, Host & Co Organizer and Director of Curation at TEDxOrlando',
    location: 'Orlando, Florida',
    feeBand: '1500-5000',
    feeLabel: '$1,500 to $5,000 · indicative initial range',
    formats: ['Virtual', 'In person', 'Hybrid', 'Podcast guest', 'Panel'],
    audiences: [
      { title: 'Curious leaders & professionals', detail: 'Intellectually confident teams ready to think independently' },
      { title: 'Forward thinking audiences', detail: 'Open to questioning assumptions and seeing familiar problems from unexpected angles' },
      { title: 'Organizations in transition', detail: 'Teams navigating complexity, uncertainty and change' },
    ],
    topics: ['Nonconformist thinking', 'Leadership', 'Innovation', 'Reinvention', 'Hosting and moderation'],
    summary:
      'A British born speaker, host and former London Assembly Member, Nick combines public leadership, crisis management and more than a decade producing TEDx events.',
    bio: [
      'Nick Rogers is a British born speaker, host and former London politician whose career has spanned public leadership, crisis management, communications and more than two decades in politics and public life. He spent nearly twenty years inside major transport organizations, including Transport for London and Network Rail, where he led responses to incidents and emergencies across the UK rail network. He later served as a Member of the London Assembly, representing more than half a million people.',
      'Alongside his public service career, Nick has spent more than a decade producing TEDx events on two continents, helping speakers turn complex ideas into compelling talks. He delivered his own TEDx talk on the surprising history and future of airships in 2024. He is now Co Organizer and Director of Curation at TEDxOrlando, where he shapes talks, coaches speakers and helps build the live audience experience.',
      'Nick speaks on leadership, nonconformist thinking and how people and organizations respond to complexity, uncertainty and change, drawing on history, politics, operational experience and storytelling.',
    ],
    message:
      'Nick encourages people to be unafraid of who they are and act according to their values. He wants audiences to leave with stronger self trust and the conviction to think independently, act deliberately and make the most of their time.',
    turningPoint:
      'After a colon cancer diagnosis in October 2024, major surgery and a lengthy recovery changed Nick’s relationship with time. He recovered and achieved his planned move to Florida. Earlier, at 40, he and his husband sold almost everything they owned and left London to build a new life, an experience that taught him that certainty is often overrated.',
    talks: [
      {
        title: 'The Power of Nonconformist Thinking',
        description:
          'Why the best ideas often come from questioning assumptions, resisting groupthink and seeing a problem differently. Drawing on history, leadership and his own experience, Nick explores how people and organizations can create the conditions for better thinking, better decisions and more useful disagreement.',
      },
      {
        title: 'Up Ship! The Quirky, Colorful and Occasionally Catastrophic History of Airships',
        description:
          'A surprising journey through one of aviation history’s boldest experiments, from the great Zeppelins to the airships being developed today. Entertaining and visual, the talk explores what the rise, fall and possible return of the airship can teach us about innovation, ambition and technological change.',
      },
      {
        title: "You Don't Need a Five Year Plan",
        description:
          'A talk about ambition, uncertainty and the danger of believing that a meaningful life or career must follow a predetermined path. Nick argues for a strong sense of direction while remaining open to opportunity, setbacks and unexpected reinvention.',
      },
    ],
    engagements: [
      { name: 'TEDxKingstonUponThames', detail: 'Host · April 2022' },
      { name: 'TEDxKingstonUponThames', detail: 'TEDx speaker · January 2024' },
      { name: 'Political and public life', detail: 'Public forums, debates, conferences and the London Assembly chamber across a 20+ year career' },
    ],
    portrait: '/images/people/nick-rogers.webp',
    initials: 'NR',
    featured: true,
    links: [
      { label: 'nickrogershq.com', href: 'https://www.nickrogershq.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nickrogershq/' },
    ],
    reel: 'https://youtu.be/hR2v0uR1Sck?si=d9XcpUAVvCtwUk3Y',
    quotes: [
      {
        text: 'Nick is an excellent chair who combines clarity and authority when leading discussions. He has a natural ability to keep complex conversations focused while ensuring every voice is heard.',
        name: 'Peter Fortune',
        role: 'Member of Parliament for Bromley & Biggin Hill',
      },
      {
        text: 'Nick has a rare ability to guide complex discussions with clarity, fairness and calm authority. His experience chairing committees and leading public conversations makes him an outstanding moderator and host.',
        name: 'Lord Evans of Guisborough',
        role: 'Former Deputy Mayor of London',
      },
      {
        text: 'Nick uses a wonderful mixture of passion and deep knowledge, well placed humour and wonderful anecdotes to bring a niche topic to life. I could never have imagined having any interest in airships until his TEDx. And now I’m hooked…',
        name: 'Mark Webb',
        role: 'TEDxKingstonUponThames speaker',
      },
      {
        text: 'Nick guides thoughtful conversations while making big ideas accessible and engaging. As a host and moderator, he brings curiosity, clarity and a calm authority that helps guests and audiences alike get the most from the discussion.',
        name: 'Afreen Huq',
        role: 'CEO of HERD Ventures & TEDxOrlando Organizing Committee',
      },
      {
        text: 'Nick is an exceptional storyteller who knows how to make complex subjects engaging and accessible. His ability to connect history, technology and big ideas makes him a compelling speaker and host.',
        name: 'Bowen Belmer',
        role: 'CBDO, Float Air, Inc',
      },
      {
        text: 'Nick combines deep knowledge with wit and natural stage presence. His TEDx talk captivated the audience, and as a host he has a rare ability to connect with the room and guide the tone of an event.',
        name: 'Janine Cook',
        role: 'Organizing Committee, TEDxKingstonUponThames',
      },
    ],
  },
  {
    slug: 'sam-goodwin',
    name: 'Sam Goodwin',
    firstName: 'Sam',
    headline: 'Winning through uncertainty, resilience and leadership under pressure',
    category: 'Leadership',
    role: 'Keynote Speaker, Bestselling Author & Founder of SGI Ventures',
    location: 'Tampa, Florida · Eastern Time',
    formats: ['In person', 'Virtual', 'Hybrid', 'Keynote'],
    audiences: [
      { title: 'Fortune 500 executives', detail: 'Senior leadership teams navigating high stakes disruption' },
      { title: 'Entrepreneurs & founders', detail: 'High performing organizations operating under pressure' },
      { title: 'Corporate conferences & summits', detail: 'Associations and global events focused on resilience and adaptability' },
    ],
    topics: ['Winning through uncertainty', 'Resilience', 'Leadership', 'Adaptability', 'Mindset under pressure'],
    summary:
      'Bestselling author of Saving Sam, founder of SGI Ventures and one of the few people to travel to all 193 countries, Sam equips leaders to turn uncertainty into a competitive edge.',
    bio: [
      'Sam Goodwin is an inspirational keynote speaker, bestselling author and founder of SGI Ventures. He has delivered more than 250 keynotes around the globe to over 60,000 live attendees, working with leading organizations including KPMG, SAP, Target, Lockton, Harvard Business School and Entrepreneurs Organization.',
      'As one of the few people to have traveled to all 193 countries in the world, Sam’s global journey took an unexpected turn in 2019 when he was taken hostage and wrongfully imprisoned in Syria. His bestselling memoir, Saving Sam, recounts that experience and forms the foundation of his signature program, Winning Through Uncertainty.',
      'A former Division I hockey player, Sam spent six years living in Singapore working for a tech startup and an NGO before earning a doctorate in International Affairs from Johns Hopkins University in Washington DC. He is a private pilot, Ironman triathlete and adjunct professor of entrepreneurship at Washington University in St. Louis, and lives in Tampa, Florida.',
    ],
    message:
      'There is a big difference between what uncertainty feels like and what is actually happening. Uncertainty is not just something to endure; it can be the space where transformation begins.',
    turningPoint:
      'In 2019, while traveling to every country in the world, Sam was taken hostage and wrongfully imprisoned in Syria. Surviving that ordeal shaped his three part framework for turning uncertainty into clarity, confidence and bold action.',
    talks: [
      {
        title: 'Winning Through Uncertainty',
        description:
          'In a world where disruption is the new normal, Winning Through Uncertainty equips leaders and organizations with practical tools to adapt, innovate and thrive under pressure. Drawing on his experience surviving wrongful imprisonment in Syria and traveling to all 193 countries, Sam helps teams face complexity with clarity, confidence and bold action.',
        takeaways: [
          'Lean into gratitude to reframe your mindset, maintain perspective and stay grounded in difficult circumstances',
          'Take action and control what you can through small routines, intentional choices and steady focus',
          'Recognize uncertainty as an opportunity to build resilience, sharpen your mind and drive transformation',
        ],
      },
    ],
    engagements: [
      { name: 'SAP', detail: 'Corporate Keynote' },
      { name: 'KPMG', detail: 'Leadership Event' },
      { name: 'Harvard Business School', detail: 'Guest Speaker' },
      { name: 'Entrepreneurs Organization & Target', detail: '250+ Keynotes Worldwide' },
    ],
    portrait: '/images/people/sam-goodwin.webp',
    initials: 'SG',
    featured: true,
    links: [
      { label: 'samrgoodwin.com', href: 'https://www.samrgoodwin.com/' },
      { label: 'Saving Sam (Book)', href: 'https://www.amazon.com/Saving-Sam-Americans-Disappearance-Extraordinary/dp/1546007741' },
    ],
    reel: 'https://www.youtube.com/watch?v=Y6WDNI0gtow',
    quotes: [
      {
        text: 'Just when I thought Sam’s life-changing keynote couldn’t get any better, then I read his book!',
        name: 'Keynote Audience Member',
        role: 'Winning Through Uncertainty',
      },
    ],
  },
  {
    slug: 'dr-phillip-meade',
    name: 'Dr. Phillip T. Meade',
    firstName: 'Dr. Meade',
    headline: 'Transformational leadership, organizational culture and lasting change',
    category: 'Leadership',
    role: 'Transformational Leadership & Culture Change Expert',
    location: 'Orlando, Florida · Eastern Time',
    formats: ['In person', 'Podcast guest'],
    audiences: [
      { title: 'CEOs & executive leaders', detail: 'Responsible for organizational culture and long term strategy' },
      { title: 'Executive & vice presidents', detail: 'Accountable for division performance and alignment' },
      { title: 'Leadership teams', detail: 'Applying behavioral science to strengthen performance' },
    ],
    topics: ['Organizational culture', 'Transformational change', 'Authentic leadership', 'High performance systems'],
    summary:
      'Drawing on more than 30 years in systems design and culture change, including NASA’s post Columbia transformation, Dr. Meade helps leaders build high performance organizations from the inside out.',
    bio: [
      'Dr. Phillip T. Meade is a transformational leadership expert with over 30 years of experience in systems design and culture change. As a senior leader at NASA, he led the cultural transformation following the Columbia tragedy, guided the workforce transition during the Space Shuttle retirement and helped reinvent Kennedy Space Center into a commercial spaceport.',
      'Now a consultant and keynote speaker, Dr. Meade helps organizations navigate complexity, drive cultural shifts and build high performance systems from the inside out. His approach connects a systems view of the organization with the human dynamics that determine whether change lasts.',
    ],
    message:
      'Dr. Meade wants audiences to understand that feelings and emotions sit beneath the logic that drives organizations. Self understanding, leading from the inside out and increasing self acceptance are central to his idea of greatness at work and at home.',
    turningPoint:
      'Working at NASA as an engineer when the Space Shuttle Columbia accident occurred was heartbreaking. Being recruited to lead the internal culture turnaround became an honor and a profound turning point in his career.',
    talks: [
      {
        title: "Why a Good Culture Doesn't Matter: The Missing Links",
        description:
          'Using lesser known stories from Columbia’s aftermath, Dr. Meade reveals how even the brightest teams can overlook invisible cultural risks. This interactive session challenges executives to reimagine culture for sustainable, high trust performance.',
        takeaways: [
          'Modernize your definition of culture using insights from behavioral science',
          'Assess where your organization really stands through stories from Columbia’s aftermath',
          'Identify immediate next steps for tangible, culture driven results',
          'Build a personal plan for a culture designed around your organization’s needs',
        ],
      },
      {
        title: 'Succeeding at Transformational Change',
        description:
          'Why do transformation initiatives fail even when systems and technology are strong? Drawing on large scale transformations, Dr. Meade shows how to address the human dynamics behind organizational change and align cultural development with operational systems.',
        takeaways: [
          'Understand why excellent systems and technology are not enough for lasting change',
          'Integrate cultural transformation with your organization’s operational journey',
          'Develop the human capabilities that technology cannot replace',
          'Recognize hidden barriers that can derail transformation',
        ],
      },
      {
        title: 'Leading From the Inside Out',
        description:
          'Lasting success begins where technology and systems cannot reach: inside the leader. Stories from NASA and decades of executive coaching reveal how leadership blind spots can undermine sophisticated systems, and how internal development supports every other initiative.',
        takeaways: [
          'Connect internal leadership development with organizational effectiveness',
          'Understand how technology supports but cannot replace authentic leadership',
          'Identify unexamined leadership patterns that can sabotage success',
          'Build the self awareness that external success requires',
        ],
      },
    ],
    engagements: [{ name: 'OPEX Business Transformation World Summit', detail: '2023' }],
    portrait: '/images/people/philip-meade.webp',
    initials: 'PM',
    featured: true,
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/philliptmeade' }],
    reel: 'https://resources.gallaheredge.com/dr-phillip-meade-professional-keynote-speaker',
    quotes: [
      {
        text: 'Phillip Meade will completely blow you away while challenging your beliefs on the importance of having a “real” great company culture. He really gripped the attention of my CEO group and left us thinking about specific actions we all needed to take to improve our organizations as business leaders.',
        name: 'Jaime “Jim” Hernandez',
        role: 'Vistage Chair',
      },
    ],
  },
  {
    slug: 'philip-jayhawk-chan',
    name: 'Philip Jayhawk Chan',
    firstName: 'Philip',
    headline: 'Financial independence, personal leadership and purposeful pivots',
    category: 'Finance',
    role: 'CEO & President of Lightspeed Investing',
    location: 'Kansas, United States · Central Time',
    formats: ['Virtual', 'In person', 'Podcast guest', 'Networking'],
    audiences: [
      { title: 'Physicians', detail: 'Seeking time freedom and burnout recovery through financial autonomy' },
      { title: 'Business owners', detail: 'Exploring scalable, alternative income streams beyond daily operations' },
      { title: 'Investors', detail: 'Interested in skill based strategies beyond traditional market models' },
      { title: 'IT professionals & engineers', detail: 'Drawn to systems thinking and data driven approaches' },
    ],
    topics: ['Futures trading', 'Burnout recovery', 'Financial independence', 'Personal leadership', 'Entrepreneurship'],
    summary:
      'A former aspiring surgeon who now leads Lightspeed Investing, Philip speaks about precision, performance and building a more sustainable path to financial independence.',
    bio: [
      'Philip Chan is the CEO & President of Lightspeed Investing, a private investment firm helping professionals build financial independence through futures and options trading. A former aspiring surgeon who transitioned from medicine due to burnout, he now leads a team of traders and mentors focused on precision, performance and sustainable wealth building.',
      'After leaving a demanding path in surgery, Philip built Lightspeed Investing to give professionals a more time efficient and sustainable way to grow wealth. He developed a performance first system centered on short term futures trading, backed by live execution and mentorship. His work focuses on helping physicians, business owners and high achievers regain control of their time, income and vitality, especially those navigating burnout or transition.',
    ],
    message:
      'Philip’s core message is that performance creates freedom. He encourages audiences to master a skill, execute with precision and reclaim control of their time, health and future without burning out.',
    turningPoint:
      'Walking away from a medical career after more than a decade was an identity crisis as well as a professional pivot. Burnout forced Philip to reconsider prestige and build a life around performance and purpose instead.',
    talks: [
      {
        title: 'From Healthcare to Entrepreneurship: Finding Fulfillment and Financial Empowerment',
        description:
          'Leaving a demanding medical path to build Lightspeed Investing, Philip shares how high achievers can reclaim time, health, and financial autonomy without losing their drive for excellence.',
        takeaways: [
          'Recognize early signs of career burnout before it forces an abrupt exit',
          'Translate clinical discipline and precision into entrepreneurial execution',
          'Design a sustainable path toward time freedom and financial independence',
        ],
      },
      {
        title: 'Rx for Success: Decoding the Mindset Differences Between Doctors and Entrepreneurs',
        description:
          'Comparing clinical precision and risk management with entrepreneurial execution, Philip unpacks how professionals trained for certainty can adopt systems thinking and build scalable wealth.',
        takeaways: [
          'Bridge the gap between prestige-driven training and business ownership',
          'Replace perfectionism with disciplined, measurable decision making',
          'Apply repeatable performance frameworks to evaluate new opportunities',
        ],
      },
      {
        title: 'A Perfect Pivot',
        description:
          'Walking away from medicine after more than a decade sparked both an identity shift and a purposeful reinvention. Philip outlines how to navigate major career pivots with clarity and discipline.',
        takeaways: [
          'Separate personal identity from a job title or past credential',
          'Evaluate career transitions around vitality, purpose, and leverage',
          'Build momentum during uncertainty through structured daily execution',
        ],
      },
      {
        title: 'The Power of Trading Futures',
        description:
          'An accessible breakdown of how performance-first, short-term futures strategies help busy professionals build skill-based income without sacrificing health, family time, or core responsibilities.',
        takeaways: [
          'Understand why skill-based trading differs from passive guesswork',
          'Protect time and energy with focused, process-driven execution',
          'Identify the discipline and mentorship required to trade sustainably',
        ],
      },
      {
        title: 'Wealth Building for White Coats in the Trading Trenches',
        description:
          'Tailored to physicians and healthcare leaders exploring time-efficient wealth systems that fit demanding schedules.',
      },
      {
        title: 'What Does It Take to Trade Futures',
        description:
          'A candid look at execution discipline, live mentorship, and data-driven decision making inside short-term futures markets.',
      },
      {
        title: 'From Aspiring Surgeon to CEO: A Journey of Personal Transformation and Success',
        description:
          'How turning a decade-long medical pivot into leadership and purpose reshaped Philip’s approach to performance and team building.',
      },
      {
        title: 'Unlock the Secrets of Wealth Creation in the Futures Financial Markets with Lightspeed Investing',
        description:
          'An introduction to systems thinking and performance-first financial education backed by live execution and mentorship.',
      },
    ],
    engagements: [
      {
        name: 'Jets & Capital Speech',
        detail: 'Guest · April 2024',
      },
      {
        name: 'Dallas TAG Talks',
        detail: 'Speaker · December 2023',
      },
      {
        name: 'Lightspeed Investing Podcast',
        href: 'https://podcasts.apple.com/us/podcast/lightspeed-investing-podcast/id1753962250',
      },
    ],
    portrait: '/images/people/philip-jayhawk-chan.webp',
    initials: 'PC',
    featured: true,
    links: [
      { label: 'Lightspeed Investing', href: 'https://lightspeedinvesting.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/philipchan333/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@lightspeedinvestingpodcast' },
    ],
  },
  {
    slug: 'hugo-hernandez',
    name: 'Hugo Hernandez',
    firstName: 'Hugo',
    headline: 'Productive asset ownership, commercial real estate and energy education',
    category: 'Entrepreneurship',
    role: 'Founder of Rex Terrae Estates LLC',
    location: 'Houston, Texas · Central Time',
    formats: ['In person', 'Virtual', 'Podcast guest', 'Panel'],
    audiences: [
      { title: 'Young entrepreneurs & self starters', detail: 'Questioning traditional career and financial paths' },
      { title: 'Working professionals', detail: 'Interested in real estate syndications and productive asset ownership' },
      { title: 'Business & investing communities', detail: 'Exploring essential industries like multifamily housing and energy' },
    ],
    topics: ['Productive asset ownership', 'Multifamily real estate', 'Oil and natural gas', 'Financial education', 'Entrepreneurship'],
    summary:
      'Founder of Rex Terrae Estates in Houston, Hugo speaks about questioning conventional financial paths and understanding the ownership side of essential industries like housing and energy.',
    bio: [
      'Hugo Hernandez is the founder of Rex Terrae Estates LLC, a Houston based investment company focused on two essential industries: multifamily housing and oil and natural gas production. Driven by early curiosity about Schedule K-1s, real estate syndications and how productive assets generate income differently from traditional employment, he left high school during his junior year to pursue self education and entrepreneurship.',
      'Before relocating to Houston, Hugo worked seasons in concrete construction in Illinois, learning firsthand the discipline required to build physical infrastructure. Today, he focuses on studying acquisitions, building transparent relationships and helping people understand the ownership side of housing and energy before they evaluate any opportunity.',
    ],
    message:
      'We spend our lives consuming what the world needs. Education is the first step toward understanding who owns productive assets, how those industries work and what responsible ownership requires.',
    turningPoint:
      'Working in concrete construction and studying commercial real estate and energy revealed a clear distinction between earning a paycheck and owning productive assets that support everyday life.',
    talks: [
      {
        title: 'From Consumer to Owner: Understanding the Assets That Power Everyday Life',
        description:
          'Most people learn how to pay rent, buy fuel and work for a paycheck without learning how ownership works. Hugo unpacks the fundamentals of real estate syndications, productive assets and why financial education must come before any investment decision.',
      },
      {
        title: 'Building From the Ground Up: Concrete, Curiosity and Commercial Real Estate',
        description:
          'From leaving high school early to working concrete construction and launching Rex Terrae Estates in Houston, Hugo shares the mindset, patience and disciplined self education required to build a company from scratch.',
      },
      {
        title: 'Housing and Energy in Uncertain Times: Thinking Clearly About Essential Industries',
        description:
          'An accessible look at two industries the modern economy depends on every day, exploring how multifamily housing and oil and natural gas operations create value as well as the risks and responsibilities behind them.',
      },
    ],
    engagements: [
      { name: 'Rex Terrae Estates', detail: 'Founder & Speaker · Houston, TX' },
      { name: 'Podcast & Entrepreneurship Panels', detail: 'Guest Speaker' },
    ],
    portrait: '/images/people/hugo-hernandez.webp',
    initials: 'HH',
    links: [
      { label: 'rexterraeestatesllc.com', href: 'https://www.rexterraeestatesllc.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hernandezzzz' },
    ],
  },
  {
    slug: 'brandon-pitts',
    name: 'Brandon Pitts',
    firstName: 'Brandon',
    headline: 'Practical investing education for demanding professional lives',
    category: 'Finance',
    role: 'Chief Investment Education Officer at Lightspeed Investing',
    location: 'Overland Park, Kansas · Central Time',
    formats: ['Virtual', 'Panel', 'Networking'],
    audiences: [
      { title: 'High earning professionals', detail: 'Seeking financial freedom beyond the traditional career path' },
      { title: 'Growth minded operators', detail: 'Motivated to build new skills and create additional income' },
      { title: 'Mid career adults (25 to 50)', detail: 'Looking for greater flexibility in how they live and work' },
    ],
    topics: ['Financial prudence', 'Futures trading', 'Options trading', 'Credit card stacking'],
    summary:
      'With a background in engineering and years of active investing, Brandon teaches skill based financial strategies designed for professionals with limited time.',
    bio: [
      'As the Chief Investment Education Officer at Lightspeed Investing, Brandon helps high performing professionals pursue financial independence through short term, skill based strategies that align with demanding careers.',
      'With a background in engineering and years of active investing, he has seen how traditional approaches like real estate, side hustles, or outdated financial advice can leave professionals burned out and overwhelmed. His work at Lightspeed focuses on a precision based trading strategy designed for 30 to 90 minutes a day.',
      'This role allows Brandon to blend technical insight with purpose: building wealth systems that help people focus on family, freedom and future impact.',
    ],
    message:
      'Brandon’s message is that people can change their financial situation and work toward the freedom they desire if they remain devoted to developing the necessary skills.',
    turningPoint:
      'When Brandon’s real estate group lost a large deal to a faster moving competitor, he learned the importance of intense, hands on action. His lesson was to be in the trenches with the team on early deals rather than relying only on delegated, passive action.',
    talks: [
      {
        title: 'Financial Prudence',
        description:
          'Practical frameworks for evaluating risk, avoiding burnout from outdated financial advice, and building durable wealth systems alongside a demanding career.',
      },
      {
        title: 'Futures Trading',
        description:
          'An engineering-minded look at short-term, precision-based futures trading designed to fit into 30 to 90 minutes a day for busy professionals.',
      },
      {
        title: 'Options Trading',
        description:
          'How disciplined active investors approach options strategies with clear rules, risk management, and skill development rather than speculation.',
      },
      {
        title: 'Credit Card Stacking',
        description:
          'How high-performing professionals think carefully about leverage, flexibility, and financial organization while pursuing long-term goals.',
      },
    ],
    engagements: [
      { name: 'Online masterclass trainings' },
      { name: 'In person conferences', detail: 'Presentations to smaller groups' },
    ],
    portrait: '/images/people/brandon-pitts.webp',
    initials: 'BP',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/brandon-pitts-2021/' }],
  },
];
