import Head from 'next/head'
import React from 'react'
import Carouselv2 from '../components/Carouselv2'
import Map from '../components/Map'
import Weather from '../components/Weather'
import CardSection from '../components/CardSection'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Spotify from '../components/spotifycomponent'
import dynamic from 'next/dynamic'

// The audio visualizer loads browser-only libraries at import time.
const FrequencyMap = dynamic(() => import('../components/FrequencyMap'), { ssr: false })

export default function Home(){

  return (
    <>
      <Head>
        <title>Furhan's Website</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
    <Carouselv2></Carouselv2>
    <main>
        <div className="container">
            <Weather></Weather>
            <Spotify></Spotify>
            <FrequencyMap />
            <CardSection></CardSection> 
            <Map></Map>   
            <Skills></Skills>
            <Projects></Projects>
        </div>
    </main>
    </>
  )
}


