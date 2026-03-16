import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button, Typography } from '@mui/material';
import styled, { keyframes } from 'styled-components';
import Students from "../assets/students.svg";

const Homepage = () => {
    return (
        <StyledContainer>
            <AnimatedBackground>
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </AnimatedBackground>
            <ParticlesContainer>
                {Array.from({ length: 20 }).map((_, i) => (
                    <div className="particle" key={i} />
                ))}
            </ParticlesContainer>
            
            <Grid container spacing={0} sx={{ zIndex: 10, position: 'relative', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
                <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
                        <ImageContainer>
                            <HeroImage src={Students} alt="students" />
                        </ImageContainer>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <GlassCard>
                        <Typography 
                            variant="h2" 
                            sx={{ 
                                fontWeight: 900, 
                                mb: 2, 
                                fontSize: { xs: '2.8rem', md: '4rem' },
                                background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.1))'
                            }}
                        >
                            Advanced EduSys
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#ecf0f1', mb: 5, fontSize: '1.25rem', lineHeight: 1.8, letterSpacing: '0.5px' }}>
                            Experience the future of education management. A hyper-dynamic platform integrating massive data analytics, seamless communication, and stunning interfaces. Let's revolutionize learning.
                        </Typography>
                        <ActionBox>
                            <StyledLink to="/choose">
                                <MainButton>
                                    <span className="text">Get Started Now</span>
                                    <span className="blob-btn__inner"></span>
                                </MainButton>
                            </StyledLink>
                            <StyledLink to="/chooseasguest">
                                <SecondaryButton>
                                    Explore as Guest
                                </SecondaryButton>
                            </StyledLink>
                            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                                <Typography variant="subtitle1" sx={{ color: '#bdc3c7' }}>
                                    Want to deploy this?{' '}
                                    <StyledLink to="/Adminregister" style={{ color: '#4ECDC4', fontWeight: 'bold', borderBottom: '2px solid #4ECDC4', paddingBottom: '2px' }}>
                                        Create Admin Workspace
                                    </StyledLink>
                                </Typography>
                            </Box>
                        </ActionBox>
                    </GlassCard>
                </Grid>
            </Grid>
        </StyledContainer>
    );
};

export default Homepage;

// Animations
const animateGradient = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0% { transform: translatey(0px); }
  50% { transform: translatey(-30px); }
  100% { transform: translatey(0px); }
`;

const floatAndRotate = keyframes`
  0% { transform: translatey(0px) rotate(0deg); }
  50% { transform: translatey(-40px) rotate(5deg); }
  100% { transform: translatey(0px) rotate(0deg); }
`;

const particleFloat = keyframes`
  0% { transform: translateY(0) scale(1); opacity: 0; }
  50% { opacity: 0.8; }
  100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
`;

// Styled Components
const StyledContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #0f172a; /* Deep modern dark mode */
`;

const AnimatedBackground = styled.div`
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  overflow: hidden;
  z-index: 0;

  .blob {
    position: absolute;
    filter: blur(80px);
    z-index: 0;
    opacity: 0.6;
    border-radius: 50%;
    animation: ${float} 20s infinite ease-in-out;
  }

  .blob-1 {
    top: -10%; left: -10%;
    width: 600px; height: 600px;
    background: #ff007a;
    animation-delay: 0s;
  }
  .blob-2 {
    bottom: -20%; right: -10%;
    width: 700px; height: 700px;
    background: #4facfe;
    animation-delay: -5s;
  }
  .blob-3 {
    top: 30%; left: 40%;
    width: 500px; height: 500px;
    background: #a18cd1;
    animation-delay: -10s;
  }
`;

const ParticlesContainer = styled.div`
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 1;
  pointer-events: none;

  .particle {
    position: absolute;
    width: 10px; height: 10px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    bottom: -10px;
    animation: ${particleFloat} 15s infinite linear;
  }

  /* Randomize particles via CSS */
  ${Array.from({ length: 20 }).map(
    (_, i) => `
    .particle:nth-child(${i + 1}) {
      left: ${Math.random() * 100}vw;
      width: ${Math.random() * 15 + 5}px;
      height: ${Math.random() * 15 + 5}px;
      animation-duration: ${Math.random() * 10 + 10}s;
      animation-delay: -${Math.random() * 20}s;
      background: rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 255, 0.3);
    }
  `)}
`;

const ImageContainer = styled.div`
  position: relative;
  &::after {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 60%;
    height: 30px;
    background: radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, transparent 70%);
  }
`;

const HeroImage = styled.img`
  width: 100%;
  max-width: 650px;
  filter: drop-shadow(0 20px 30px rgba(0,0,0,0.3));
  animation: ${floatAndRotate} 8s ease-in-out infinite;
`;

const GlassCard = styled(Box)`
  padding: 60px 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0 40px;
  border-radius: 30px;
  
  /* Advanced Glassmorphism */
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);

  @media (max-width: 900px) {
    margin: 20px;
    padding: 40px 30px;
  }
`;

const ActionBox = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 25px;
  width: 100%;
  max-width: 450px;
  margin: 0 auto;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  width: 100%;
`;

const MainButton = styled.button`
  width: 100%;
  position: relative;
  padding: 20px 40px;
  background: linear-gradient(90deg, #ff007a, #7a00ff);
  background-size: 200% auto;
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 1.3rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(255, 0, 122, 0.4);
  animation: ${animateGradient} 5s ease infinite;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    transform: translateY(-5px) scale(1.02);
    box-shadow: 0 15px 40px rgba(255, 0, 122, 0.6);
  }
  
  &:active {
    transform: translateY(2px);
  }

  .text {
    position: relative;
    z-index: 2;
  }
`;

const SecondaryButton = styled.button`
  width: 100%;
  padding: 18px 40px;
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: -100%; width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: all 0.5s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: #4ECDC4;
    color: #4ECDC4;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(78, 205, 196, 0.2);
    
    &::before {
      left: 100%;
    }
  }
`;

