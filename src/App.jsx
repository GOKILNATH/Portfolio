import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import boypic from './assets/animeboy-blue.jpg'
import './App.css'

function Home(){
    return(
      <div id='home'>
        <img src={boypic} />
        <div id="intro">
          <h1>Hi, I’m Gokul</h1>
          <h3>I'm a a Java Engineer at TCS with a strong passion for web development.</h3>
          <p>I specialize in Java-based solutions and enjoy building engaging front-end experiences.</p>
        </div>
      </div>
    )
}
function AboutMe(){
  return(
    <div id='aboutme'>
      <h1>About Me</h1>
      <p>Here you will find more information about me, what I do, and my current skills mostly in terms of programming and technology</p>
      <div id="know-skill">
      <div id="know-me">
        <h2>Get to Know me!</h2>
        <p>I’m Gokul Janarthanan, a B.Tech graduate in Artificial Intelligence and Data Science from Vel Tech College, with a certification in Java Full Stack Development. I have hands-on experience in Java, Spring Boot, and modern web technologies. I’m passionate about developing intelligent and scalable applications, exploring emerging technologies, and continuously improving my skills in both AI and software development.</p>
      </div>    
      <div id="skills">
        <h2>Skills</h2>
        <span>HTML</span>
        <span>CSS</span>
        <span>Javascript</span>
        <span>ReactJS</span>
        <span>SQL</span>
        <span>Java</span>
        <span>SpringBoot</span>
        <span>Angular</span>
        <span>Data Visualization</span>
      </div>
      </div>
    </div>
  )
}
function Education(){
  return(
    <div id='education'>
      <h1>Education</h1>
      <div id="edu">
        <h3>B.Tech - Artificial Intelligence and Data Science</h3>
        <p>I have completed my B.Tech in Artificial Intelligence and Data Science at Vel Tech Multi Tech Dr. Rangarajan & Dr. Sakunthala Engineering College with a CGPA of 8.1. During my academic journey, I worked on several projects, including a “Smart Dustbin” using Arduino UNO and an automation project using UI-Path, which enhanced my practical understanding of IoT and process automation.
<br />In addition, I have completed a Java Full Stack Development course, which helped me strengthen my skills in both front-end and back-end technologies. Through these experiences, I have developed strong problem-solving abilities, a passion for learning new technologies, and a keen interest in developing innovative, data-driven solutions.</p>
      </div>
    </div>
  )
}
function Experience(){
  return(
    <div id='experience'>
      <div id="title-intern">
        <span><b>Internship Experience</b></span>
      </div>
      <div id="intern-exp">
        <h2> Bostan Academy</h2>
        <ul> I worked on “SALES ANALYTICS DASHBOARD USING POWER BI”.</ul>
        <ul> I worked to turn unrelated sources of data into coherent, visually immersive, and interactive insights</ul>  
        <ul> In BI,I learned which is used to represent the data in graphical representation</ul>  
        <h2> Zrae Global</h2>
        <ul> I worked on “PLASTIC DETECTION USING YOLO V5 ”.</ul>  
        <ul> I worked to Detect objects in real-time with great accuracy.</ul>  
        <ul> In YOLOv5 model,I l learn to detector object from the datasets.</ul>      
      </div>
      <div id="title-work">
        <span><b>Work Experience</b></span>
      </div>
      <div id="work-exp">
         <h2>Tata Consultant servie</h2>
         <ul>I am currently working as a Java Engineer at Qantas,</ul>
         <ul>where I have been involved in enhancing both the UI and back-end of the QUIS and CRCM applications.</ul>
         <ul>I have 8 months of professional experience, during which I have gained hands-on expertise in Java development, application enhancement, and collaborative software development within an agile environment.</ul>
      </div>
    </div>
  )
}

function App() {

  function handleButtonClick(id) {
      const element = document.getElementById(id)
      if(element){
        element.scrollIntoView({behavior: 'smooth'});
      }
      };
  return (
    <>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Gokul Portfolio</title>
    </head>
    <body>
    <header>
      <div id="nav">
        <nav>
        <span><b>Profolio</b></span>
        <button onClick={()=>handleButtonClick('home')}>Home</button>
        <button onClick={()=>handleButtonClick('aboutme')}>About Me</button>
        <button onClick={()=>handleButtonClick('education')}>Education</button>
        <button onClick={()=>handleButtonClick('experience')}>Experience</button>
        </nav>
      </div>
    </header>
    <section>
      <Home />
      <AboutMe />
      <Education />
      <Experience />
    </section>
    </body>
    <footer>
      <h4>Gokulnath Janarthanan</h4>
      <span>A Frontend focused Web Developer building the Frontend of Websites and Web Applications that leads to the success of the overall product</span>
      <hr />
      <span>© Copyright 2025 . Made by Gokul</span>
    </footer>
    </>
  )
}

export default App
