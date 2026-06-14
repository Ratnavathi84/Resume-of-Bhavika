import { ResumeData } from "./types";

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: "BHAVIKA VARMA TIRUMALARAJU",
    headline: "AI & ML Student | Python Developer | Machine Learning Enthusiast",
    email: "tbhavika2006@gmail.com",
    phone: "+91 9912193935",
    linkedin: "linkedin.com/in/bhavika-varma",
    github: "github.com/bhavika-varma",
    location: "Visakhapatnam, Andhra Pradesh, India",
    photoUrl: "/src/assets/images/bhavika_photo_1781437262702.jpg"
  },
  professionalSummary: "Motivated and analytical Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience designing diagnostic machine learning models. Built a deep learning classifier utilizing TensorFlow and has strong foundational skills in Python, Java, C, and complex Data Structures. Exceptional leadership and cross-functional communication expertise demonstrated through coordinating high-impact academic seminars and leading technical teams. Eager to bring algorithmic excellence and problem-solving drive to competitive developer internships and graduate positions.",
  education: [
    {
      id: "edu-1",
      institution: "Vignan Institute of Engineering for Women (JNTU)",
      degree: "Bachelor of Technology (B.Tech)",
      fieldOfStudy: "Computer Science and Engineering (AI & ML)",
      location: "Visakhapatnam, AP",
      endYear: "2027",
      score: "70.9% (7.09 CGPA)",
      scoreLabel: "Aggregate Score"
    },
    {
      id: "edu-2",
      institution: "Sri Chaitanya Junior College",
      degree: "Intermediate Education (Board of Intermediate Education)",
      fieldOfStudy: "MPC (Mathematics, Physics, Chemistry)",
      location: "Visakhapatnam, AP",
      endYear: "2023",
      score: "68.9%",
      scoreLabel: "Aggregate Score"
    },
    {
      id: "edu-3",
      institution: "Mahathi School",
      degree: "Secondary School Certificate (SSC)",
      fieldOfStudy: "General Education",
      location: "Visakhapatnam, AP",
      endYear: "2021",
      score: "100% (10.0 CGPA)",
      scoreLabel: "Aggregate Score"
    }
  ],
  skills: [
    {
      id: "skill-cat-1",
      categoryName: "Programming Languages",
      skills: ["Python", "Java", "C"]
    },
    {
      id: "skill-cat-2",
      categoryName: "Artificial Intelligence & ML",
      skills: ["TensorFlow", "Supervised Learning", "Unsupervised Learning", "Neural Networks", "Image Augmentation", "Computer Vision"]
    },
    {
      id: "skill-cat-3",
      categoryName: "Core Computer Science",
      skills: ["Data Structures & Algorithms (DSA)", "Database Management Systems (DBMS)", "Operating Systems (OS)", "Computer Networks (CN)"]
    },
    {
      id: "skill-cat-4",
      categoryName: "Developer Tools & IDEs",
      skills: ["Git & GitHub", "VS Code", "Google Colaboratory"]
    },
    {
      id: "skill-cat-5",
      categoryName: "Professional Soft Skills",
      skills: ["Cross-Functional Teamwork", "Event Management & Planning", "Public Presentation", "Strategic Leadership", "Critical Problem-Solving"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Waste Image Classification System",
      role: "Lead Machine Learning Developer",
      date: "Spring 2025",
      technologies: ["Python", "TensorFlow", "Computer Vision", "Machine Learning"],
      descriptionPoints: [
        "Conceptualized and developed an intelligent image classification system to automatically categorize municipal waste items, supporting eco-friendly recycling and smart waste segregation workflows.",
        "Engineered and optimized Convolutional Neural Network (CNN) architectures to identify recyclable, compostable, and trash imagery, refining classification confidence boundaries.",
        "Created digital preprocessing and online image augmentation pipelines in TensorFlow (scaling, rotation, zoom), enhancing system accuracy across varied ambient light conditions.",
        "Formulated the system report and presented project deliverables to Dr. P. Vijayabharati representing excellent structural logic and technical clarity."
      ]
    }
  ],
  certifications: [],
  achievements: [
    {
      id: "ach-1",
      role: "Technical Event Lead Coordinator",
      organization: "Vignan Institute of Engineering for Women",
      year: "2024 - 2025",
      description: "Successfully co-organized multiple inter-college technical events, seminars, and web development panels of 300+ attendees. Handled stage coordination, external speakers, and session pacing flawlessly."
    },
    {
      id: "ach-2",
      role: "Active Participant & Technical Seminars presenter",
      organization: "Apex CSE Forums",
      year: "2024",
      description: "Delivered interactive slideshow presentations explaining advanced Data Structures concept to junior classmates, fostering collaborative code study."
    }
  ],
  extracurriculars: [
    "Semi-Professional Dancing (Choreographed major college cultural event integrations)",
    "Active Track and Field Athlete & High-school sports representative",
    "Cultural Festival Organizing Committee Member (Planned stages and logistic operations)"
  ],
  languages: [
    "English (Professional Working Proficiency)",
    "Telugu (Bilingual Native Proficiency)"
  ]
};
