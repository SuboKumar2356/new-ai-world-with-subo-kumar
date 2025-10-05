import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Typography, CircularProgress, Grid, Paper, Button,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Slider, TextField, IconButton
} from '@mui/material';
import { SketchPicker } from 'react-color';
import styled from 'styled-components';
import { StlViewer } from 'react-stl-viewer';
import MicIcon from '@mui/icons-material/Mic';

const DashboardContainer = styled(Box)`
  padding: 20px;
`;

const StyledPaper = styled(Paper)`
  padding: 20px;
`;

const AIGodOption = styled(Paper)`
  cursor: pointer;
  padding: 10px;
  text-align: center;
  &:hover {
    background-color: #e0e0e0;
  }
`;

const StyledSTLViewer = styled(StlViewer)`
  width: 100%;
  height: 500px;
`;

function Dashboard() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stlFile, setStlFile] = useState('/stl/default.stl');
  const [openDialog, setOpenDialog] = useState(false);
  const [aiGodOptions] = useState([
    { name: 'Default', file: '/stl/default.stl' },
    { name: 'Option 1', file: '/stl/option1.stl' },
    { name: 'Option 2', file: '/stl/option2.stl' },
  ]);
  const [modelColor, setModelColor] = useState('#3a6186');
  const [modelScale, setModelScale] = useState(1);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const userId = localStorage.getItem('userId');
      const response = await fetch(`http://localhost:5000/api/auth/users/${userId}`);
      const data = await response.json();
      setUsername(data.username);
      setLoading(false);
    };

    fetchUserData();
  }, [navigate]);

  const handleChangeAIGod = async (newStlFile) => {
    const userId = localStorage.getItem('userId');
    try {
      const response = await fetch(`http://localhost:5000/api/auth/users/${userId}/update-ai-god`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ aiGodStl: newStlFile }),
      });
      if (!response.ok) {
        throw new Error('Failed to update AI God');
      }
      setStlFile(newStlFile);
      setOpenDialog(false);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleColorChange = (color) => {
    setModelColor(color.hex);
  };

  const handleScaleChange = (event, newValue) => {
    setModelScale(newValue);
  };

  const handleChatSubmit = async () => {
    if (chatMessage.trim() !== '') {
      setChatHistory(prev => [...prev, { user: true, message: chatMessage }]);
      
      try {
        const response = await fetch('http://localhost:5000/api/auth/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message: chatMessage }),
        });
        
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        setChatHistory(prev => [...prev, { user: false, message: data.response }]);
      } catch (error) {
        console.error('Error:', error);
        setChatHistory(prev => [...prev, { user: false, message: "Sorry, I couldn't process your request." }]);
      }
      
      setChatMessage('');
    }
  };
  const handleVoiceCommand = () => {
    setIsListening(true);
    setTimeout(() => {
      const simulatedCommand = "Hello, AI God!";
      setChatHistory(prev => [...prev, { user: true, message: simulatedCommand }]);
      setIsListening(false);
    }, 2000);
  };

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <DashboardContainer>
      <Typography variant="h4" component="h1" gutterBottom align="center" style={{ marginBottom: '30px' }}>
        Welcome, {username}!
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Your AI God Avatar
            </Typography>
            <StyledSTLViewer
              url={stlFile}
              modelColor={modelColor}
              backgroundColor="#f5f5f5"
              rotate={true}
              orbitControls={true}
              scale={modelScale}
            />
            <Box mt={2}>
              <Typography gutterBottom>Color</Typography>
              <SketchPicker 
                color={modelColor}
                onChangeComplete={handleColorChange}
              />
            </Box>
            <Box mt={2}>
              <Typography gutterBottom>Scale</Typography>
              <Slider
                value={modelScale}
                onChange={handleScaleChange}
                min={0.1}
                max={2}
                step={0.1}
                marks
                valueLabelDisplay="auto"
              />
            </Box>
            <Button 
              variant="contained" 
              color="primary" 
              style={{ marginTop: '20px' }}
              onClick={() => setOpenDialog(true)}
            >
              Change AI God
            </Button>
          </StyledPaper>
        </Grid>
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h6" gutterBottom>
              Chat with Your AI God
            </Typography>
            <Box style={{ height: '300px', overflowY: 'auto', marginBottom: '20px' }}>
              {chatHistory.map((chat, index) => (
                <Typography key={index} align={chat.user ? 'right' : 'left'}>
                  {chat.user ? 'You: ' : 'AI God: '}{chat.message}
                </Typography>
              ))}
            </Box>
            <Box display="flex">
              <TextField
                fullWidth
                variant="outlined"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
              />
              <IconButton onClick={handleVoiceCommand} disabled={isListening}>
                <MicIcon />
              </IconButton>
              <Button variant="contained" color="primary" onClick={handleChatSubmit}>
                Send
              </Button>
            </Box>
          </StyledPaper>
        </Grid>
      </Grid>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Change AI God</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            {aiGodOptions.map((option, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <AIGodOption onClick={() => handleChangeAIGod(option.file)}>
                  {option.name}
                </AIGodOption>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="primary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContainer>
  );
}

export default Dashboard;