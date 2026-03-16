import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Card, CardContent, Typography, Grid, Box, Avatar, Container, Paper, Divider, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from '../../redux/userRelated/userHandle';
import CakeIcon from '@mui/icons-material/Cake';
import WcIcon from '@mui/icons-material/Wc';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import HomeIcon from '@mui/icons-material/Home';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SchoolIcon from '@mui/icons-material/School';
import KeyIcon from '@mui/icons-material/VpnKey';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const StudentProfile = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const sclassName = currentUser.sclassName;
  const studentSchool = currentUser.school;

  const [img, setImg] = useState(currentUser.profilePicture || "");

  const dob = "March 16, 2011";

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImg(base64String);
        dispatch(updateUser({ profilePicture: base64String }, currentUser._id, "Student"));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <PageWrapper>
      <Container maxWidth="md">
        <ProfileHeader elevation={5}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4} display="flex" justifyContent="center">
              <Box position="relative">
                <StyledAvatar src={img || ""}>
                  {!img && String(currentUser.name).charAt(0)}
                </StyledAvatar>
                <UploadButton component="label">
                  <PhotoCameraIcon />
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </UploadButton>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Box textAlign={{ xs: 'center', md: 'left' }}>
                <Typography variant="h3" component="h1" fontWeight="700" color="white" gutterBottom>
                  {currentUser.name}
                </Typography>
                <BadgeContainer>
                  <InfoBadge>
                    <KeyIcon fontSize="small" />
                    <span>Roll No: {currentUser.rollNum}</span>
                  </InfoBadge>
                  <InfoBadge>
                    <SchoolIcon fontSize="small" />
                    <span>{sclassName.sclassName}</span>
                  </InfoBadge>
                </BadgeContainer>
                <Typography variant="h6" color="rgba(255,255,255,0.8)" mt={2}>
                  {studentSchool.schoolName}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </ProfileHeader>

        <GlassCard>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="600" color="#1e293b" gutterBottom>
              Personal Information
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={4}>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#ec4899">
                    <CakeIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Date of Birth</InfoLabel>
                    <InfoValue>{dob} (15 Years Old)</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#3b82f6">
                    <WcIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Gender</InfoLabel>
                    <InfoValue>Male</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#f59e0b">
                    <EmailIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Email</InfoLabel>
                    <InfoValue>student.{currentUser.rollNum}@example.com</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#10b981">
                    <PhoneIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Phone</InfoLabel>
                    <InfoValue>+91 (987) 654-3210</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#8b5cf6">
                    <HomeIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Address</InfoLabel>
                    <InfoValue>42 Knowledge Avenue, Chennai, TN</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#ef4444">
                    <LocalHospitalIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Emergency Contact</InfoLabel>
                    <InfoValue>+91 (999) 888-7777</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
            </Grid>
          </CardContent>
        </GlassCard>
      </Container>
    </PageWrapper>
  );
};

export default StudentProfile;

// --- Styled Components ---

const UploadButton = styled(IconButton)`
  position: absolute !important;
  bottom: 5px;
  right: 5px;
  background-color: #ffffff !important;
  color: #1e40af !important;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1) !important;
  padding: 10px !important;
  
  &:hover {
    background-color: #f8fafc !important;
    transform: scale(1.1);
  }
`;

// --- Styled Components ---

const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 40px 0;
  background: linear-gradient(135deg, #f0fdf4 0%, #dbeafe 100%);
`;

const ProfileHeader = styled(Paper)`
  position: relative;
  overflow: hidden;
  padding: 40px;
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  border-radius: 24px !important;
  margin-bottom: 30px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
`;

const StyledAvatar = styled(Avatar)`
  width: 140px !important;
  height: 140px !important;
  font-size: 4rem !important;
  background-color: #ffffff !important;
  color: #1e40af !important;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1) !important;
  border: 4px solid rgba(255, 255, 255, 0.3);
`;

const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  justify-content: center;
  
  @media (min-width: 900px) {
    justify-content: flex-start;
  }
`;

const InfoBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 6px 16px;
  border-radius: 30px;
  color: white;
  font-weight: 500;
  font-size: 0.95rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const GlassCard = styled(Card)`
  background: rgba(255, 255, 255, 0.7) !important;
  backdrop-filter: blur(16px);
  border-radius: 24px !important;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05) !important;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 16px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.9);
    transform: translateY(-2px);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background-color: ${(props) => props.color}20; // 20 adds opacity in hex
  color: ${(props) => props.color};
  
  svg {
    font-size: 1.8rem;
  }
`;

const InfoLabel = styled.div`
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
`;

const InfoValue = styled.div`
  font-size: 1.1rem;
  color: #1e293b;
  font-weight: 500;
`;