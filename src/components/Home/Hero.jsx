
const Hero = () => {
    return (
        <section className="learning-hero">

            <div className="hero-content">

                <span className="hero-eyebrow">
                    Learn · Play · Discover
                </span>

                <h1>
                    Small steps, big adventures!
                </h1>

                <p>
                    Learn new languages, discover words
                    and explore the world.
                </p>

                <a
                    href="#choose-language"
                    className="hero-button"
                >
                    Let's explore! ↓
                </a>

            </div>

            <div className="hero-illustration"
                 aria-hidden="true">

                <span className="hero-sparkle">✨</span>
                <span className="hero-globe">🌍</span>
                <span className="hero-plant">🌱</span>

            </div>

        </section>
    );
};

export default Hero;
