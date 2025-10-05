import React from 'react';
import { Typography, Paper } from '@mui/material';
import styled from 'styled-components';

const FeaturesContainer = styled(Paper)`
  padding: 40px;
  max-width: 800px;
  margin: auto;
  margin-top: 50px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #3a6186, #89253e);
  color: white;
`;

const AIFeatures = () => {
  return (
    <FeaturesContainer>
      <Typography variant="h4" gutterBottom>
        AI Features
      </Typography>
      <Typography variant="body1">
        Our AI platform offers a range of powerful features designed to enhance your experience:
        <ul>
          <li>Intelligent Scenario Generation</li>
          <li>Real-Time Data Processing</li>
          <li>Customizable AI Models</li>
          <li>Advanced Analytics</li>
          <li>Seamless Integration</li>
        </ul>
      </Typography>
    </FeaturesContainer>
  );
};

export default AIFeatures;
