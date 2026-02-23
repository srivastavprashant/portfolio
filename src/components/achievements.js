// Achievements component for displaying certifications and achievements

const achievementsData = [
  {
    id: 'codechef',
    title: '4-Star CodeChef',
    description: 'Achieved 4-Star rating on CodeChef competitive programming platform',
    icon: 'trophy',
    link: null
  },
  {
    id: 'leetcode',
    title: '440+ LeetCode Problems',
    description: 'Solved 440+ algorithmic problems across multiple profiles',
    icon: 'code',
    link: null,
    subProfiles: [
      {
        name: 'Python Profile',
        username: 'prashant_srivastav',
        link: 'https://leetcode.com/prashant_srivastav'
      },
      {
        name: 'Java Profile',
        username: 'QuantumShivoham',
        link: 'https://leetcode.com/u/QuantumShivoham'
      }
    ]
  },
  {
    id: 'ml-certificate',
    title: 'Certificate in Machine Learning',
    description: 'Analytics Vidhya - Focus on AI and Data Models',
    icon: 'certificate',
    link: null
  },
  {
    id: 'dsa-certificate',
    title: 'Certificate in Data Structures and Algorithms',
    description: 'Geeks for Geeks - Advanced DSA concepts and problem solving',
    icon: 'certificate',
    link: null
  },
  {
    id: 'education',
    title: 'BTech Computer Science',
    description: 'Lovely Professional University, CGPA 8.01',
    icon: 'education',
    link: null
  }
];

function getIconSVG(iconType) {
  const icons = {
    trophy: `
      <svg class="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
      </svg>
    `,
    code: `
      <svg class="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
      </svg>
    `,
    certificate: `
      <svg class="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
      </svg>
    `,
    education: `
      <svg class="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
      </svg>
    `
  };
  
  return icons[iconType] || icons.trophy;
}

function createAchievementCard(achievement) {
  const card = document.createElement('div');
  card.className = 'achievement-card bg-slate-800 rounded-lg p-4 sm:p-5 md:p-6 hover:bg-slate-700 transition-all hover:scale-[1.02] hover:shadow-xl';
  card.dataset.achievementId = achievement.id;
  
  let content = `
    <div class="flex items-start space-x-3 sm:space-x-4">
      <div class="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-slate-900 rounded-lg flex items-center justify-center">
        ${getIconSVG(achievement.icon)}
      </div>
      <div class="flex-1 min-w-0">
        <h3 class="text-base sm:text-lg md:text-xl font-semibold text-white mb-1 sm:mb-2">${achievement.title}</h3>
        <p class="text-xs sm:text-sm md:text-base text-slate-400">${achievement.description}</p>
  `;
  
  // If there are sub-profiles, show them as separate links
  if (achievement.subProfiles && achievement.subProfiles.length > 0) {
    content += `
        <div class="mt-3 sm:mt-4 space-y-2">
    `;
    achievement.subProfiles.forEach(profile => {
      content += `
          <a href="${profile.link}" target="_blank" rel="noopener noreferrer" 
             class="flex items-center justify-between p-2 sm:p-3 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors group">
            <div class="flex items-center space-x-2 min-w-0 flex-1">
              <svg class="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
              <span class="text-xs sm:text-sm font-medium text-white truncate">${profile.name}</span>
            </div>
            <div class="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 ml-2">
              <span class="text-xs text-slate-400 hidden sm:inline">${profile.username}</span>
              <svg class="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </div>
          </a>
      `;
    });
    content += `
        </div>
    `;
  } else if (achievement.link) {
    // Regular single link
    content += `
        <a href="${achievement.link}" target="_blank" rel="noopener noreferrer" 
           class="inline-flex items-center mt-2 sm:mt-3 text-sm sm:text-base text-emerald-500 hover:text-emerald-400 transition-colors">
          <span>View Profile</span>
          <svg class="w-3 h-3 sm:w-4 sm:h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
          </svg>
        </a>
    `;
  }
  
  content += `
      </div>
    </div>
  `;
  
  card.innerHTML = content;
  return card;
}

export function initAchievements() {
  const container = document.getElementById('achievements-grid');
  
  if (!container) {
    console.warn('Achievements container not found');
    return;
  }
  
  // Clear existing content
  container.innerHTML = '';
  
  // Render achievement cards
  achievementsData.forEach(achievement => {
    const card = createAchievementCard(achievement);
    container.appendChild(card);
  });
}

export { achievementsData };
