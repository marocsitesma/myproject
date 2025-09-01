import React from 'react'
import Hero from '../components/Home/Hero'
import WebsiteServices from '../components/Services/WebsiteServices'
import AccountsStore from '../components/Services/AccountsStore'
import ServicesOverview from '../components/Home/ServicesOverview'
import Stats from '../components/Home/Stats'

const HomePage = () => {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WebsiteServices />
      <AccountsStore />
      <Stats />
    </>
  )
}

export default HomePage
