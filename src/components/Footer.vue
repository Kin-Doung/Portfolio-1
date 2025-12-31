<template>
  <footer class="bg-gray-950 text-gray-400 py-8 md:py-12">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row justify-between items-center">
        <!-- Left Section: Copyright & Info -->
        <div class="mb-6 md:mb-0 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start mb-3">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <span class="text-white font-bold">KD</span>
            </div>
            <div>
              <h3 class="text-white font-bold text-lg">Kin Doung</h3>
              <p class="text-sm">Full Stack Developer</p>
            </div>
          </div>
          <p class="text-sm">&copy; {{ currentYear }} Kin Doung. All rights reserved.</p>
          <p class="text-sm mt-1">BP 511, Phum Tropeang Chhuk, Phnom Penh, Cambodia</p>
        </div>
        
        <!-- Middle Section: Quick Links -->
        <div class="mb-6 md:mb-0">
          <h4 class="text-white font-semibold mb-3 text-center">Quick Links</h4>
          <div class="flex flex-wrap justify-center gap-4">
            <a 
              v-for="link in quickLinks"
              :key="link.label"
              :href="link.url"
              class="text-gray-400 hover:text-white transition-colors text-sm"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
        
        <!-- Right Section: Social & Back to Top -->
        <div class="text-center">
          <!-- Social Links -->
          <div class="flex justify-center space-x-4 mb-4">
            <a 
              :href="personalInfo.github"
              target="_blank"
              class="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors group"
              title="GitHub"
            >
              <i class="fab fa-github text-lg group-hover:text-white"></i>
            </a>
            <a 
              :href="personalInfo.linkedin"
              target="_blank"
              class="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors group"
              title="LinkedIn"
            >
              <i class="fab fa-linkedin-in text-lg group-hover:text-white"></i>
            </a>
            <a 
              :href="'mailto:' + personalInfo.email"
              class="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors group"
              title="Email"
            >
              <i class="fas fa-envelope text-lg group-hover:text-white"></i>
            </a>
          </div>
          
          <!-- Back to Top -->
          <button
            @click="scrollToTop"
            class="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors text-sm"
          >
            <i class="fas fa-arrow-up mr-2"></i>
            Back to Top
          </button>
        </div>
      </div>
      
      <!-- Divider -->
      <div class="mt-8 pt-6 border-t border-gray-800">
        <div class="flex flex-col md:flex-row justify-between items-center">
          <!-- Built with -->
          <div class="mb-4 md:mb-0 flex items-center justify-center">
            <span class="text-sm mr-2">Built with</span>
            <div class="flex items-center space-x-2">
              <div class="flex items-center">
                <i class="fab fa-vuejs text-green-500 mr-1"></i>
                <span class="text-white text-sm">Vue.js</span>
              </div>
              <span class="text-gray-600">•</span>
              <div class="flex items-center">
                <i class="fab fa-css3-alt text-blue-500 mr-1"></i>
                <span class="text-white text-sm">Tailwind CSS</span>
              </div>
            </div>
          </div>
          
          <!-- Contact Info -->
          <div class="text-center md:text-right">
            <div class="flex flex-col sm:flex-row items-center justify-center md:justify-end space-y-2 sm:space-y-0 sm:space-x-4">
              <a 
                :href="'tel:' + personalInfo.phone"
                class="text-sm hover:text-white transition-colors"
              >
                <i class="fas fa-phone mr-2"></i>
                {{ personalInfo.phone }}
              </a>
              <a 
                :href="'mailto:' + personalInfo.email"
                class="text-sm hover:text-white transition-colors"
              >
                <i class="fas fa-envelope mr-2"></i>
                {{ personalInfo.email }}
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Mobile Bottom Navigation -->
      <div class="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 z-40">
        <div class="flex justify-around py-3">
          <a
            v-for="item in mobileNavItems"
            :key="item.label"
            :href="item.url"
            class="flex flex-col items-center"
            :class="item.active ? 'text-blue-400' : 'text-gray-400'"
          >
            <i :class="['fas', item.icon, 'text-lg mb-1']"></i>
            <span class="text-xs">{{ item.label }}</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  props: {
    personalInfo: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      quickLinks: [
        { label: 'Home', url: '#home' },
        { label: 'Skills', url: '#skills' },
        { label: 'Projects', url: '#projects' },
        { label: 'Education', url: '#education' },
        { label: 'Experience', url: '#experience' },
        { label: 'Contact', url: '#contact' }
      ],
      mobileNavItems: [
        { label: 'Home', url: '#home', icon: 'fa-home' },
        { label: 'Skills', url: '#skills', icon: 'fa-code' },
        { label: 'Projects', url: '#projects', icon: 'fa-briefcase' },
        { label: 'Contact', url: '#contact', icon: 'fa-envelope' }
      ]
    }
  },
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  },
  methods: {
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }
}
</script>

<style scoped>
footer {
  padding-bottom: calc(4rem + 56px); /* Extra padding for mobile bottom nav */
}

@media (min-width: 768px) {
  footer {
    padding-bottom: 3rem;
  }
}
</style>