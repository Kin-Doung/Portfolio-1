<template>
  <nav class="fixed w-full bg-white/95 backdrop-blur-sm shadow-lg z-50">
    <div class="container mx-auto px-4 py-3">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-lg">KD</span>
          </div>
          <span class="text-xl font-bold text-gray-800 hidden sm:block">Kin Doung</span>
        </div>
        
        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-1">
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="'#' + item.id"
            @click="scrollToSection(item.id)"
            class="flex items-center space-x-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
            :class="activeSection === item.id ? 'text-blue-600 bg-blue-50' : 'text-gray-700'"
          >
            <i :class="['fas', item.icon, 'text-sm']"></i>
            <span>{{ item.label }}</span>
          </a>
        </div>
        
        <!-- Mobile Menu Button with Animated Hamburger Icon -->
        <button
          @click="toggleMobileMenu"
          class="md:hidden p-3 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          :class="mobileMenuOpen ? 'text-blue-600 bg-blue-50' : 'text-gray-700'"
          aria-label="Toggle navigation menu"
        >
          <div class="w-6 h-6 relative flex items-center justify-center">
            <!-- Animated Hamburger Icon -->
            <div class="w-5 h-4 flex flex-col justify-between">
              <span 
                class="block w-full h-0.5 rounded-full transition-all duration-300"
                :class="mobileMenuOpen ? 'rotate-45 translate-y-1.5 bg-blue-600' : 'bg-gray-700'"
              ></span>
              <span 
                class="block w-full h-0.5 rounded-full transition-all duration-300"
                :class="mobileMenuOpen ? 'opacity-0 bg-blue-600' : 'bg-gray-700'"
              ></span>
              <span 
                class="block w-full h-0.5 rounded-full transition-all duration-300"
                :class="mobileMenuOpen ? '-rotate-45 -translate-y-1.5 bg-blue-600' : 'bg-gray-700'"
              ></span>
            </div>
          </div>
        </button>
      </div>
      
      <!-- Mobile Menu -->
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="transform opacity-0 -translate-y-4"
        enter-to-class="transform opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="transform opacity-100 translate-y-0"
        leave-to-class="transform opacity-0 -translate-y-4"
      >
        <div
          v-if="mobileMenuOpen"
          class="md:hidden mt-4 bg-white rounded-xl shadow-2xl p-4 border border-gray-100"
        >
          <div class="space-y-1">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="'#' + item.id"
              @click="handleMobileNavClick(item.id)"
              class="flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-left transition-all duration-300 hover:bg-blue-50 group"
              :class="activeSection === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
            >
              <div class="w-10 h-10 rounded-lg flex items-center justify-center"
                   :class="activeSection === item.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'">
                <i :class="['fas', item.icon]"></i>
              </div>
              <div>
                <span class="font-medium block">{{ item.label }}</span>
                <span class="text-xs text-gray-500">Go to section</span>
              </div>
              <i class="fas fa-chevron-right ml-auto text-gray-400 group-hover:text-blue-600"></i>
            </a>
          </div>
          
          <!-- Mobile Contact Info -->
          <div class="mt-6 pt-4 border-t border-gray-200">
            <div class="flex items-center space-x-3 px-2 py-2">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <i class="fas fa-phone text-blue-600"></i>
              </div>
              <a :href="'tel:' + personalInfo.phone" class="text-gray-700 hover:text-blue-600">
                {{ personalInfo.phone }}
              </a>
            </div>
            <div class="flex items-center space-x-3 px-2 py-2">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <i class="fas fa-envelope text-blue-600"></i>
              </div>
              <a :href="'mailto:' + personalInfo.email" class="text-gray-700 hover:text-blue-600 text-sm">
                {{ personalInfo.email }}
              </a>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',
  props: {
    navItems: {
      type: Array,
      required: true
    },
    activeSection: {
      type: String,
      default: 'home'
    },
    personalInfo: {
      type: Object,
      default: () => ({
        phone: '+855 883 996 258',
        email: 'kin.doung@student.passerellesnumeriques.org'
      })
    }
  },
  emits: ['set-active'],
  data() {
    return {
      mobileMenuOpen: false
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    
    scrollToSection(sectionId) {
      this.$emit('set-active', sectionId)
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    },
    
    handleMobileNavClick(sectionId) {
      this.scrollToSection(sectionId)
      this.mobileMenuOpen = false
    }
  }
}
</script>