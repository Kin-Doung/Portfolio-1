<template>
  <section id="projects" class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">Projects</h2>
      
      <div class="grid md:grid-cols-2 gap-8">
        <div 
          v-for="project in projects"
          :key="project.name"
          class="card card-hover group"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center">
              <div class="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-4">
                <i :class="['fas', project.icon, 'text-blue-600 text-lg']"></i>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800">{{ project.name }}</h3>
                <p class="text-gray-600 text-sm">{{ project.date }}</p>
              </div>
            </div>
          </div>
          
          <p class="text-gray-700 mb-4">{{ project.description }}</p>
          
          <div class="mb-4">
            <span class="font-semibold text-gray-800">Role:</span>
            <span class="ml-2 text-blue-600 font-medium">{{ project.role }}</span>
          </div>
          
          <div class="mb-6">
            <h4 class="font-semibold text-gray-800 mb-2">Technologies Used:</h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tech in project.tech"
                :key="tech"
                class="tech-tag"
              >
                {{ tech }}
              </span>
            </div>
          </div>
          
          <div class="mb-6">
            <h4 class="font-semibold text-gray-800 mb-2">Development Tools:</h4>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tool in project.tools"
                :key="tool"
                class="tech-tag bg-gray-50"
              >
                <i class="fas fa-wrench text-gray-500 mr-1"></i>
                {{ tool }}
              </span>
            </div>
          </div>
          
          <a 
            v-if="project.repo"
            :href="project.repo"
            target="_blank"
            class="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            <i class="fab fa-github mr-2"></i>
            View Repository
            <i class="fas fa-arrow-right ml-2 transition-transform group-hover:translate-x-1"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Projects',
  props: {
    projects: {
      type: Array,
      required: true
    }
  }
}
</script>