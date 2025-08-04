import React from 'react';
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import About from './Components/About';
import Blogs from './Components/Blogs';
import Calculator from './Components/Calculator';
import Conversation from './Components/Conversation';
import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Information from './Components/Information';
import Whyfixit from './Components/Whyfixit';
import Pricing from './Components/Pricing';
import Dashboard from './Components/Dashboard';
import Footer from './Components/Footer';
import Brands from './Components/Brands';
import Brandtw from './Components/Brandtw';
import IndiaInsurance from './Components/Information/IndiaInsurance';
import AIrevolution from './Components/Information/AIrevolution';
import AItraining from './Components/Information/AItraining';
import Solutions from './Components/Solutions';
import FeatureSection from './Components/FeatureSection';
import Trusted from './Components/Trusted';

function App() {
  return (
    <>
      <Router>
         
        <Navbar/>
        <Routes>
          <Route path='/home' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/footer' element={<Footer/>} />
          <Route path='/brands' element ={<Brands/>} />
          <Route path='/brandtw' element ={<Brandtw/>} />
          <Route path='/blogs' element={<Blogs/>} />
          <Route path='/calculator' element={<Calculator/>} />
          <Route path='/conversation' element={<Conversation/>} />
          <Route path='/dashboard' element={<Dashboard/>} />
          <Route path='/footer' element={<Footer/>} />
          <Route path='/info' element={<Information/>} />
          <Route path='/pricing' element={<Pricing/>} />
          <Route path='/ind' element={<IndiaInsurance/>} />
          <Route path='/ai' element={<AIrevolution/>} />
          <Route path='/aitrain' element={<AItraining/>} />
          <Route path='/sol' element={<Solutions/>} />
          <Route path='/third' element={<FeatureSection/>} />
          <Route path='/trusted' element={<Trusted/>} />

          <Route path='/' element={
            <>
            <Home/>
            <Brands/>
            <Conversation/>
            <Whyfixit/>
            <div className='mt-10'>
              <Brandtw/>
            </div>
            <div className='mt-10'>
            <Blogs/>
            </div>
            <Pricing/>
            <div className='mt-10'>
              <Calculator/>
            </div>
            </>
            
          } />
        </Routes>
          <Footer/>
      </Router>
    
    </>
  );
}

export default App;