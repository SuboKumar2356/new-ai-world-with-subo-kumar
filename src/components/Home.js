import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomeContainer = styled.div`
  text-align: center;
  padding: 50px 20px;
  background: linear-gradient(135deg, #1f4037, #99f2c8);
  color: #fff;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: #fff;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

const Subtitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 30px;
  color: #e0e0e0;
`;

const Content = styled.p`
  font-size: 1.2rem;
  color: #e0e0e0;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const Button = styled.button`
  padding: 10px 20px;
  font-size: 1rem;
  color: #fff;
  background-color: #ff7e5f;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #ff6b4d;
  }
`;

const Home = () => {
  const [welcomeMessage, setWelcomeMessage] = useState('Welcome to New AI World');
  const [subMessage, setSubMessage] = useState('Bringing AI to Your Fingertips');

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const changeMessage = () => {
    setWelcomeMessage('Explore the Future with AI');
    setSubMessage('Join Us to Unlock the Power of AI');
  };

  return (
    <HomeContainer>
      <Title data-aos="fade-up">{welcomeMessage}</Title>
      <Subtitle data-aos="fade-up" data-aos-delay="100">{subMessage}</Subtitle>
      <Content data-aos="fade-up" data-aos-delay="200">
        Explore the latest advancements in artificial intelligence and how they can transform the way we live, work, and play. Join our community to stay updated with cutting-edge AI research, tools, and applications.
      </Content>
      <Button data-aos="fade-up" data-aos-delay="300" onClick={changeMessage}>
        Discover More
      </Button>
    </HomeContainer>
  );
};

export default Home;
