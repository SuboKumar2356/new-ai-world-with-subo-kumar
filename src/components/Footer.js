import React from 'react';
import { Box, Typography, Grid, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import { Phone, Email, Facebook, Twitter, Instagram } from '@mui/icons-material';

const FooterContainer = styled(Box)`
  background: linear-gradient(135deg, #3a6186, #89253e);
  color: white;
  padding: 20px 0;
  margin-top: 40px; // Add top margin to create space between content and footer
`;

const Footer = () => {
  return (
    <FooterContainer>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4} style={{ textAlign: 'center' }}>
          <IconButton color="inherit">
            <Phone />
          </IconButton>
          <Typography variant="body1">Emergency Call</Typography>
          <Typography variant="body2">+1 234 567 890</Typography>
        </Grid>
        <Grid item xs={12} md={4} style={{ textAlign: 'center' }}>
          <IconButton color="inherit">
            <Email />
          </IconButton>
          <Typography variant="body1">Email Us</Typography>
          <Typography variant="body2">contact@newaiworld.com</Typography>
        </Grid>
        <Grid item xs={12} md={4} style={{ textAlign: 'center' }}>
          <IconButton color="inherit">
            <Facebook />
          </IconButton>
          <IconButton color="inherit">
            <Twitter />
          </IconButton>
          <IconButton color="inherit">
            <Instagram />
          </IconButton>
          <Typography variant="body1">Follow Us</Typography>
        </Grid>
      </Grid>
      <Box mt={3} textAlign="center">
        <Typography variant="body1">New AI World</Typography>
        <Typography variant="body2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et.</Typography>
      </Box>
    </FooterContainer>
  );
};

export default Footer;