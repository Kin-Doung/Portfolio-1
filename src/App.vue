<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <Navigation 
      :nav-items="navItems" 
      :active-section="activeSection"
      @set-active="setActiveSection"
    />
    
    <main>
      <Home 
        :personal-info="personalInfo"
        :technical-skills="technicalSkills"
        :education="education"
        :projects="projects"
        :workshops="workshops"
        :soft-skills="softSkills"
        :references="references"
        :development-tools="developmentTools"
        :languages="languages"
        :interests="interests"
        :additional-experience="additionalExperience"
        :visited-companies="visitedCompanies"
      />
    </main>
    
    <Footer :personal-info="personalInfo" />
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import Navigation from './components/Navigation.vue'
import Home from './views/Home.vue'
import Footer from './components/Footer.vue'
import { 
  navItems, 
  personalInfo, 
  technicalSkills, 
  education, 
  projects, 
  workshops, 
  softSkills, 
  references,
  developmentTools,
  languages,
  interests,
  additionalExperience,
  visitedCompanies
} from './data'

export default {
  name: 'App',
  components: {
    Navigation,
    Home,
    Footer
  },
  setup() {
    const activeSection = ref('home')
    
    const setActiveSection = (section) => {
      activeSection.value = section
    }
    
    onMounted(() => {
      // Scroll spy for navigation highlighting
      const sections = document.querySelectorAll('section[id]')
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              activeSection.value = entry.target.id
            }
          })
        },
        { threshold: 0.5 }
      )
      
      sections.forEach(section => observer.observe(section))
    })
    
    return {
      navItems,
      personalInfo,
      technicalSkills,
      education,
      projects,
      workshops,
      softSkills,
      references,
      developmentTools,
      languages,
      interests,
      additionalExperience,
      visitedCompanies,
      activeSection,
      setActiveSection
    }
  }
}
</script>