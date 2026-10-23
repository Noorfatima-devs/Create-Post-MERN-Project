import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CreatePosts from './pages/CreatePosts'
import Feed from './pages/feed'

const App = () => {
  return (
   <Router>
    <Routes>
      <Route path='/create-posts' element={<CreatePosts />} />
      <Route path='/feed' element={<Feed />} />
    </Routes>
    </Router>
    )
  }
export default App