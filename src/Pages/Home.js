import React from 'react'
import Header from '../Helpers/Header';
import Footer from '../Helpers/Footer';
import image1 from '../image/image1.jpg';
import image2 from '../image/image2.jpg';
import image3 from '../image/image3.jpg';
import img1 from '../image/Kanbase.jpg';
import img2 from '../image/kopt.jpg';
import img3 from '../image/lod.jpg';
import img4 from '../image/peb.jpg';
import image from '../image/img3.jpg';

const Home = () => {
  return (
    <React.Fragment>
        <Header />
        <div >
          <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
              <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active" data-bs-interval="3000">
                <img src={"https://media.licdn.com/dms/image/v2/C4D22AQElmgMNjWPUzg/feedshare-shrink_800/feedshare-shrink_800/0/1653647578931?e=2147483647&v=beta&t=FuprXng3xhUvtcJhqof4aj3qeEra7J4BiQLBXsyLghM"} className="d-block w-100" alt="..."/>
                <div className="carousel-caption d-none d-md-block bg-dark text-wrap rounded bg-opacity-50">
                  <h1><b>OLIVE CRYPTO TRANSACTION INTELLIGENCE</b></h1>
                  <p className="fs-4">healthy + delicious</p>
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="3000">
                <img src={image2} className="d-block w-100" alt="..."/>
                <div className="carousel-caption d-none d-md-block bg-dark text-wrap rounded bg-opacity-50">
                  <h1>Reconnect your soul to Nature</h1>
                  <p className="fs-4">Heaven is under our feet as well as over our heads.</p>
                </div>
              </div>
              <div className="carousel-item" data-bs-interval="3000">
                <img src={image3} className="d-block w-100" alt="..."/>
                <div className="carousel-caption d-none d-md-block p-2 bg-dark text-wrap rounded bg-opacity-50">
                  <h1>Third slide label</h1>
                  <p className="fs-4">The air was soft, the stars so fine, the promise of every cobbled alley so great, that I thought I was in a dream.</p>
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
        </div>

        <div className="container text-center">
          <h1 className="my-2">Top Collections</h1>
          <div className="row my-4 justify-content-center">
            <div className="col">
              <div className="card shadow" style={{width: "18rem;"}}>
                <img src={"https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/em-coffee-bourbon-img.png"} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Vennila Ice Cream</h5>
                  <p className="card-text">Cool "Life"If life is a bowl of dark small moments we enjoy are colorful sprinkles all over it." "The best time for ice cream is always."</p>
                  <a href="#" className="btn btn-primary">View more details...</a>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card shadow" style={{width: "18rem;"}}>
                <img src={"https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/healthy-food-plate-img.png"} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Kopatty Trek</h5>
                  <p className="card-text">Cool "Life"If life is a bowl of dark small moments we enjoy are colorful</p>
                  <a href="#" className="btn btn-primary">View more details...</a>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card shadow" style={{width: "18rem;"}}>
                <img src={img3} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Lohagad Fort</h5>
                  <p className="card-text">Lohagad is one of the hill forts of Maharashtra state in India. The fort is connected to the neighboring Visapur fort by a small range.</p>
                  <a href="#" className="btn btn-primary">View more details...</a>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card shadow" style={{width: "18rem;"}}>
                <img src={img4} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Vikatgad Fort</h5>
                  <p className="card-text">Vikatgad Peb Fort is an ancient fort on the Matheran Hill range. Peb Fort, also known as Vikatgad, is an ancient fort situated near Neral.</p>
                  <a href="#" className="btn btn-primary">View more details...</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <h1 className="text-center">Services</h1>
          <div className="row justify-content-center">
            <div className="col-xxl-6 my-3">
                <img src={image} className="img-fluid w-100" />
            </div>
            <div className="col-xxl-6 bg-success my-3">
              <div className="row justify-content-center">
                <div className="col-5 card shadow m-2" style={{width: "18rem;"}}>
                  <div className="card-body">
                    <h5 className="card-title">Vikatgad Fort</h5>
                    <p className="card-text">Vikatgad Peb Fort is an ancient fort on the Matheran Hill range. Peb Fort, also known as Vikatgad, is an ancient fort situated near Neral.</p>
                    <a href="#" className="btn btn-primary">View more details...</a>
                  </div>
                </div>
                <div className="col-5 card shadow m-2" style={{width: "18rem;"}}>
                  <div className="card-body">
                    <h5 className="card-title">Vikatgad Fort</h5>
                    <p className="card-text">Vikatgad Peb Fort is an ancient fort on the Matheran Hill range. Peb Fort, also known as Vikatgad, is an ancient fort situated near Neral.</p>
                    <a href="#" className="btn btn-primary">View more details...</a>
                  </div>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-5 card shadow m-2" style={{width: "18rem;"}}>
                  <div className="card-body">
                    <h5 className="card-title">Vikatgad Fort</h5>
                    <p className="card-text">Vikatgad Peb Fort is an ancient fort on the Matheran Hill range. Peb Fort, also known as Vikatgad, is an ancient fort situated near Neral.</p>
                    <a href="#" className="btn btn-primary">View more details...</a>
                  </div>
                </div>
                <div className="col-5 card shadow m-2" style={{width: "18rem;"}}>
                  <div className="card-body">
                    <h5 className="card-title">Vikatgad Fort</h5>
                    <p className="card-text">Vikatgad Peb Fort is an ancient fort on the Matheran Hill range. Peb Fort, also known as Vikatgad, is an ancient fort situated near Neral.</p>
                    <a href="#" className="btn btn-primary">View more details...</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
    </React.Fragment>
  )
}
export default Home;