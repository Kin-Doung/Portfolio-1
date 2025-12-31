<template>
  <section id="education" class="py-12 md:py-16 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">Education & Training</h2>
      
      <!-- Mobile View (Vertical Timeline) -->
      <div class="md:hidden">
        <div class="relative">
          <!-- Timeline Line -->
          <div class="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-200"></div>
          
          <!-- Timeline Items -->
          <div class="space-y-8">
            <div 
              v-for="(edu, index) in education"
              :key="edu.degree"
              class="relative"
            >
              <!-- Timeline Dot -->
              <div class="absolute left-5 w-3 h-3 bg-blue-500 rounded-full transform -translate-x-1/2"></div>
              
              <!-- Content Card -->
              <div class="ml-12 bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                <div class="flex items-start justify-between mb-3">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <i class="fas fa-graduation-cap text-blue-600"></i>
                    </div>
                    <div>
                      <h3 class="font-bold text-gray-800">{{ edu.degree }}</h3>
                      <p class="text-gray-600 text-sm">{{ edu.institution }}</p>
                    </div>
                  </div>
                  <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                    {{ edu.period }}
                  </span>
                </div>
                
                <p class="text-gray-700 text-sm mb-3">{{ edu.description }}</p>
                
                <!-- Skills -->
                <div class="flex flex-wrap gap-1.5">
                  <span 
                    v-for="skill in getSkillsForEducation(edu)"
                    :key="skill"
                    class="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Desktop View (Grid Layout) -->
      <div class="hidden md:grid md:grid-cols-2 gap-8">
        <div 
          v-for="edu in education"
          :key="edu.degree"
          class="card card-hover"
        >
          <div class="flex items-center mb-6">
            <div class="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
              <i class="fas fa-graduation-cap text-white text-xl"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">{{ edu.degree }}</h3>
              <p class="text-gray-600">{{ edu.institution }}</p>
            </div>
          </div>
          
          <div class="mb-4">
            <span class="inline-block bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full font-semibold text-sm">
              <i class="fas fa-calendar-alt mr-2"></i>
              {{ edu.period }}
            </span>
          </div>
          
          <p class="text-gray-700 mb-6">{{ edu.description }}</p>
          
          <!-- Skills & Technologies -->
          <div class="mb-6">
            <h4 class="font-semibold text-gray-800 mb-3 flex items-center">
              <i class="fas fa-tools mr-2 text-gray-500"></i>
              Skills Gained
            </h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="skill in getSkillsForEducation(edu)"
                :key="skill"
                class="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors"
              >
                {{ skill }}
              </span>
            </div>
          </div>
          
          <!-- Achievements -->
          <div v-if="getAchievements(edu)" class="bg-blue-50 rounded-lg p-4">
            <h4 class="font-semibold text-blue-800 mb-2 flex items-center">
              <i class="fas fa-trophy mr-2"></i>
              Key Achievements
            </h4>
            <ul class="space-y-2">
              <li 
                v-for="(achievement, index) in getAchievements(edu)"
                :key="index"
                class="flex items-start text-sm text-blue-700"
              >
                <i class="fas fa-check-circle mt-1 mr-2 text-green-500 flex-shrink-0"></i>
                <span>{{ achievement }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <!-- Additional Training -->
      <div class="mt-12 md:mt-16">
        <h3 class="text-2xl font-bold text-center mb-8 text-gray-800 flex items-center justify-center">
          <i class="fas fa-certificate mr-3 text-blue-600"></i>
          Additional Training
        </h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="training in additionalTraining"
            :key="training.name"
            class="bg-gray-50 rounded-xl p-4 text-center card-hover"
          >
            <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <i :class="['fas', training.icon, 'text-white']"></i>
            </div>
            <h4 class="font-semibold text-gray-800 mb-1">{{ training.name }}</h4>
            <p class="text-gray-600 text-sm">{{ training.duration }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Education',
  props: {
    education: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      additionalTraining: [
        {
          name: 'Web Development Bootcamp',
          duration: '3 Months Intensive',
          icon: 'fa-code'
        },
        {
          name: 'Database Design',
          duration: '2 Months',
          icon: 'fa-database'
        },
        {
          name: 'Project Management',
          duration: '1 Month',
          icon: 'fa-project-diagram'
        },
        {
          name: 'UI/UX Design',
          duration: '2 Months',
          icon: 'fa-paint-brush'
        }
      ]
    }
  },
  methods: {
    getSkillsForEducation(edu) {
      if (edu.degree.includes('Associate Degree')) {
        return [
          'Web Development', 
          'Software Engineering', 
          'Database Management',
          'Frontend Frameworks',
          'Backend Development',
          'Git & Version Control',
          'Agile Methodologies'
        ]
      } else if (edu.degree.includes('BAC')) {
        return [
          'Mathematics',
          'Physics',
          'Chemistry',
          'Computer Science',
          'Problem Solving',
          'Analytical Thinking'
        ]
      }
      return ['General Studies']
    },
    
    getAchievements(edu) {
      if (edu.degree.includes('Associate Degree')) {
        return [
          'Completed multiple real-world projects',
          'Collaborated in virtual company environment',
          'Mastered full-stack development',
          'Participated in workshops and seminars'
        ]
      }
      return null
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