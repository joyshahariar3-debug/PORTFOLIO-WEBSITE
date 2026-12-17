import digitalMarketingVisual from '../assets/images/digital_marketing_visual_1797537264612.jpg';
import titanicProjectCover from '../assets/images/titanic_project_cover_1797537263508.jpg';
import {PortfolioData} from '../types/portfolio';

/**
 * ============================================================================
 * EDITABLE PORTFOLIO CONTENT FILE — SHAHARIAR KABIR JOY
 * ============================================================================
 * Edit any text, links, or file paths below to update your portfolio permanently.
 *
 * HOW TO REPLACE YOUR ASSETS IN CODE:
 * 1. Profile Photo: Place your photo in `/public/images/profile.jpg` and set
 *    `profilePhotoUrl: '/images/profile.jpg'` (or upload directly in the browser).
 * 2. CV / Resume PDF: Place your PDF in `/public/docs/cv.pdf` or upload it
 *    directly via the Resume section on the site.
 * 3. Project Screenshots: Replace `imageUrl` in `screenshots` or upload via
 *    the Project Details modal.
 * ============================================================================
 */
export const initialPortfolioData: PortfolioData = {
  profile: {
    fullName: 'Shahariar Kabir Joy',
    initials: 'SKJ',
    professionalTitle:
      'CIS Student · Digital Marketing Learner · AI Project Enthusiast · Volunteer',
    institution: 'Daffodil International University',
    department: 'Computing and Information System (CIS)',
    degree: 'Bachelor of Science in Computing and Information System (BSc in CIS)',
    academicStatus: 'Currently Studying',
    hometown: 'Hakimpur, Dinajpur, Bangladesh',
    currentLocation: 'Birulia, Savar, Bangladesh',
    email: 'joy242-16-069@diu.edu.bd',
    linkedin: 'https://www.linkedin.com/in/shahariarkabirjoy/',
    // Replace with '/images/profile.jpg' after placing your image in /public/images/
    profilePhotoUrl: null,
    heroSummary:
      'Undergraduate Computing and Information System student at Daffodil International University focused on practical technology, artificial intelligence exploration, digital marketing, and meaningful community involvement.',
  },

  // ==========================================================================
  // ABOUT ME SECTION
  // ==========================================================================
  aboutParagraphs: [
    'I am Shahariar Kabir Joy, a Computing and Information System student at Daffodil International University. My academic path centers on understanding how computing systems, structured data, and modern digital platforms solve real-world problems.',
    'Beyond core coursework, I am deeply interested in continuous learning, personal development, business concepts, digital marketing, and practical applications of artificial intelligence. I have completed digital marketing learning and training at LEAD IT and worked on an academic machine learning project titled Titanic Survival Prediction.',
    'Alongside my studies, I actively participate in campus and community initiatives as a member of the CIS Club at Daffodil International University and as a volunteer with Uddipto Torun in Hakimpur. My goal is to keep expanding my knowledge, strengthen practical skills, and build a purposeful professional career.',
  ],

  // ==========================================================================
  // EDUCATIONAL BACKGROUND (No invented years or unverified honors)
  // ==========================================================================
  education: [
    {
      id: 'edu-undergrad',
      level: 'Undergraduate',
      institution: 'Daffodil International University',
      degreeOrBoard: 'BSc in Computing and Information System (CIS)',
      resultLabel: 'Academic Status',
      resultValue: 'Currently Studying',
      statusNote: 'Department of Computing and Information System (CIS)',
    },
    {
      id: 'edu-hsc',
      level: 'Higher Secondary Certificate (HSC)',
      institution: 'Rajshahi Sujauddoula Degree College',
      degreeOrBoard: 'Higher Secondary Education',
      resultLabel: 'Result',
      resultValue: 'GPA 3.90',
      statusNote: 'Completed Higher Secondary Certificate',
    },
    {
      id: 'edu-ssc',
      level: 'Secondary School Certificate (SSC)',
      institution: 'Birampur Adarsha High School',
      degreeOrBoard: 'Secondary Education',
      resultLabel: 'Result',
      resultValue: 'GPA 4.67',
      statusNote: 'Completed Secondary School Certificate',
    },
  ],

  // ==========================================================================
  // SKILLS SECTION (Editable categories — no fabricated percentage ratings)
  // ==========================================================================
  skillCategories: [
    {
      id: 'cat-tech',
      code: '01',
      title: 'Technical and Academic Skills',
      subtitle: 'Foundational computing, analysis, and office productivity tools.',
      skills: [
        'Python',
        'Data Analysis',
        'Machine Learning Fundamentals',
        'HTML and CSS',
        'MS Office',
      ],
    },
    {
      id: 'cat-marketing',
      code: '02',
      title: 'Digital Marketing',
      subtitle: 'Core digital marketing concepts and online business strategy.',
      skills: [
        'Digital Marketing Fundamentals',
        'Social Media Marketing',
        'Marketing Strategy',
        'Online Business Concepts',
      ],
    },
    {
      id: 'cat-professional',
      code: '03',
      title: 'Professional Skills',
      subtitle: 'Collaborative, leadership, and workplace communication capabilities.',
      skills: [
        'Communication',
        'Teamwork',
        'Leadership',
        'Problem Solving',
        'Time Management',
        'Presentation Skills',
      ],
    },
  ],

  // ==========================================================================
  // PROJECT PORTFOLIO (Add more projects here or directly in the UI)
  // ==========================================================================
  projects: [
    {
      id: 'proj-titanic-survival',
      title: 'Titanic Survival Prediction',
      category: 'Artificial Intelligence · Machine Learning · Data Analysis',
      shortDescription:
        'An academic machine learning project focused on analyzing Titanic passenger data and predicting passenger survival using data analysis and machine learning techniques.',
      overview:
        'Titanic Survival Prediction is an academic machine learning project exploring structured passenger records to understand demographic and travel factors associated with survival outcomes. The workflow covers exploratory data inspection, data cleaning, feature preparation, and supervised classification modeling.',
      problemStatement:
        'Historical passenger datasets contain missing attributes, mixed categorical and numerical variables, and varied passenger demographics. The objective is to clean and structure the dataset effectively so machine learning models can learn meaningful patterns for binary survival prediction.',
      technologies: [
        'Python',
        'Data Analysis',
        'Machine Learning Fundamentals',
        'Jupyter / Notebook Workflow',
      ],
      objectives: [
        'Inspect and clean raw Titanic passenger records, handling missing values and categorical encoding.',
        'Explore feature relationships such as passenger class, age, gender, and family size using data analysis techniques.',
        'Train and evaluate foundational machine learning classification models for survival prediction.',
        'Document workflow findings clearly for academic presentation and future refinement.',
      ],
      coverImageUrl: titanicProjectCover,
      githubUrl: '',
      resultsNote:
        'Project results and evaluation metrics placeholder — update this field once final verified evaluation outputs and repository documentation are ready to publish.',
      screenshots: [
        {
          id: 'ss-1',
          caption: 'Exploratory Data Analysis & Feature Overview (Upload screenshot)',
          imageUrl: null,
        },
        {
          id: 'ss-2',
          caption: 'Model Training & Prediction Output (Upload screenshot)',
          imageUrl: null,
        },
      ],
    },
  ],

  // ==========================================================================
  // DIGITAL MARKETING JOURNEY
  // ==========================================================================
  digitalMarketing: {
    institution: 'LEAD IT',
    area: 'Digital Marketing',
    description:
      'Learning digital marketing concepts and practical marketing techniques, building a strong foundation in audience communication, campaign strategy, and online business principles.',
    visualUrl: digitalMarketingVisual,
    focusTopics: [
      'Digital Marketing Fundamentals',
      'Social Media Marketing Concepts',
      'Audience & Marketing Strategy',
      'Online Business Foundations',
    ],
    certificate: null,
  },

  // ==========================================================================
  // EXTRACURRICULAR ACTIVITIES & VOLUNTEERING
  // ==========================================================================
  activities: [
    {
      id: 'act-cis-club',
      organization: 'CIS Club',
      role: 'Member',
      locationOrInstitution: 'Daffodil International University',
      description:
        'Participating as a member of the Computing and Information System student community at Daffodil International University, engaging with peers and departmental learning activities.',
      photoUrl: null,
    },
    {
      id: 'act-uddipto-torun',
      organization: 'Uddipto Torun',
      role: 'Volunteer',
      locationOrInstitution: 'Hakimpur, Dinajpur',
      description:
        'Contributing as a community volunteer with Uddipto Torun in Hakimpur, Dinajpur, supporting local youth-led social and community initiatives.',
      photoUrl: null,
    },
  ],

  // ==========================================================================
  // ACHIEVEMENTS & CERTIFICATES (Editable Placeholders)
  // ==========================================================================
  achievements: [
    {
      id: 'ach-academic',
      category: 'Academic Achievements',
      title: 'Academic Milestone Record',
      issuer: 'Editable Placeholder',
      notes: 'Add academic honors, transcripts, or university recognition documents when ready.',
      isPlaceholder: true,
      attachment: null,
    },
    {
      id: 'ach-training',
      category: 'Training Certificates',
      title: 'Digital Marketing Learning Record',
      issuer: 'LEAD IT',
      notes: 'Upload training certificate image or PDF once issued and ready to share.',
      isPlaceholder: true,
      attachment: null,
    },
    {
      id: 'ach-project',
      category: 'Project Recognition',
      title: 'Titanic Survival Prediction Documentation',
      issuer: 'Academic Project',
      notes: 'Attach project presentation slides, report, or recognition file when available.',
      isPlaceholder: true,
      attachment: null,
    },
    {
      id: 'ach-volunteer',
      category: 'Volunteer Recognition',
      title: 'Uddipto Torun Volunteer Record',
      issuer: 'Uddipto Torun · Hakimpur, Dinajpur',
      notes: 'Upload volunteer participation letters or recognition certificates here.',
      isPlaceholder: true,
      attachment: null,
    },
    {
      id: 'ach-extracurricular',
      category: 'Extracurricular Activities',
      title: 'CIS Club Membership & Participation',
      issuer: 'CIS Club · Daffodil International University',
      notes: 'Add event participation certificates or campus activity records later.',
      isPlaceholder: true,
      attachment: null,
    },
  ],

  // ==========================================================================
  // RESUME / CV DOCUMENT
  // ==========================================================================
  resume: null,
};
