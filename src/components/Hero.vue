<template>
  <section id="home" class="pt-20 pb-16 text-white gradient-bg">
    <div class="container px-4 mx-auto">
      <div class="flex flex-col items-center justify-between gap-12 lg:flex-row">
        <!-- Left Content -->
        <div class="lg:w-1/2">
          <div class="flex flex-col items-center mb-8 lg:items-start lg:flex-row lg:mb-6">
            <!-- Profile Image -->
            <div class="relative mb-6 lg:mb-0 lg:mr-8">
              <div class="relative w-40 h-40 overflow-hidden border-4 rounded-full shadow-2xl border-white/30">
                <img 
                  :src="avatarImage"
                  :alt="personalInfo.name + ' Profile Picture'"
                  class="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                >
              </div>
              <!-- Online Status Indicator -->
              <div class="absolute w-5 h-5 bg-green-500 border-2 border-white rounded-full bottom-4 right-4 animate-pulse"></div>
            </div>
            
            <!-- Name and Title -->
            <div>
              <h1 class="mb-2 text-4xl font-bold text-center md:text-5xl lg:text-left">{{ personalInfo.name }}</h1>
              <span class="inline-block px-4 py-1 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                {{ personalInfo.title }}
              </span>
              <!-- Social Links -->
              <div class="flex justify-center gap-4 mt-4 lg:justify-start">
                <a 
                  :href="personalInfo.github"
                  target="_blank"
                  class="flex items-center justify-center w-10 h-10 text-white transition-all duration-300 rounded-full bg-white/10 hover:bg-white/20 hover:scale-110"
                  title="GitHub"
                >
                  <i class="text-xl fab fa-github"></i>
                </a>
                <a 
                  :href="personalInfo.linkedin"
                  target="_blank"
                  class="flex items-center justify-center w-10 h-10 text-white transition-all duration-300 rounded-full bg-white/10 hover:bg-white/20 hover:scale-110"
                  title="LinkedIn"
                >
                  <i class="text-xl fab fa-linkedin-in"></i>
                </a>
                <a 
                  :href="personalInfo.facebook"
                  target="_blank"
                  class="flex items-center justify-center w-10 h-10 text-white transition-all duration-300 rounded-full bg-white/10 hover:bg-white/20 hover:scale-110"
                  title="Facebook"
                >
                  <i class="text-xl fab fa-facebook-f"></i>
                </a>
              </div>
            </div>
          </div>
          
          <p class="mb-6 text-xl text-center text-blue-100 lg:text-left">
            {{ personalInfo.tagline }}
          </p>
          <p class="mb-8 text-gray-200">
            {{ personalInfo.profile }}
          </p>
          
          <div class="flex flex-wrap gap-4">
            <a 
              href="#contact"
              class="text-blue-600 bg-white btn-primary hover:bg-blue-50"
            >
              <i class="mr-2 fas fa-envelope"></i>
              Contact Me
            </a>
            <a 
              :href="personalInfo.resume"
              target="_blank"
              class="text-white border-white btn-secondary hover:bg-white/10"
            >
              <i class="mr-2 fas fa-file-download"></i>
              Download CV
            </a>
            <a 
              href="#projects"
              class="text-white border-white btn-secondary hover:bg-white/10"
            >
              <i class="mr-2 fas fa-code"></i>
              View Projects
            </a>
          </div>
        </div>
        
        <!-- Right Content - Contact Card -->
        <div class="lg:w-2/5">
          <div class="p-8 shadow-2xl bg-white/10 backdrop-blur-sm rounded-2xl">
            <h3 class="mb-6 text-2xl font-bold text-center">Contact Information</h3>
            
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
                  <i class="text-lg text-white fas fa-phone"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Phone</h4>
                  <a :href="'tel:' + personalInfo.phone" class="text-blue-100 transition-colors hover:text-white">
                    {{ personalInfo.phone }}
                  </a>
                </div>
              </div>
              
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
                  <i class="text-lg text-white fas fa-envelope"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Email</h4>
                  <a :href="'mailto:' + personalInfo.email" class="text-blue-100 break-all transition-colors hover:text-white">
                    {{ personalInfo.email }}
                  </a>
                </div>
              </div>
              
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
                  <i class="text-lg text-white fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Location</h4>
                  <p class="text-blue-100">{{ personalInfo.address }}</p>
                </div>
              </div>
            </div>
            
            <!-- Skills Preview -->
            <div class="pt-6 mt-8 border-t border-white/20">
              <h4 class="mb-3 font-semibold">Core Skills</h4>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="skill in skills"
                  :key="skill"
                  class="px-3 py-1.5 text-sm rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
            
            <!-- Languages -->
            <div class="pt-6 mt-6 border-t border-white/20">
              <h4 class="mb-3 font-semibold">Languages</h4>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="lang in languages"
                  :key="lang.name"
                  class="px-3 py-1.5 text-sm rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  {{ lang.name }} <span class="text-xs text-blue-300">({{ lang.level }})</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
// Import the profile image from your assets
import profileImage from '../assets/images/profile.png';

export default {
  name: 'Hero',
  props: {
    personalInfo: {
      type: Object,
      default: () => ({
        name: 'Kin Doung',
        title: 'Full Stack Developer',
        tagline: 'Passionate developer specializing in modern web technologies and creating impactful solutions',
        profile: 'I am a dedicated full-stack developer with experience in building modern web applications. I enjoy solving complex problems and creating user-friendly interfaces.',
        phone: '+855 12 345 678',
        email: 'kin.doung@example.com',
        address: 'Phnom Penh, Cambodia',
        github: 'https://github.com/Kin-Doung',
        linkedin: 'https://linkedin.com/in/kin-doung',
        facebook: 'https://facebook.com/kin.doung',
        resume: '/resume.pdf'
      })
    },
    languages: {
      type: Array,
      default: () => [
        { name: 'English', level: 'Fluent' },
        { name: 'Khmer', level: 'Native' },
        { name: 'French', level: 'Basic' }
      ]
    },
    skills: {
      type: Array,
      default: () => [
        'Vue.js', 'JavaScript', 'HTML/CSS', 'Git', 
        'PHP', 'MySQL', 'Firebase', 'REST APIs'
      ]
    }
  },
  computed: {
    // Use computed property for the avatar image
    avatarImage() {
      // Return the imported image or a fallback
      return profileImage || 'https://via.placeholder.com/400x400/667eea/ffffff?text=Profile';
    }
  }
}
</script>

<style scoped>
.gradient-bg {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.btn-primary {
  @apply px-6 py-3 font-semibold rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg;
}

.btn-secondary {
  @apply px-6 py-3 font-semibold border rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg;
}

/* Floating animation for profile picture */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.relative:hover {
  animation: float 3s ease-in-out infinite;
}
</style>