import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faHome, faInfoCircle, faBrain, faUserPlus, faSignInAlt, faUser, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Initialize AOS
AOS.init();

// Styled Components
const TopBar = styled.div`
  background-color: #004080;
  color: white;
  padding: 5px 20px;
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 0.9rem;

  a {
    color: white;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: #ddd;
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  a {
    color: white;
    font-size: 1.2rem;
    transition: color 0.3s ease;

    &:hover {
      color: #ddd;
    }
  }
`;

const Navbar = styled.nav`
  background: linear-gradient(45deg, #283c86, #45a247);
  color: white;
  padding: 10px 20px;
  width: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
`;

const Logo = styled.div`
  font-size: 2rem;
  color: white;
  padding: 10px;
  cursor: pointer;
  transition: color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    color: #fff;
    transform: scale(1.1);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const NavList = styled.ul`
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 20px;
`;

const NavItem = styled.li`
  margin: 0;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1rem;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  position: relative;
  transition: color 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: white;
    visibility: hidden;
    transform: scaleX(0);
    transition: all 0.3s ease-in-out;
  }

  &:hover::before {
    visibility: visible;
    transform: scaleX(1);
  }

  &:hover {
    color: #fff;
  }
`;


function Header({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <>
    <TopBar>
        <ContactInfo>
          <a href="tel:+1234567890"><FontAwesomeIcon icon={faPhone} /> +91 9851241219</a>
          <a href="mailto:info@newaiworld.com"><FontAwesomeIcon icon={faEnvelope} /> subo2356@gmail.com.com</a>
        </ContactInfo>
        <SocialIcons>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faFacebook} /></a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faTwitter} /></a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faLinkedin} /></a>
        </SocialIcons>
    </TopBar>
    <Navbar>
        <Logo data-aos="fade-right">New AI World</Logo>
        <NavList>
          <NavItem><NavLink to="/"><FontAwesomeIcon icon={faHome} /> Home</NavLink></NavItem>
          <NavItem><NavLink to="/ai-features"><FontAwesomeIcon icon={faBrain} /> AI-Features</NavLink></NavItem>
          {isAuthenticated ? (
            <>
              <NavItem><NavLink to="/user-profile"><FontAwesomeIcon icon={faUser} /> User profile</NavLink></NavItem>
              <NavItem><NavLink to="/dashboard"><FontAwesomeIcon icon={faUser} /> Dashboard</NavLink></NavItem>
              <NavItem><NavLink to="/login" onClick={handleLogout}><FontAwesomeIcon icon={faSignOutAlt} /> Logout</NavLink></NavItem>
            </>
          ) : (
            <>
              <NavItem><NavLink to="/about"><FontAwesomeIcon icon={faInfoCircle} /> About</NavLink></NavItem>
              <NavItem><NavLink to="/signup"><FontAwesomeIcon icon={faUserPlus} /> Sign Up</NavLink></NavItem>
              <NavItem><NavLink to="/login"><FontAwesomeIcon icon={faSignInAlt} /> Login</NavLink></NavItem>
            </>
          )}
        </NavList>
      </Navbar>
    </>
  );
};

export default Header;
