// Resume component for displaying resume content and PDF download

const resumeData = {
  personalInfo: {
    name: 'Prashant Anand',
    title: 'Senior Software Engineer',
    phone: '+91 7071809099',
    email: 'prashant.anand.communication@gmail.com',
    linkedin: 'srivastavaprashants',
    github: 'srivastavprashant',
    leetcode: 'prashant_srivastav'
  },
  summary: 'Senior Software Engineer with 4 years of experience specializing in distributed systems and microservices architecture. Expertise in building scalable, high-performance backend systems using modern cloud technologies.',
  experience: [
    {
      company: 'IBDIC Pvt Ltd',
      role: 'Senior Software Engineer',
      duration: 'Feb 2025 - Oct 2025',
      location: 'Remote',
      achievements: [
        'Led development of microservices architecture',
        'Optimized system performance by 40%',
        'Implemented CI/CD pipelines'
      ]
    },
    {
      company: 'Xirgosoft Technologies',
      role: 'Software Engineer',
      duration: 'Jan 2023 - Jan 2025',
      location: 'Hybrid',
      achievements: [
        'Developed scalable backend services',
        'Integrated Kafka for event streaming',
        'Reduced API response time by 50%'
      ]
    },
    {
      company: 'UGRO Capital',
      role: 'Junior Software Engineer',
      duration: 'Jun 2021 - Dec 2022',
      location: 'On-site',
      achievements: [
        'Built RESTful APIs using Spring Boot',
        'Implemented Redis caching layer',
        'Collaborated on fintech platform development'
      ]
    }
  ],
  education: {
    degree: 'BTech Computer Science',
    institution: 'Lovely Professional University',
    cgpa: '8.01',
    year: '2017 - 2021'
  },
  skills: [
    'Java', 'Spring Boot', 'Microservices', 'AWS', 'Docker', 'Kubernetes',
    'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'Angular', 'Python'
  ],
  achievements: [
    '4-Star CodeChef Rating',
    '440+ LeetCode Problems Solved',
    'System Design Expert'
  ]
};

function createResumeViewer() {
  const viewer = document.createElement('div');
  viewer.className = 'resume-viewer bg-white dark:bg-slate-800 rounded-lg shadow-xl p-8 md:p-12 text-center';
  
  const content = `
    <!-- Resume Content -->
    <div class="resume-content space-y-8 max-w-2xl mx-auto">
      
      <!-- Header with Photo -->
      <div class="flex flex-col items-center space-y-4">
        <img src="/jpeg/profile.jpeg" alt="Prashant Anand" class="w-32 h-32 rounded-full border-4 border-emerald-500 object-cover shadow-lg">
        <div>
          <h1 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">${resumeData.personalInfo.name}</h1>
          <p class="text-xl text-emerald-500 mb-4">${resumeData.personalInfo.title}</p>
          <p class="text-slate-600 dark:text-slate-400 mb-6">
            Download my complete resume to learn more about my experience, skills, and achievements.
          </p>
        </div>
      </div>
      
      <!-- Download Button -->
      <div class="flex justify-center">
        <button id="resume-download-btn" class="flex items-center space-x-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold transition-all hover:scale-105 hover:shadow-lg text-lg">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <span>Download Resume PDF</span>
        </button>
      </div>
      
    </div>
  `;
  
  viewer.innerHTML = content;
  return viewer;
}

export function initResume() {
  const container = document.getElementById('resume-viewer');
  
  if (!container) {
    console.warn('Resume viewer container not found');
    return;
  }
  
  // Clear existing content
  container.innerHTML = '';
  
  // Create and append resume viewer
  const viewer = createResumeViewer();
  container.appendChild(viewer);
  
  // Initialize download button
  const downloadBtn = document.getElementById('resume-download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', downloadResumePDF);
  }
}

function downloadResumePDF() {
  // Create a temporary anchor element to trigger download
  const link = document.createElement('a');
  link.href = '/assets/pdf/Resume.pdf';
  link.download = 'Prashant_Anand_Resume.pdf';
  link.target = '_blank';
  
  // Append to body, click, and remove
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export { resumeData, downloadResumePDF };
