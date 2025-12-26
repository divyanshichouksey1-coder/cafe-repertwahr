import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Events from './components/Events'
import Bookstore from './components/Bookstore'
import Reservation from './components/Reservation'
import OnlineOrdering from './components/OnlineOrdering'
import LocationInfo from './components/LocationInfo'
import Reviews from './components/Reviews'
import SocialFeed from './components/SocialFeed'
import Footer from './components/Footer'
import StatusIndicator from './components/StatusIndicator'

function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false)

  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <StatusIndicator />
      <Navigation onReservationClick={() => setIsReservationOpen(true)} />
      <Hero />
      <Menu />
      <Events />
      <Bookstore />
      <OnlineOrdering />
      <Reviews />
      <SocialFeed />
      <LocationInfo />
      <Footer />
      <Reservation 
        isOpen={isReservationOpen} 
        onClose={() => setIsReservationOpen(false)} 
      />
    </div>
  )
}

export default App

