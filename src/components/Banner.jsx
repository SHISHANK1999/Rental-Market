import { useEffect, useState } from "react";

const slides = [
  {
    id: 1,
    title: "Premium Tent Setups",
    subtitle: "Elegant structures for weddings, festivals, and private parties",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "Live Catering Services",
    subtitle: "From buffet counters to complete service teams at scale",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Creative Event Decoration",
    subtitle: "Curated decor themes for memorable guest experiences",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    title: "Corporate Event Solutions",
    subtitle: "Reliable end-to-end rental support for conferences and launches",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80",
  },
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-2xl shadow-soft">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="relative h-52 min-w-full sm:h-64 lg:h-80">
              <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 max-w-xl text-white sm:bottom-8 sm:left-8">
                <p className="mb-1 text-xl font-bold sm:mb-2 sm:text-3xl">{slide.title}</p>
                <p className="text-xs text-white/90 sm:text-sm">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                currentSlide === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
