import React from 'react'
import FullScreenVideo from './Home/Home'
import Features from './Home/Feature'
import VideoPage from './Home/Thirdpage'
import Specifications from './Home/Specification'
import Comparison from './Home/Secondata'
import InstitutionalSolution from './Home/Intitutional'
import LatestInsights from './Readmorecard'
import WarrantyFooterExact from './Warrenty'

function App() {
  return (
    // <div>App</div>

    <div>  
      <FullScreenVideo/>
      <Features/>
      <VideoPage/>
      <Specifications/>
      <Comparison/>
      <InstitutionalSolution/>
      <LatestInsights/>
      <WarrantyFooterExact/>
    </div>
  )
}

export default App