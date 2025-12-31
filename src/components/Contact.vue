<template>
  <section id="contact" class="py-12 text-white bg-gray-900 md:py-16">
    <div class="container px-4 mx-auto">
      <h2 class="text-white section-title ">Get In Touch</h2>
      
      <div class="grid gap-8 lg:grid-cols-3">
        <!-- Contact Information -->
        <div class="space-y-8">
          <div class="p-6 bg-gray-800 rounded-xl">
            <h3 class="flex items-center mb-6 text-xl font-bold">
              <i class="mr-3 text-blue-400 fas fa-address-card"></i>
              Contact Details
            </h3>
            
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-blue-900/50">
                  <i class="text-blue-400 fas fa-phone"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Phone</h4>
                  <a :href="'tel:' + personalInfo.phone" class="text-blue-300 transition-colors hover:text-white">
                    {{ personalInfo.phone }}
                  </a>
                </div>
              </div>
              
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-blue-900/50">
                  <i class="text-blue-400 fas fa-envelope"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Email</h4>
                  <a :href="'mailto:' + personalInfo.email" class="text-blue-300 break-all transition-colors hover:text-white">
                    {{ personalInfo.email }}
                  </a>
                </div>
              </div>
              
              <div class="flex items-start space-x-4">
                <div class="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg bg-blue-900/50">
                  <i class="text-blue-400 fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h4 class="mb-1 font-semibold">Location</h4>
                  <p class="text-blue-300">{{ personalInfo.address }}</p>
                </div>
              </div>
            </div>
            
            <!-- Social Links -->
            <div class="pt-6 mt-8 border-t border-gray-700">
              <h4 class="mb-4 font-semibold">Connect with me</h4>
              <div class="flex space-x-4">
                <a 
                  :href="personalInfo.github"
                  target="_blank"
                  class="flex items-center justify-center w-12 h-12 transition-colors bg-gray-700 rounded-full hover:bg-gray-600"
                >
                  <i class="text-xl fab fa-github"></i>
                </a>
                <a 
                  :href="personalInfo.linkedin"
                  target="_blank"
                  class="flex items-center justify-center w-12 h-12 transition-colors bg-gray-700 rounded-full hover:bg-blue-700"
                >
                  <i class="text-xl fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <!-- References -->
        <div class="space-y-8">
          <div class="p-6 bg-gray-800 rounded-xl">
            <h3 class="flex items-center mb-6 text-xl font-bold">
              <i class="mr-3 text-green-400 fas fa-user-friends"></i>
              References
            </h3>
            
            <div class="space-y-6">
              <div 
                v-for="ref in references"
                :key="ref.name"
                class="p-4 rounded-lg bg-gray-900/50"
              >
                <div class="flex items-start mb-3">
                  <div class="flex items-center justify-center flex-shrink-0 w-10 h-10 mr-3 rounded-lg bg-green-900/50">
                    <i class="text-green-400 fas fa-user-tie"></i>
                  </div>
                  <div>
                    <h4 class="font-bold">{{ ref.name }}</h4>
                    <p class="text-sm text-gray-300">{{ ref.position }}</p>
                  </div>
                </div>
                
                <div class="space-y-2 pl-13">
                  <div class="flex items-center text-sm">
                    <i class="mr-2 text-gray-400 fas fa-phone"></i>
                    <span class="text-gray-300">{{ ref.phone }}</span>
                  </div>
                  <div class="flex items-center text-sm">
                    <i class="mr-2 text-gray-400 fas fa-envelope"></i>
                    <span class="text-gray-300 break-all">{{ ref.email }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Quick Message Form -->
        <div class="space-y-8">
          <div class="p-6 bg-gray-800 rounded-xl">
            <h3 class="flex items-center mb-6 text-xl font-bold">
              <i class="mr-3 text-purple-400 fas fa-paper-plane"></i>
              Quick Message
            </h3>
            
            <form @submit.prevent="sendMessage" class="space-y-4">
              <div>
                <label class="block mb-2 text-sm font-medium">Your Name</label>
                <input 
                  type="text" 
                  v-model="message.name"
                  required
                  class="w-full px-4 py-3 transition-colors bg-gray-900 border border-gray-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your name"
                >
              </div>
              
              <div>
                <label class="block mb-2 text-sm font-medium">Your Email</label>
                <input 
                  type="email" 
                  v-model="message.email"
                  required
                  class="w-full px-4 py-3 transition-colors bg-gray-900 border border-gray-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                >
              </div>
              
              <div>
                <label class="block mb-2 text-sm font-medium">Message</label>
                <textarea 
                  v-model="message.content"
                  required
                  rows="4"
                  class="w-full px-4 py-3 transition-colors bg-gray-900 border border-gray-700 rounded-lg outline-none resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your message"
                ></textarea>
              </div>
              
              <button
                type="submit"
                class="w-full px-6 py-3 font-semibold text-white transition-all duration-300 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                :disabled="sending"
              >
                <span v-if="!sending" class="flex items-center justify-center">
                  <i class="mr-2 fas fa-paper-plane"></i>
                  Send Message
                </span>
                <span v-else class="flex items-center justify-center">
                  <i class="mr-2 fas fa-spinner fa-spin"></i>
                  Sending...
                </span>
              </button>
              
              <div v-if="messageSent" class="p-3 mt-4 border border-green-700 rounded-lg bg-green-900/50 animate-fade-in">
                <p class="flex items-center justify-center text-center text-green-300">
                  <i class="mr-2 fas fa-check-circle"></i>
                  Message sent successfully!
                </p>
              </div>
            </form>
          </div>
          
          <!-- Interests -->
          <div class="p-6 bg-gray-800 rounded-xl">
            <h3 class="flex items-center mb-4 text-xl font-bold">
              <i class="mr-3 text-pink-400 fas fa-heart"></i>
              Interests
            </h3>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="interest in interests"
                :key="interest"
                class="px-3 py-1.5 bg-gray-700 text-gray-300 rounded-full text-sm hover:bg-gray-600 transition-colors"
              >
                {{ interest }}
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
  name: 'Contact',
  props: {
    personalInfo: {
      type: Object,
      required: true
    },
    references: {
      type: Array,
      required: true
    },
    interests: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      message: {
        name: '',
        email: '',
        content: ''
      },
      sending: false,
      messageSent: false
    }
  },
  methods: {
    sendMessage() {
      this.sending = true
      
      // Simulate API call
      setTimeout(() => {
        console.log('Message sent:', this.message)
        
        this.sending = false
        this.messageSent = true
        
        // Reset form
        this.message = {
          name: '',
          email: '',
          content: ''
        }
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.messageSent = false
        }, 5000)
      }, 1500)
    }
  }
}
</script>

<style scoped>
.section-title {
  @apply text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 relative;
}

.section-title::after {
  content: '';
  @apply absolute left-1/2 transform -translate-x-1/2 -bottom-2 w-20 h-1 bg-blue-500 rounded-full;
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>