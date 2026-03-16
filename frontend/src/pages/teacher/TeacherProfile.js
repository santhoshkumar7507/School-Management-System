import React, { useState } from 'react';
import styled from 'styled-components';
import { Card, CardContent, Typography, Grid, Box, Avatar, Container, Paper, Divider, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from '../../redux/userRelated/userHandle';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import BookIcon from '@mui/icons-material/Book';
import WorkIcon from '@mui/icons-material/Work';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const TeacherProfile = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const teachSclass = currentUser.teachSclass;
  const teachSubject = currentUser.teachSubject;
  const teachSchool = currentUser.school;

  const [img, setImg] = useState(currentUser.profilePicture || "");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImg(base64String);
        dispatch(updateUser({ profilePicture: base64String }, currentUser._id, "Teacher"));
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
                    <WorkIcon fontSize="small" />
                    <span>Expert Educator</span>
                  </InfoBadge>
                  <InfoBadge>
                    <SchoolIcon fontSize="small" />
                    <span>{teachSclass.sclassName}</span>
                  </InfoBadge>
                </BadgeContainer>
                <Typography variant="h6" color="rgba(255,255,255,0.8)" mt={2}>
                  {teachSchool.schoolName}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </ProfileHeader>

        <GlassCard>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight="600" color="#1e293b" gutterBottom>
              Professional Profile
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={4}>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#10b981">
                    <BookIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Specialization</InfoLabel>
                    <InfoValue>{teachSubject.subName}</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoItem>
                  <IconWrapper color="#3b82f6">
                    <EmailIcon />
                  </IconWrapper>
                  <Box>
                    <InfoLabel>Contact Email</InfoLabel>
                    <InfoValue>{currentUser.email}</InfoValue>
                  </Box>
                </InfoItem>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" color="#64748b" sx={{ fontStyle: 'italic', mt: 2 }}>
                  "Dedicated to fostering a creative and analytical learning environment at {teachSchool.schoolName}."
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </GlassCard>
      </Container>
    </PageWrapper>
  );
};

export default TeacherProfile;

// --- Styled Components ---

const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 40px 0;
  background: linear-gradient(135deg, #fef2f2 0%, #fff7ed 100%);
`;

const ProfileHeader = styled(Paper)`
  position: relative;
  overflow: hidden;
  padding: 40px;
  background: linear-gradient(135deg, #991b1b 0%, #dc2626 100%);
  border-radius: 24px !important;
  margin-bottom: 30px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1) !important;
`;

const StyledAvatar = styled(Avatar)`
  width: 140px !important;
  height: 140px !important;
  font-size: 4rem !important;
  background-color: #ffffff !important;
  color: #991b1b !important;
  border: 4px solid rgba(255, 255, 255, 0.3);
`;

const UploadButton = styled(IconButton)`
  position: absolute !important;
  bottom: 5px;
  right: 5px;
  background-color: #ffffff !important;
  color: #991b1b !important;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1) !important;
  padding: 10px !important;
  
  &:hover {
    background-color: #f8fafc !important;
    transform: scale(1.1);
  }
`;

const BadgeContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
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
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const GlassCard = styled(Card)`
  background: rgba(255, 255, 255, 0.7) !important;
  backdrop-filter: blur(16px);
  border-radius: 24px !important;
  border: 1px solid rgba(255, 255, 255, 0.5);
`;

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background-color: ${(props) => props.color}20;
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
  margin-bottom: 2px;
`;

const InfoValue = styled.div`
  font-size: 1.1rem;
  color: #1e293b;
  font-weight: 500;
`;