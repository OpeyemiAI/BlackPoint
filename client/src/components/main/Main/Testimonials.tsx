import { useEffect, useState } from 'react';

const testimonials = [
  {
    quote:
      '“I’ve been using Blackpoint for over a year now and it has completely changed the way I trade currencies.',
    description: 'Elevate your Trading Experience with Blackpoint.',
    name: 'Adejumo Damola',
    title: 'Founder and CEO - HMSTR',
  },
  {
    quote:
      '“Blackpoint is the best trading platform I’ve used. It has truly made a difference in my investment journey.”',
    description: 'Get insights and achieve your goals with Blackpoint.',
    name: 'Sarah Johnson',
    title: 'Investor',
  },
  // Add more testimonials as needed
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('right');

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideDirection('right');
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative z-20 mt-12 w-full rounded-md sm:mx-auto sm:w-3/4 lg:w-3/5">
      <div
        className={`flex transform flex-col-reverse items-center justify-between rounded-md bg-white p-4 transition-transform duration-700 ease-in-out md:flex-row ${slideDirection === 'right' ? 'translate-x-0' : '-translate-x-full'} opacity-100`}
        onAnimationEnd={() => setSlideDirection('right')}
      >
        <div className="">
          <span className="text-5xl font-extrabold">“</span>
          <p className="-mt-4 w-full text-lg font-medium text-black sm:w-2/3">
            {currentTestimonial.quote}
          </p>

          <p className="mt-4 w-full text-sm text-accent-foreground md:w-3/4">
            {currentTestimonial.description}
          </p>

          <div className="mt-6">
            <h6 className="font-semibold">{currentTestimonial.name}</h6>
            <p className="text-sm font-medium text-accent-foreground">
              {currentTestimonial.title}
            </p>
          </div>
        </div>

        <div className="h-40 w-56 rounded-sm bg-black"></div>
      </div>

      {/* Decorative shapes */}
      <div className="absolute -left-4 bottom-10 -z-10 h-24 w-24 rounded-md bg-primary"></div>
      <div className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-md bg-primary"></div>

      {/* Dots for carousel navigation */}
      <div className="mb-4 mt-12 grid grid-flow-col place-content-center items-center gap-1">
        {testimonials.map((_, index) => (
          <div
            key={index}
            className={`h-2 w-2 rounded-full ${
              index === currentIndex ? 'h-3 w-3 bg-white' : 'bg-[#7C52F4]/40'
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
