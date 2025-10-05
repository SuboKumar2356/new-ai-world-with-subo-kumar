import React from 'react';
import { Typography, Paper } from '@mui/material';
import styled from 'styled-components';

const AboutContainer = styled(Paper)`
  padding: 40px;
  max-width: 800px;
  margin: auto;
  margin-top: 50px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #3a6186, #89253e);
  color: white;
`;

const About = () => {
  return (
    <AboutContainer>
      <Typography variant="h4" gutterBottom>
        About Us
      </Typography>
      <Typography variant="body1">
        Welcome to New AI World! We are dedicated to bringing the latest and greatest in AI technology to the world.
        Our mission is to make AI accessible and beneficial for everyone. Join us on this exciting journey!
      </Typography>
    </AboutContainer>
  );
};

export default About;
