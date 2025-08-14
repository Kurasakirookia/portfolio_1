
import "../css/HomePage.css";
import { motion, useScroll, useTransform } from "framer-motion";
import top_img from "../assests/tejas_top.png";
import bottom_img from "../assests/tejas_bottom.png";
import tejas from "../assests/IMG-20250221-WA0017-removebg-preview.png"
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import homeimg from "../assests/hem.JPG"
import frame_img from "../assests/frame_portfolio.png"
// import experience from "../data/experience";
// import skills from "../data/skills"
import ScrollTextComponent from "../components/ScrollTextComponent";
import Contact_me from "../components/Contact_me";
import SkillsSection from "../components/SkillsSection";
import ExperienceSection from "../components/ExperienceSection";
const HomePage = () => {
 
  const { scrollYProgress } = useScroll();

  // Move boxes away
  const moveUp = useTransform(scrollYProgress, [0, 0.5], ["0%", "-110vh"]);
  const moveDown = useTransform(scrollYProgress, [0, 0.5], ["50vh", "160vh"]);
  
  // Gradually disappear
  const opacityEffect = useTransform(scrollYProgress, [0.6, 0.8], [1, 0]);
  // const { scrollYProgress } = useScroll();
  // const fixedImageOpacity = useTransform(scrollYProgress, [0, 0.5, 0.55], [1, 1, 0]); 

  //  const leftRef = useRef(null);
  //   const rightRef = useRef(null);
  
  //   useEffect(() => {
  //     const handleScroll = () => {
  //       const scrollY = window.scrollY;
  //       if (leftRef.current && rightRef.current) {
  //         leftRef.current.style.transform = `translateX(${scrollY * 1}px)`;
  //         rightRef.current.style.transform = `translateX(${-scrollY * 1}px)`;
  //       }
  //     };
  
  //     window.addEventListener("scroll", handleScroll);
  //     return () => window.removeEventListener("scroll", handleScroll);
  //   }, []);
  //   console.log("ScrollText mounted");
const [showCursor, setShowCursor] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });}
  return (

<div className="body">
    <div className="container">

       {/* Sticky background wrapper */}
        <div className="sticky-bg-wrapper">
          <div className="sticky-bg">
            <img src={homeimg} alt="Background" className="background-img" />
          </div>
        </div>
        

       {/* <div className="scroll-wrapper"> */}
          <div className="scroll-section">
            {/* First div moves UP */}
            <motion.div
              style={{ y: moveUp, opacity: opacityEffect }}
              className="box box1"
            >
              <div className="section section1">
                <img className="name top" src={top_img} alt="top" />
              </div>
            </motion.div>

            {/* Second div moves DOWN */}
            <motion.div
              style={{ y: moveDown, opacity: opacityEffect }}
              className="box box2"
            > 
              <div className="sec_2_container">
                <div className="section section2">
                  <img className="name bottom" src={bottom_img} alt="bottom" />
                </div>

                <div className="bottom_text_container">
                    <div className="insta_link">
                      <a href="https://www.instagram.com/tejasdkumar" className="link text insta">INSTAGRAM</a>
                    </div>

                    <div className="text_container">
                      <p className="text">Tejas—a coding wizard, tech nerd, and designer—who pretends to do it all alone but low-key can't live without his beloved Pixey (ChatGPT). It’s not dependency... it’s true love.</p>
                    </div>

                    <div className="email_link">
                      <a href="mailto:tejas1soc@gmail.com" className="link text email">EMAIL</a>
                    </div>
                </div>

              </div>

            </motion.div>
          </div>
      {/* </div> */}
      

   {/* <div className="image-wrapper">
     <img src={homeimg} alt="Tejas" className="pinned-image" />
  </div> */}

    
  </div>
    



    <div className="intro_section">
      <div className="tejas_intro_image_container">
        <img src={frame_img} alt="" />
      </div>

      <div className="right_intro  hover-target"
      onMouseEnter={() => setShowCursor(true)}
      onMouseLeave={() => setShowCursor(false)}
      onMouseMove={handleMouseMove}>

        {showCursor && (
        <div
          className="custom-cursor"
          style={{
            left: position.x + 10 + "px",
            top: position.y + 10 + "px",
          }}
        >
          Scroll Next
        </div>
      )}

        <div className="tejas_intro">
          <h2 className="texts">ABOUT ME</h2>
          <p className="textp"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, unde. qui asperiores ea hic facilis eum magnam porro! Velit <br />exercitationem perspiciatis, odio accusantium aliquam omnis <br /> aut quo, ab distinctio quidem, delectus fuga voluptatem! Iusto!</p>
        </div>

        <ExperienceSection/>

    </div>

    </div>


    <div className="intro_section skills_section">

      <div className="right_intro skills_intro hover-target"
      onMouseEnter={() => setShowCursor(true)}
      onMouseLeave={() => setShowCursor(false)}
      onMouseMove={handleMouseMove}>

        {showCursor && (
        <div
          className="custom-cursor"
          style={{
            left: position.x + 10 + "px",
            top: position.y + 10 + "px",
          }}
        >
          Scroll Next
        </div>
      )}
      
          <div className="sticky_section_title">
            <h1 className="texts">Skills</h1>
          </div>
          


          <SkillsSection/>
      </div>
      <div className="tejas_intro_image_container skills_icons">
      </div>
    </div>
                
    <div className="scrolltextcomponent_container">
      <div className="container_2">
        <ScrollTextComponent/>
      </div>
    </div> 

        <div className="black-section">
         <div className="inner_black">
                <div className="card projects">
                    <Link to="/ZoomScrollPage"  className="projects">
                    </Link>
                </div>


                <div className="card graphic">
                   <Link to='Projects' className="graphic">
                    </Link>
                </div>
          </div>   
    </div>

    <div className="contact_me">
      <Contact_me/>

    </div>

    

    
    
   
   
   


</div>


  );
};

export default HomePage;
