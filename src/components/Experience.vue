<template>
  <section id="experience" class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="section-title">Professional Experience</h2>
      
      <!-- Mobile Timeline -->
      <div class="md:hidden">
        <div class="relative">
          <!-- Timeline Line -->
          <div class="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400"></div>
          
          <!-- Experience Items -->
          <div class="space-y-8">
            <div 
              v-for="(exp, index) in experience"
              :key="exp.title"
              class="relative"
            >
              <!-- Timeline Dot -->
              <div class="absolute left-5 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-x-1/2 shadow-lg"></div>
              
              <!-- Content Card -->
              <div class="ml-12 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div class="flex justify-between items-start mb-3">
                  <div>
                    <h3 class="font-bold text-gray-800 text-lg">{{ exp.title }}</h3>
                    <p class="text-gray-600 text-sm">{{ exp.company }}</p>
                  </div>
                  <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {{ exp.period }}
                  </span>
                </div>
                
                <p class="text-gray-700 text-sm mb-3">{{ exp.description }}</p>
                
                <!-- Responsibilities -->
                <div class="mb-4">
                  <h4 class="font-semibold text-gray-800 text-sm mb-2 flex items-center">
                    <i class="fas fa-tasks mr-2 text-blue-600"></i>
                    Key Responsibilities
                  </h4>
                  <ul class="space-y-1.5">
                    <li 
                      v-for="(resp, idx) in exp.responsibilities"
                      :key="idx"
                      class="flex items-start text-sm text-gray-600"
                    >
                      <i class="fas fa-circle text-blue-500 text-xs mt-1.5 mr-2 flex-shrink-0"></i>
                      <span>{{ resp }}</span>
                    </li>
                  </ul>
                </div>
                
                <!-- Technologies -->
                <div>
                  <h4 class="font-semibold text-gray-800 text-sm mb-2 flex items-center">
                    <i class="fas fa-code mr-2 text-green-600"></i>
                    Technologies Used
                  </h4>
                  <div class="flex flex-wrap gap-1.5">
                    <span 
                      v-for="tech in exp.technologies"
                      :key="tech"
                      class="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Desktop Grid -->
      <div class="hidden md:grid md:grid-cols-2 gap-8">
        <div 
          v-for="exp in experience"
          :key="exp.title"
          class="card card-hover"
        >
          <div class="flex justify-between items-start mb-6">
            <div class="flex items-center">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                   :class="exp.type === 'work' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'">
                <i :class="['fas', exp.type === 'work' ? 'fa-briefcase' : 'fa-project-diagram', 'text-white text-lg']"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800">{{ exp.title }}</h3>
                <p class="text-gray-600">{{ exp.company }}</p>
              </div>
            </div>
            <span class="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1.5 rounded-full font-semibold text-sm">
              {{ exp.period }}
            </span>
          </div>
          
          <p class="text-gray-700 mb-6">{{ exp.description }}</p>
          
          <!-- Responsibilities -->
          <div class="mb-6">
            <h4 class="font-semibold text-gray-800 mb-3 flex items-center">
              <i class="fas fa-list-check mr-2 text-blue-600"></i>
              Key Responsibilities
            </h4>
            <ul class="space-y-2">
              <li 
                v-for="(resp, idx) in exp.responsibilities"
                :key="idx"
                class="flex items-start"
              >
                <i class="fas fa-check-circle text-green-500 mt-1 mr-3 flex-shrink-0"></i>
                <span class="text-gray-600">{{ resp }}</span>
              </li>
            </ul>
          </div>
          
          <!-- Technologies -->
          <div class="mb-6">
            <h4 class="font-semibold text-gray-800 mb-3 flex items-center">
              <i class="fas fa-cogs mr-2 text-green-600"></i>
              Technologies Used
            </h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tech in exp.technologies"
                :key="tech"
                class="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {{ tech }}
              </span>
            </div>
          </div>
          
          <!-- Project Links -->
          <div v-if="exp.links" class="pt-4 border-t border-gray-200">
            <div class="flex space-x-3">
              <a 
                v-for="link in exp.links"
                :key="link.label"
                :href="link.url"
                target="_blank"
                class="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                <i :class="['fas', link.icon, 'mr-2']"></i>
                {{ link.label }}
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Additional Experiences -->
      <div class="mt-12 md:mt-16">
        <h3 class="text-2xl font-bold text-center mb-8 text-gray-800 flex items-center justify-center">
          <i class="fas fa-star mr-3 text-yellow-500"></i>
          Additional Experiences
        </h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="extra in additionalExperiences"
            :key="extra.title"
            class="bg-white rounded-xl shadow-sm p-6 card-hover"
          >
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 rounded-lg flex items-center justify-center mr-4"
                   :class="extra.bgColor">
                <i :class="['fas', extra.icon, 'text-white']"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800">{{ extra.title }}</h4>
                <p class="text-gray-600 text-sm">{{ extra.subtitle }}</p>
              </div>
            </div>
            <p class="text-gray-700 text-sm">{{ extra.description }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span 
                v-for="tag in extra.tags"
                :key="tag"
                class="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Experience',
  props: {
    experience: {
      type: Array,
      default: () => [
        {
          title: 'Virtual Company Project - Git Manager',
          company: 'Passerelles Numériques Cambodia',
          period: 'Feb - May 2025',
          type: 'project',
          description: 'Managed Git workflow and collaboration for a Point of Sale system development team.',
          responsibilities: [
            'Managed Git repository and branches',
            'Resolved merge conflicts',
            'Implemented Git hooks',
            'Coordinated team collaboration',
            'Ensured code quality standards'
          ],
          technologies: ['Git', 'GitHub', 'Jira', 'PHP', 'MySQL', 'JavaScript'],
          links: [
            { label: 'View Repository', url: 'https://github.com/Kin-Doung/POS-SYSTEM-G5', icon: 'fa-github' }
          ]
        },
        {
          title: 'Note-taker App - Team Lead',
          company: 'JavaScript Project',
          period: 'Jan 2025',
          type: 'project',
          description: 'Led a team to develop a note-taking application with Firebase integration.',
          responsibilities: [
            'Led team of 4 developers',
            'Designed application architecture',
            'Implemented Firebase integration',
            'Conducted code reviews',
            'Managed project timeline'
          ],
          technologies: ['JavaScript', 'Firebase', 'HTML', 'CSS', 'Git'],
          links: [
            { label: 'View Repository', url: 'https://github.com/Kin-Doung/Note-taker-app---G10', icon: 'fa-github' }
          ]
        }
      ]
    }
  },
  data() {
    return {
      additionalExperiences: [
        {
          title: 'Workshop Facilitator',
          subtitle: 'Peer Learning Sessions',
          description: 'Facilitated coding workshops and helped peers understand complex concepts.',
          tags: ['Teaching', 'Mentoring', 'JavaScript', 'Vue.js'],
          icon: 'fa-chalkboard-teacher',
          bgColor: 'bg-gradient-to-r from-purple-500 to-pink-500'
        },
        {
          title: 'Team Collaboration',
          subtitle: 'Agile Development',
          description: 'Worked in Agile teams using Scrum methodology with daily standups and sprints.',
          tags: ['Agile', 'Scrum', 'Teamwork', 'Communication'],
          icon: 'fa-users',
          bgColor: 'bg-gradient-to-r from-green-500 to-teal-500'
        },
        {
          title: 'Code Review',
          subtitle: 'Quality Assurance',
          description: 'Conducted peer code reviews to maintain code quality and share best practices.',
          tags: ['Code Review', 'Best Practices', 'Quality', 'Standards'],
          icon: 'fa-code-branch',
          bgColor: 'bg-gradient-to-r from-orange-500 to-red-500'
        }
      ]
    }
  }
}
</script>

<style scoped>
.section-title {
  @apply text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-800 relative;
}

.section-title::after {
  content: '';
  @apply absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-20 h-1 bg-blue-500 rounded-full;
}

.card {
  @apply bg-white rounded-xl shadow-lg p-6 transition-all duration-300;
}

.card-hover:hover {
  @apply -translate-y-1 shadow-xl;
}
</style>