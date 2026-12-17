import { ArrowDownToLine } from "lucide-react";
import "./Home.css";

const Home = () => {
    return (
        <section className="home-section">
            <div className="home-container">

                {/* Introduction */}
                <div className="home-content">
                    <h1 className="home-name">
                        Arvin Catalbas
                    </h1>

                    <h2 className="home-role">
                        Aspiring Full Stack Developer
                    </h2>

                    <p className="home-description">
                        An Information Technology graduate who passionate about
                        designing, creating, and developing innovate technology
                        solutions. Dedicated to continuous learning, enhancing
                        programming skills, and exploring emerging technologies
                        to grow professionally in the ever-evolving IT industry.
                    </p>

                    <a href="../../../public/files/Arvin Catalbas.pdf"
                       className="home-cv-button"
                       download
                    >
                        <ArrowDownToLine size={18} />
                        Download CV
                    </a>
                </div>

                {/* Profile Image */}
                <div className="home-profile">
                    <div className="profile-image-wrapper">
                        <img
                            src="../../../public/images/Arvin.png"
                            alt="Profile of Arvin Catalbas"
                            className="profile-image"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Home;