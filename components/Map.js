import React from 'react'
import useInView from 'react-cool-inview'

import Link from 'next/link'


const Map = () => {
    const {observe,inView} = useInView({
      onEnter: ({unobserve}) => unobserve()
    })
    return (
        <section className="mt-5">
    
    
        <div className="row flex-center" ref = {observe}>

        
          {inView && <div className="col-lg-6 col-md-10 mb-4 lazyLoadUp">
            <br></br>
            <br></br>
            <div className="text-center">
              <p>Based in Northern Virginia.</p>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=Northern+Virginia"
                 target="_blank" rel="noopener noreferrer">
                View Northern Virginia on Google Maps
              </a>
            </div>

          </div>}
        

        
          <div className="col-lg-6 col-md-10 mb-4">

            <h3 className="h3 mb-3 text-center"> About Me</h3>
            <hr className = "w-75"></hr>
            <p>My name is Furhan Khan and I am software developer from Northern Virginia. I recently graduated from the University of Virginia with a degree in computer science and am now looking for a full-time role to utilize my skills to make a real-world impact.</p>
            <p>I am passionate about software development, particularly web-development. I am also a quick and avid learner who is always willing to expand my skill-set and emerse myself in the newest technologies</p>
            <p>
                Outside of VS code I would describe myself as a fun and energetic person who's always striving to be better every day.
            </p>

            <a target="_blank" href= "/Furhan_Khan_Resume.pdf" className="btn btn-grey btn-md">Download
              <i className="fas fa-download ml-1"></i>
            </a>
            <Link legacyBehavior href = "/movies">
            <a className="btn btn-grey btn-md">Live Demo
              <i className="far fa-image ml-1"></i>
            </a>
            </Link>

          </div>
        

        </div>


      </section>

    )
}

export default Map