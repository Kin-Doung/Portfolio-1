<template>
  <section id="skills" class="py-16 bg-white">
    <div class="container px-4 mx-auto">
      <h2 class="section-title">Technical Skills</h2>
      
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <!-- Frontend Skills -->
        <div class="card card-hover">
          <div class="flex items-center mb-6">
            <div class="flex items-center justify-center w-12 h-12 mr-4 bg-blue-100 rounded-lg">
              <i class="text-xl text-blue-600 fas fa-code"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800">Frontend</h3>
          </div>
          
          <div class="space-y-5">
            <div v-for="skill in technicalSkills.frontend" :key="skill.name">
              <div class="flex justify-between mb-2">
                <span class="font-semibold text-gray-700">{{ skill.name }}</span>
                <span class="font-bold text-blue-600">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div 
                  class="bg-blue-500 skill-progress" 
                  :style="{ width: skill.level + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Backend Skills -->
        <div class="card card-hover">
          <div class="flex items-center mb-6">
            <div class="flex items-center justify-center w-12 h-12 mr-4 bg-green-100 rounded-lg">
              <i class="text-xl text-green-600 fas fa-server"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800">Backend</h3>
          </div>
          
          <div class="space-y-5">
            <div v-for="skill in technicalSkills.backend" :key="skill.name">
              <div class="flex justify-between mb-2">
                <span class="font-semibold text-gray-700">{{ skill.name }}</span>
                <span class="font-bold text-green-600">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div 
                  class="bg-green-500 skill-progress" 
                  :style="{ width: skill.level + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Tools & Others -->
        <div class="card card-hover">
          <div class="flex items-center mb-6">
            <div class="flex items-center justify-center w-12 h-12 mr-4 bg-purple-100 rounded-lg">
              <i class="text-xl text-purple-600 fas fa-tools"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-800">Tools & Others</h3>
          </div>
          
          <div class="space-y-5">
            <div v-for="skill in technicalSkills.tools" :key="skill.name">
              <div class="flex justify-between mb-2">
                <span class="font-semibold text-gray-700">{{ skill.name }}</span>
                <span class="font-bold text-purple-600">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div 
                  class="bg-purple-500 skill-progress" 
                  :style="{ width: skill.level + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Development Tools -->
      <div class="mt-16">
        <h3 class="mb-8 text-2xl font-bold text-center text-gray-800">Development Tools</h3>
        <div class="flex flex-wrap justify-center gap-3">
          <span 
            v-for="tool in developmentTools"
            :key="tool"
            class="transition-colors tech-tag hover:bg-blue-100 hover:text-blue-700"
          >
            <i class="mr-1 text-green-500 fas fa-check-circle"></i>
            {{ tool }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Skills',
  props: {
    technicalSkills: {
      type: Object,
      required: true
    },
    developmentTools: {
      type: Array,
      required: true
    }
  }
}
</script>