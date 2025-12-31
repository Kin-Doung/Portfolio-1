<template>
  <div class="home">
    <Hero :personal-info="personalInfo" :languages="languages" />
    <Skills :technical-skills="technicalSkills" :development-tools="developmentTools" />
    <Education :education="education" />
    <Projects :projects="projects" />
    <Experience :additional-experience="additionalExperience" :visited-companies="visitedCompanies" />
    <Workshops :workshops="workshops" :soft-skills="softSkills" :interests="interests" />
    <Contact :personal-info="personalInfo" :references="references" />
  </div>
</template>

<script>
import Hero from '../components/Hero.vue'
import Skills from '../components/Skills.vue'
import Education from '../components/Education.vue'
import Projects from '../components/Projects.vue'
import Experience from '../components/Experience.vue'
import Workshops from '../components/Workshops.vue'
import Contact from '../components/Contact.vue'

export default {
  name: 'Home',
  components: {
    Hero,
    Skills,
    Education,
    Projects,
    Experience,
    Workshops,
    Contact
  },
  props: {
    personalInfo: {
      type: Object,
      required: true
    },
    technicalSkills: {
      type: Object,
      required: true
    },
    education: {
      type: Array,
      required: true
    },
    projects: {
      type: Array,
      required: true
    },
    workshops: {
      type: Array,
      required: true
    },
    softSkills: {
      type: Array,
      required: true
    },
    references: {
      type: Array,
      required: true
    },
    developmentTools: {
      type: Array,
      required: true
    },
    languages: {
      type: Array,
      required: true
    },
    interests: {
      type: Array,
      required: true
    },
    additionalExperience: {
      type: Array,
      required: true
    },
    visitedCompanies: {
      type: Array,
      required: true
    }
  }
}
</script>