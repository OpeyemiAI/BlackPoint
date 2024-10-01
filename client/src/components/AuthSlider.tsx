import { useState, useEffect } from 'react';
import logo from '../assets/logo-auth.png';

const slides = [
  {
    imageSrc: logo,
    header: 'Introducing new features',
    text: 'Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus.',
  },
  {
    imageSrc: logo,
    header: 'New update available',
    text: 'Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus.',
  },
  {
    imageSrc: logo,
    header: 'Experience seamless navigation',
    text: 'Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus.',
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
