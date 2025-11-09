import React from 'react'
import Header from '../Helpers/Header';
import Footer from '../Helpers/Footer';
import aboutimg1 from '../image/aboutimage1.jpg';
import aboutimg2 from '../image/level2image1.jpg';
import aboutimg3 from '../image/about.jpg';
import vision from '../image/vision.jpg';
import ganesh from '../image/ganesh.jpg';

const About = () => {
  return (
    <React.Fragment>
        <Header />
        <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active" data-bs-interval="3000">
              <img src={aboutimg1} className="d-block w-100" alt="..." />
              <div className="carousel-caption d-none d-md-block bg-dark text-wrap rounded bg-opacity-50">
                <h1>ABOUT </h1>
              </div>
            </div>
            <div className="carousel-item" data-bs-interval="3000">
              <img src={aboutimg2} className="d-block w-100" alt="..." />
              <div className="carousel-caption d-none d-md-block bg-dark text-wrap rounded bg-opacity-50">
                <h1>ABOUT ITINERANT</h1>
              </div>
            </div>
            <div className="carousel-item" data-bs-interval="3000">
              <img src={aboutimg3} className="d-block w-100" alt="..." />
              <div className="carousel-caption d-none d-md-block bg-dark text-wrap p-2 rounded bg-opacity-50">
                <h1>ABOUT ITINERANT</h1>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        <div className="container my-3">
          <div className="row justify-content-center">
            <div className="col mx-auto d-flex justify-content-center">
              <div className="card shadow w-50">
                <div className="card-body">
                  <h1 className="card-title">
                    OUR VISION
                  </h1>
                  <hr className="text-primary border-4"/>
                  <p className="card-text">Over 8 years ago, our founders, Teja Bonam and Vasu, started Itinerant with one simple belief — Everyone Must Trek. They wanted to do this by bringing out information about treks, and by setting the right spirit of trekking in India.</p>
                  <p className="card-text">What began as one humble blogpost about the Roopkund trek has now blossomed into India’s largest database of trek related information.</p>
                  <p className="card-text">Today, we are India’s Largest Trekking Community, with over 20,000 trekkers joining the Indiahikes Experience every year. Here's the story behind our vision and how we look at the future of trekking.</p>
                  <img src={ganesh} className="w-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
    </React.Fragment>
  )
}

export default About;