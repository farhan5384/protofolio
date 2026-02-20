import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import HomePage from '../pages/Homepage'
import ResearchPage from '../pages/ResearchPage'
import AwardsPage from '../pages/AwardsPage'
import ProjectsPage from '../pages/ProjectsPage'
import BlogPage from '../pages/BlogPage'
import EducationPage from '../pages/EducationPage'
import ExperiencePage from '../pages/ExperiencePage'
import VolunteerPage from '../pages/VolunteerPage'
import SkillsPage from '../pages/SkillsPage'
import UpcyclingPage from '../pages/UpcyclingPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
   
     
    <Router>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/research' element={<ResearchPage/>}/>
        <Route path='/awards' element={<AwardsPage/>}/>
        <Route path='/projects' element={<ProjectsPage/>}/>
        <Route path='/blog' element={<BlogPage/>}/>
        <Route path='/education' element={<EducationPage/>}/>
        <Route path='/experience' element={<ExperiencePage/>}/>
        <Route path='/volunteer' element={<VolunteerPage/>}/>
        <Route path='/skills' element={<SkillsPage/>}/>
        <Route path='/upcycling' element={<UpcyclingPage/>}/>
      </Routes>
    </Router>
  )
}

export default App

