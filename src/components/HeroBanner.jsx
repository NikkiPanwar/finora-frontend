import "../global-css-file/HeroBanner.css";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";


function HeroBanner() {

    const slides = [

        {
            image:banner1,
            title: "Summer Collection",
            offer: "UP TO 50% OFF",
            description: "Discover the latest summer fashion trends"
        },
        {
            image: banner2,
            title: "Men's Collection",
            offer: "UP TO 40% OFF",
            description: "Upgrade your everyday style."
        },
        {
            image: banner3,
            title: "Women's Collection",
            offer: "UP TO 60% OFF",
            description: "Explore styles made for every occasion."
        },
        {
            image: banner3,
            title: "Kids' Collection",
            offer: "UP TO 30% OFF",
            description: "Cute styles for little fashion lovers."
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((previousSlide) =>
                (previousSlide + 1) % slides.length
            );
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => {
        setCurrentSlide((previousSlide) =>
            previousSlide === 0 ? slides.length - 1 : previousSlide - 1
        );
    }

    const nextSlide = () => {
        setCurrentSlide((previousSlide) =>
            (previousSlide + 1) % slides.length
        );
    }

    return (

        <section className="hero-banner">
            <img key={currentSlide}
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="hero-image"
            />

            <div className="hero-content">
                <h2>{slides[currentSlide].title}</h2>
                <h2>{slides[currentSlide].offer}</h2>
                <h2>{slides[currentSlide].description}</h2>

                <Link to="/products" className="hero-button">Shop Now</Link>
            </div>



            <button
                className="slider-arrow prev"
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                <ChevronLeft size={28} />
            </button>

            <button
                className="slider-arrow next"
                onClick={nextSlide}
                aria-label="Next slide"
            >
                <ChevronRight size={28} />
            </button>


            <div className="slider-dots">
                {slides.map((slide, index) =>
                (
                    <button
                        key={index}
                        className={currentSlide === index ? "dot active" : "dot"}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />

                )
                )}
            </div>

        </section>
    );

}

export default HeroBanner;
