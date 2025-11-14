import { useEffect, useState } from "react";
interface SlideData {
  id: number;
  image: string;
  title: string;
}
export const HeroSlider: React.FC = () => {
  const slides: SlideData[] = [
    {
      id: 1,
      image: "/assets/images/heroSection/bg.png",
      title: "Celebrate in venues big and small",
    },
    {
      id: 2,
      image: "/assets/images/heroSection/bg.png",
      title: "Make your events memorable",
    },
    {
      id: 3,
      image: "/assets/images/heroSection/bg.png",
      title: "Perfect venues for every occasion",
    },
    {
      id: 4,
      image: "/assets/images/heroSection/bg.png",
      title: "Perfect venues for every occasion",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-full">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
        </div>
      ))}

      {/* Indicators sliders */}
      <div className="absolute bottom-5 md:bottom-48 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all ${
              index === currentSlide
                ? "w-8 h-2 bg-[#FEC432]"
                : "w-2 h-2 bg-[#D9D9D9] hover:bg-white/75"
            } rounded-full`}
          />
        ))}
      </div>
    </div>
  );
};
