<template>
  <section id="workshops" class="py-12 md:py-16 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">Workshops & Certifications</h2>
      
      <!-- Mobile Accordion -->
      <div class="md:hidden space-y-4">
        <div 
          v-for="workshop in workshops"
          :key="workshop.title"
          class="bg-gray-50 rounded-xl overflow-hidden"
        >
          <button
            @click="toggleWorkshopAccordion(workshop.title)"
            class="w-full flex items-center justify-between p-4 text-left"
            :class="openWorkshops[workshop.title] ? 'bg-blue-50' : ''"
          >
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mr-3">
                <i :class="['fas', workshop.icon, 'text-white']"></i>
              </div>
              <div>
                <h3 class="font-bold text-gray-800">{{ workshop.title }}</h3>
                <p class="text-gray-600 text-xs">{{ workshop.date }}</p>
              </div>
            </div>
            <i 
              :class="['fas transition-transform duration-300', 
                      openWorkshops[workshop.title] ? 'fa-chevron-up' : 'fa-chevron-down']"
            ></i>
          </button>
          
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="transform opacity-0 max-h-0"
            enter-to-class="transform opacity-100 max-h-[500px]"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="transform opacity-100 max-h-[500px]"
            leave-to-class="transform opacity-0 max-h-0"
          >
            <div v-if="openWorkshops[workshop.title]" class="px-4 pb-4">
              <div class="space-y-4">
                <div>
                  <h4 class="font-semibold text-gray-700 text-sm mb-1">Facilitator:</h4>
                  <p class="text-gray-600 text-sm">{{ workshop.facilitator }}</p>
                </div>
                
                <div>
                  <h4 class="font-semibold text-gray-700 text-sm mb-1">Description:</h4>
                  <p class="text-gray-600 text-sm">{{ workshop.description }}</p>
                </div>
                
                <div>
                  <h4 class="font-semibold text-gray-700 text-sm mb-1">Skills Learned:</h4>
                  <div class="flex flex-wrap gap-1.5 mt-2">
                    <span 
                      v-for="skill in workshop.skills"
                      :key="skill"
                      class="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
      
      <!-- Desktop Grid -->
      <div class="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="workshop in workshops"
          :key="workshop.title"
          class="card card-hover group"
        >
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mr-4">
              <i :class="['fas', workshop.icon, 'text-white text-lg']"></i>
            </div>
            <div>
              <h3 class="font-bold text-gray-800">{{ workshop.title }}</h3>
              <p class="text-gray-600 text-sm">{{ workshop.date }}</p>
            </div>
          </div>
          
          <div class="mb-4">
            <h4 class="font-semibold text-gray-700 text-sm mb-1">Facilitator:</h4>
            <p class="text-gray-600">{{ workshop.facilitator }}</p>
          </div>
          
          <p class="text-gray-700 text-sm mb-4">{{ workshop.description }}</p>
          
          <div>
            <h4 class="font-semibold text-gray-700 text-sm mb-2">Skills Learned:</h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="skill in workshop.skills"
                :key="skill"
                class="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm hover:bg-blue-100 transition-colors"
              >
                {{ skill }}
              </span>
            </div>
          </div>
          
          <!-- Action Button -->
          <button
            @click="viewWorkshopDetails(workshop)"
            class="mt-4 w-full py-2.5 border-2 border-gray-200 text-gray-600 rounded-lg font-medium hover:border-blue-500 hover:text-blue-600 transition-colors text-sm flex items-center justify-center group-hover:border-blue-500 group-hover:text-blue-600"
          >
            <i class="fas fa-info-circle mr-2"></i>
            View Details
          </button>
        </div>
      </div>
      
      <!-- Soft Skills Section -->
      <div class="mt-12 md:mt-16">
        <h3 class="text-2xl font-bold text-center mb-8 text-gray-800 flex items-center justify-center">
          <i class="fas fa-user-check mr-3 text-green-600"></i>
          Soft Skills Development
        </h3>
        
        <!-- Mobile Soft Skills Carousel -->
        <div class="md:hidden">
          <div class="relative">
            <!-- Carousel -->
            <div class="overflow-hidden">
              <div 
                class="flex transition-transform duration-300 ease-out"
                :style="{ transform: `translateX(-${softSkillsSlide * 100}%)` }"
              >
                <div 
                  v-for="skill in softSkills"
                  :key="skill.name"
                  class="w-full flex-shrink-0 px-2"
                >
                  <div class="bg-white rounded-xl shadow-lg p-6 text-center">
                    <div class="relative inline-block mb-4">
                      <div class="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center mx-auto">
                        <span class="text-white font-bold text-xl">{{ skill.level }}%</span>
                      </div>
                    </div>
                    <h4 class="font-bold text-gray-800 text-lg">{{ skill.name }}</h4>
                    <p class="text-gray-600 text-sm mt-2">{{ skill.description }}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Navigation Dots -->
            <div class="flex justify-center mt-6 space-x-2">
              <button
                v-for="(_, index) in softSkills"
                :key="index"
                @click="softSkillsSlide = index"
                class="w-2.5 h-2.5 rounded-full transition-all duration-300"
                :class="softSkillsSlide === index ? 'bg-green-600 w-8' : 'bg-gray-300'"
              ></button>
            </div>
            
            <!-- Navigation Arrows -->
            <button
              @click="prevSoftSkillsSlide"
              class="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-green-600 transition-colors"
              :disabled="softSkillsSlide === 0"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            <button
              @click="nextSoftSkillsSlide"
              class="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-green-600 transition-colors"
              :disabled="softSkillsSlide === softSkills.length - 1"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
        
        <!-- Desktop Soft Skills Grid -->
        <div class="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="skill in softSkills"
            :key="skill.name"
            class="bg-gray-50 rounded-xl p-6 text-center card-hover"
          >
            <div class="relative inline-block mb-4">
              <div class="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center mx-auto">
                <span class="text-white font-bold text-lg">{{ skill.level }}%</span>
              </div>
            </div>
            <h4 class="font-bold text-gray-800">{{ skill.name }}</h4>
            <p class="text-gray-600 text-sm mt-2">{{ skill.description }}</p>
          </div>
        </div>
      </div>
      
      <!-- Certifications -->
      <div class="mt-12 md:mt-16">
        <h3 class="text-2xl font-bold text-center mb-8 text-gray-800 flex items-center justify-center">
          <i class="fas fa-award mr-3 text-yellow-500"></i>
          Certifications & Achievements
        </h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="cert in certifications"
            :key="cert.name"
            class="bg-white border border-gray-200 rounded-xl p-6 card-hover"
          >
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center mr-4">
                <i class="fas fa-certificate text-white"></i>
              </div>
              <div>
                <h4 class="font-bold text-gray-800">{{ cert.name }}</h4>
                <p class="text-gray-600 text-sm">{{ cert.issuer }}</p>
              </div>
            </div>
            <p class="text-gray-700 text-sm mb-4">{{ cert.description }}</p>
            <div class="text-sm text-gray-500">
              <i class="fas fa-calendar-alt mr-2"></i>
              {{ cert.date }}
            </div>
          </div>
        </div>
      </div>
      
      <!-- Workshop Details Modal -->
      <transition name="modal">
        <div 
          v-if="selectedWorkshop"
          class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          @click="selectedWorkshop = null"
        >
          <div 
            class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            @click.stop
          >
            <!-- Modal Content -->
            <div class="p-6">
              <!-- Close Button -->
              <div class="flex justify-end mb-4">
                <button
                  @click="selectedWorkshop = null"
                  class="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
                >
                  <i class="fas fa-times text-xl text-gray-600"></i>
                </button>
              </div>
              
              <!-- Workshop Details -->
              <div>
                <!-- Header -->
                <div class="flex items-center mb-6">
                  <div class="w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mr-4">
                    <i :class="['fas', selectedWorkshop.icon, 'text-white text-2xl']"></i>
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-800">{{ selectedWorkshop.title }}</h3>
                    <p class="text-gray-600">{{ selectedWorkshop.date }}</p>
                  </div>
                </div>
                
                <!-- Facilitator -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-2">Facilitator</h4>
                  <p class="text-gray-700">{{ selectedWorkshop.facilitator }}</p>
                </div>
                
                <!-- Description -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-2">Workshop Description</h4>
                  <p class="text-gray-700">{{ selectedWorkshop.description }}</p>
                </div>
                
                <!-- Skills Learned -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-3">Skills Learned</h4>
                  <div class="flex flex-wrap gap-2">
                    <span 
                      v-for="skill in selectedWorkshop.skills"
                      :key="skill"
                      class="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
                
                <!-- Key Takeaways -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-3">Key Takeaways</h4>
                  <ul class="space-y-2">
                    <li 
                      v-for="(takeaway, index) in selectedWorkshop.keyTakeaways || []"
                      :key="index"
                      class="flex items-start text-gray-700"
                    >
                      <i class="fas fa-check-circle text-green-500 mt-1 mr-3 flex-shrink-0"></i>
                      <span>{{ takeaway }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Workshops',
  props: {
    workshops: {
      type: Array,
      required: true
    },
    softSkills: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      openWorkshops: {},
      softSkillsSlide: 0,
      selectedWorkshop: null,
      certifications: [
        {
          name: 'Web Development Certification',
          issuer: 'Passerelles Numériques Cambodia',
          date: 'Expected 2025',
          description: 'Full-stack web development with modern technologies'
        },
        {
          name: 'Project Management',
          issuer: 'Workshop Certification',
          date: 'February 2025',
          description: 'Agile methodologies and project planning'
        },
        {
          name: 'UX/UI Design Principles',
          issuer: 'Industry Workshop',
          date: 'March 2025',
          description: 'User-centered design and prototyping'
        }
      ]
    }
  },
  mounted() {
    // Initialize first workshop as open on mobile
    if (this.workshops.length > 0 && window.innerWidth < 768) {
      this.openWorkshops[this.workshops[0].title] = true
    }
  },
  methods: {
    toggleWorkshopAccordion(title) {
      this.openWorkshops[title] = !this.openWorkshops[title]
    },
    
    nextSoftSkillsSlide() {
      if (this.softSkillsSlide < this.softSkills.length - 1) {
        this.softSkillsSlide++
      } else {
        this.softSkillsSlide = 0
      }
    },
    
    prevSoftSkillsSlide() {
      if (this.softSkillsSlide > 0) {
        this.softSkillsSlide--
      } else {
        this.softSkillsSlide = this.softSkills.length - 1
      }
    },
    
    viewWorkshopDetails(workshop) {
      this.selectedWorkshop = {
        ...workshop,
        keyTakeaways: this.getKeyTakeaways(workshop.title)
      }
    },
    
    getKeyTakeaways(title) {
      const takeawayMap = {
        'Product Owner Workshop': [
          'Understanding of Product Owner responsibilities',
          'Backlog management and prioritization',
          'Stakeholder communication strategies',
          'Agile project delivery'
        ],
        'UX/UI Design Workshop': [
          'User-centered design principles',
          'Wireframing and prototyping techniques',
          'Design thinking methodology',
          'Usability testing basics'
        ],
        'Data Analytics Workshop': [
          'Data preparation and cleaning techniques',
          'Data visualization best practices',
          'Insight extraction from raw data',
          'Power BI dashboard creation'
        ],
        'Project Management Workshop': [
          'Agile methodology implementation',
          'Team collaboration strategies',
          'Project planning and estimation',
          'Risk management techniques'
        ]
      }
      
      return takeawayMap[title] || [
        'Practical hands-on experience',
        'Industry best practices',
        'Networking opportunities',
        'Skill development'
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

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.95);
}
</style>