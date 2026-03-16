import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Typography,
} from '@mui/material';
import { AccountCircle, School, Group } from '@mui/icons-material';
import styled, { keyframes } from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const password = "zxc"

  const { status, currentUser, currentRole, error } = useSelector(state => state.user);;

  const [loader, setLoader] = useState(false)
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Adminlogin');
      }
    }

    else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1"
        const studentName = "Dipesh Awasthi"
        const fields = { rollNum, studentName, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Studentlogin');
      }
    }

    else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Teacherlogin');
      }
    }
  }

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      if (currentRole === 'Admin') {
        navigate('/Admin/dashboard');
      }
      else if (currentRole === 'Student') {
        navigate('/Student/dashboard');
      } else if (currentRole === 'Teacher') {
        navigate('/Teacher/dashboard');
      }
    }
    else if (status === 'error') {
      setLoader(false)
      setMessage(error || "Network Error: Backend might be down or unreachable.")
      setShowPopup(true)
    }
  }, [status, currentRole, navigate, currentUser, error]);

  return (
    <StyledContainer>
      <Box sx={{ zIndex: 1, textAlign: 'center', mb: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', mb: 2 }}>
            Who are you?
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Choose your role to continue
          </Typography>
      </Box>
      <Container maxWidth="lg" sx={{ zIndex: 1 }}>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <StyledCard onClick={() => navigateHandler("Admin")}>
                <IconWrapper>
                  <AccountCircle fontSize="inherit" />
                </IconWrapper>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Admin
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Login as an administrator to manage school data, faculty, and students.
                </Typography>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StyledCard onClick={() => navigateHandler("Student")}>
                <IconWrapper>
                  <School fontSize="inherit" />
                </IconWrapper>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Student
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Login as a student to view your attendance, marks, and track your progress.
                </Typography>
            </StyledCard>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StyledCard onClick={() => navigateHandler("Teacher")}>
                <IconWrapper>
                  <Group fontSize="inherit" />
                </IconWrapper>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Teacher
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Login as a teacher to manage classes, take attendance, and provide feedback.
                </Typography>
            </StyledCard>
          </Grid>
        </Grid>
      </Container>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(5px)' }}
        open={loader}
      >
        <CircularProgress color="inherit" />
        <Typography variant="h6" sx={{ ml: 2 }}>Logging you in...</Typography>
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </StyledContainer>
  );
};

export default ChooseUser;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const StyledContainer = styled.div`
  background: linear-gradient(135deg, #1a237e 0%, #3f51b5 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    top: -100px;
    right: -100px;
  }
`;

const StyledCard = styled(Paper)`
  padding: 40px 30px;
  text-align: center;
  background: rgba(255, 255, 255, 0.1) !important;
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  cursor: pointer;
  border-radius: 20px !important;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
  animation: ${fadeIn} 0.6s ease-out backwards;

  &:hover {
    background: rgba(255, 255, 255, 0.2) !important;
    transform: translateY(-10px);
    border-color: rgba(255, 255, 255, 0.4) !important;
    box-shadow: 0 15px 30px rgba(0,0,0,0.2) !important;
  }
`;

const IconWrapper = styled(Box)`
  font-size: 4rem;
  margin-bottom: 20px;
  color: #fff;
  display: flex;
  justify-content: center;
  transition: transform 0.3s ease;
  ${StyledCard}:hover & {
    transform: scale(1.1);
  }
`;