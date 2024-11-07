import { useState, useEffect } from 'react';
import logo from '../assets/logo-auth.png';

const slides = [
  {
    imageSrc: logo,
    header: 'Exciting Updates at Blackpoint',
    text: 'At Blackpoint, we’re committed to constantly improving your experience. Our latest updates bring powerful new features designed to make transactions',
  },
  {
    imageSrc: logo,
    header: 'chat with traders',
    text: 'Stay connected and informed with our dedicated chat system for Blackpoint traders.',
  },
  {
    imageSrc: logo,
    header: 'Effortless, Intuitive Navigation',
    text: 'Discover a smoother way to explore! Our enhanced navigation is designed to make finding what you need easier and faster.',
  },
];

const AuthSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <div className="relative flex w-full flex-col items-center overflow-hidden">
      <img src={logo} alt="Blackpoint Logo" className="mb-12 h-44 w-44 object-cover" />
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slides, index) => (
          <div
            key={index}
            className="flex w-full flex-shrink-0 flex-col items-center justify-center"
          >
            <h4 className="text-xl font-semibold text-[#3E297A] xl:text-4xl">
              {slides.header}
            </h4>
            <p className="mt-4 max-w-[390px] text-center text-sm">{slides.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-1">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`inline-flex h-2 w-2 rounded-full ${
              index === currentSlide ? 'bg-[#F8F8F8]' : 'bg-[#7C52F4]/40'
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default AuthSlider;
