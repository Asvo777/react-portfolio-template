import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Hero.scss';
import { siteConfig } from "../config/siteConfig";

function Hero() {
  return (
    <>
      {siteConfig.heroOption === "1" && (
        <div className="container">
          <div className="about-section">
            <div className="image-wrapper">
              <img src="https://my-aws-assets.s3.us-west-2.amazonaws.com/portfolio-img/avatar_circle.jpeg" alt="Avatar" />
            </div>
            <div className="content">
              <div className="social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
              <h1>Name</h1>
              <p>Role</p>
              <div className="mobile_social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {siteConfig.heroOption === "2" && (
        <div className="container">
          <div className="about-section">
            <div className="image-wrapper">
              <img src="https://my-aws-assets.s3.us-west-2.amazonaws.com/portfolio-img/avatar_circle.jpeg" alt="Avatar" />
            </div>
            <div className="content">
              <div className="social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
              <h1>Yuji Sato</h1>
              <p>Full Stack Engineer</p>
              <div className="mobile_social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {siteConfig.heroOption === "3" && (
        <div className="container">
          <div className="about-section">
            <div className="image-wrapper">
              <img src="https://my-aws-assets.s3.us-west-2.amazonaws.com/portfolio-img/avatar_circle.jpeg" alt="Avatar" />
            </div>
            <div className="content">
              <div className="social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
              <h1>Yuji Sato</h1>
              <p>Full Stack Engineer</p>
              <div className="mobile_social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {siteConfig.heroOption === "4" && (
        <div className="container">
          <div className="about-section">
            <div className="image-wrapper">
              <img src="https://my-aws-assets.s3.us-west-2.amazonaws.com/portfolio-img/avatar_circle.jpeg" alt="Avatar" />
            </div>
            <div className="content">
              <div className="social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
              <h1>Yuji Sato</h1>
              <p>Full Stack Engineer</p>
              <div className="mobile_social_icons">
                <a href="https://github.com/yujisatojr" target="_blank" rel="noreferrer"><GitHubIcon /></a>
                <a href="https://www.linkedin.com/in/yujisato/" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              </div>
            </div>
          </div>
        </div>
      )}

      {!["1", "2", "3", "4"].includes(siteConfig.heroOption) && (
        <div className="container">
          <h2>Error: Invalid Hero Option Select 1, 2, 3 or 4</h2>
        </div>
      )}
    </>
  );
}

export default Hero;
