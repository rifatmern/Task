import React from 'react'
import Navbar from './../components/Navbar';
import Banner from './../components/Banner';
import Vechile from './../components/Vechile';
import About from './../components/About';
import Why from './../components/Why';
import Footer from './../components/Footer';

function page() {
  return (
    <>
    <Navbar/>
    <Banner/>
    <Vechile/>
    <About/>
    <Why/>
    <Footer/>
    </>
  )
}

export default page