import React from 'react'
import headphones from './images/Headphones.png'
import Product2 from './images/Product2.png'
const App = () => {
  return (
    <div>
      <nav className='nav'>
        <div className="navbar container">
          <h2 className="logo">audiophile</h2>

          <ul>
            <li>Home</li>
            <li>Headphones</li>
            <li>Speakers</li>
            <li>Earphones</li>
          </ul>


          <button className="cart-button">Cart</button>
        </div>
      </nav>


      <div className="hero">
        <h1 className="hero-text">
          HEADPHONES
        </h1>
      </div>


      <main>

        {/* birinchi section */}

        <section className="product-section container">
          <div className="product">
            <div className="product-image">
              <img src={headphones} alt="Headphones" />
            </div>
            <div className="product-info">
              <span className="overline">NEW PRODUCT</span>
              <h2 className="product-title">XX99 Mark II Headphones</h2>
              <p className="product-description">Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.</p>
              <button className="see-product-button">See Product</button>
            </div>
          </div>
        </section>

        {/* ikkinchi section */}

        <section className="product-section2 container">
          <div className="product2">

            <div className="product-info">
              <span className="overline">NEW PRODUCT</span>
              <h2 className="product-title">XX99 Mark II Headphones</h2>
              <p className="product-description">Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast fadjjaslkfalsdjfojqoergtajd fajosdejfoqwje lfaljdosifuq  wjeltfola sdgfqoejerlgnpoiq uerp0ridgoqhwaeifjoai sd0 f oiq4e4gtjpiapshfli  bwkmj mfsapdi fp9  2h3irunlejpsi f09uq  3iwbrk wepofjoiia-rogi o0 o332ri nfoie.</p>
              <button className="see-product-button">See Product</button>
            </div>

            <div className="product-image">
              <img src={Product2} alt="Product 2" />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App;