import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('femra');
  const [currentSlide, setCurrentSlide] = useState(0);

  const femaleProducts = [
    { id: 1, name: 'Kostum Sportiv', img: '/fotot/kostumi1.png', price: '40€' },
    { id: 2, name: 'Kostum Sportiv', img: '/fotot/kostumi2.png', price: '40€' },
    { id: 3, name: 'Kostum Sportiv', img: '/fotot/kostumi3.png', price: '40€' },
    { id: 4, name: 'Kostum Sportiv', img: '/fotot/kostumi4.png', price: '40€' },
  ];

  const maleProducts = [
    { id: 5, name: 'Kostum Sportiv', img: '/fotot/kostumi5.png', price: '40€' },
    { id: 6, name: 'Kostum Sportiv', img: '/fotot/kostumi6.png', price: '40€' },
    { id: 7, name: 'Kostum Sportiv', img: '/fotot/kostumi7.png', price: '40€' },
    { id: 8, name: 'Kostum Sportiv', img: '/fotot/kostumi8.png', price: '40€' },
  ];

  const slides = [
    {
      title: 'Vizioni Ynë',
      text: 'Ne besojmë në një të ardhme ku sporti dhe moda bashkohen.',
      img: '/fotot/vizioni.jpg',
    },
    {
      title: 'Dërgesa në Europë',
      text: 'Ofrojmë dërgesa të shpejta dhe të sigurta në të gjithë Europën.',
      img: '/fotot/dergesa.jpg',
    },
  ];

  const selectedProducts = selectedCategory === 'femra' ? femaleProducts : maleProducts;

  // Slider autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="home">
      <section className="description">
        <h2>Rroba Sportive </h2>
        <p>Rroba cilësore për performancë dhe stil të lartë në çdo trajnim.</p>
        <Link to="/products" className="shop-now">Shiko të gjitha Produktet</Link>
      </section>

      <section className="slider-wrapper">
        <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, index) => (
            <div className="slide" key={index} style={{ backgroundImage: `url(${slide.img})` }}>
              <div className="slide-content">
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="slider-btn prev" onClick={prevSlide}>⟨</button>
        <button className="slider-btn next" onClick={nextSlide}>⟩</button>
      </section>

      <section className="category-selector">
        <button
          className={selectedCategory === 'femra' ? 'active' : ''}
          onClick={() => setSelectedCategory('femra')}
        >
          Veshjet më të shitura Femrash
        </button>
        <button
          className={selectedCategory === 'meshkuj' ? 'active' : ''}
          onClick={() => setSelectedCategory('meshkuj')}
        >
          Veshjet më të shitura Meshkujsh
        </button>
      </section>

      <section className="product-list">
        {selectedProducts.map((product) => (
          <div key={product.id} className="product">
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
        
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
