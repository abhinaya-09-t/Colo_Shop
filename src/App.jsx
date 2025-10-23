import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/Class/Functional/Nav'
import TopNav from './components/Class/Functional/TopNav'
import Banner from './components/Class/Class/Banner'
import Footerr from './components/Class/Class/Footerr'
import Arrivals from './components/Class/Functional/Arrivals'
import Category from './components/Class/Class/Category'
import BestSellers from './components/Class/Functional/Products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TopNav/>
      <Nav/>
      <Banner/>
      <Category/>
      <Arrivals/>
      <BestSellers/>
      <Footerr/>
    </>
  )
}

export default App
