import * as React from 'react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Grid, Box, Typography, Paper, TextField, CssBaseline, IconButton, InputAdornment, CircularProgress} from '@mui/material';
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';
import { registerUser } from '../../redux/userRelated/userHandle';
import styled, { keyframes } from 'styled-components';
import Popup from '../../components/Popup';

const AdminRegisterPage = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false)
    const [loader, setLoader] = useState(false)
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [backendStatus, setBackendStatus] = useState("checking");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin"

    useEffect(() => {
        const checkConnection = async () => {
            try {
                const res = await fetch("http://127.0.0.1:5000/test");
                if (res.ok) setBackendStatus("online");
                else setBackendStatus("offline");
            } catch (err) {
                setBackendStatus("offline");
            }
        };
        checkConnection();
    }, []);


    const handleSubmit = (event) => {
        event.preventDefault();
        const name = event.target.adminName.value;
        const schoolName = event.target.schoolName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;

        if (!name || !schoolName || !email || !password) {
            if (!name) setAdminNameError(true);
            if (!schoolName) setSchoolNameError(true);
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            return;
        }

        const fields = { name, email, password, role, schoolName }
        setLoader(true)
        dispatch(registerUser(fields, role))
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'adminName') setAdminNameError(false);
        if (name === 'schoolName') setSchoolNameError(false);
    };

    useEffect(() => {
        if (status === 'success' || (currentUser !== null && currentRole === 'Admin')) {
            navigate('/Admin/dashboard');
        }
        else if (status === 'failed') {
            setMessage(response)
            setShowPopup(true)
            setLoader(false)
        }
        else if (status === 'error') {
            setMessage(error || "Network Error: Backend is down.")
            setShowPopup(true)
            setLoader(false)
        }
    }, [status, currentUser, currentRole, navigate, response, error]);

    return (
        <StyledContainer>
            <CssBaseline />
            <Grid container justifyContent="center" alignItems="center" sx={{ minHeight: '100vh', p: 2 }}>
                <Grid item xs={12} sm={8} md={5} lg={4}>
                    <GlassPaper elevation={0}>
                        <Box sx={{ mb: 4, textAlign: 'center' }}>
                            <IconButton onClick={() => navigate(-1)} sx={{ position: 'absolute', left: 20, top: 20, color: 'white' }}>
                                <ArrowBack />
                            </IconButton>
                            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                                Admin Register
                            </Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mb: 2 }}>
                                <StatusDot status={backendStatus} />
                                <Typography variant="caption" sx={{ opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1 }}>
                                    Server: {backendStatus}
                                </Typography>
                            </Box>

                        </Box>
                        <Box component="form" noValidate onSubmit={handleSubmit}>
                            <StyledTextField
                                margin="normal"
                                required
                                fullWidth
                                id="adminName"
                                label="Admin Name"
                                name="adminName"
                                error={adminNameError}
                                helperText={adminNameError && 'Name is required'}
                                onChange={handleInputChange}
                            />
                            <StyledTextField
                                margin="normal"
                                required
                                fullWidth
                                id="schoolName"
                                label="School Name"
                                name="schoolName"
                                error={schoolNameError}
                                helperText={schoolNameError && 'School name is required'}
                                onChange={handleInputChange}
                            />
                            <StyledTextField
                                margin="normal"
                                required
                                fullWidth
                                id="email"
                                label="Email Address"
                                name="email"
                                error={emailError}
                                helperText={emailError && 'Email is required'}
                                onChange={handleInputChange}
                            />
                            <StyledTextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                type={toggle ? 'text' : 'password'}
                                id="password"
                                error={passwordError}
                                helperText={passwordError && 'Password is required'}
                                onChange={handleInputChange}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setToggle(!toggle)} sx={{ color: 'white' }}>
                                                {toggle ? <Visibility /> : <VisibilityOff />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <RegisterButton
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 4 }}
                                disabled={loader}
                            >
                                {loader ? <CircularProgress size={24} color="inherit" /> : "Register"}
                            </RegisterButton>
                            <Box sx={{ mt: 3, textAlign: 'center' }}>
                                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                                    Already have an account?{' '}
                                    <Link to="/Adminlogin" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>
                                        Log in
                                    </Link>
                                </Typography>
                            </Box>
                        </Box>
                    </GlassPaper>
                </Grid>
            </Grid>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </StyledContainer>
    );
}

export default AdminRegisterPage

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => 
    props.status === 'online' ? '#4ade80' : 
    props.status === 'offline' ? '#f87171' : '#fbbf24'};
  box-shadow: 0 0 10px ${props => 
    props.status === 'online' ? '#4ade80' : 
    props.status === 'offline' ? '#f87171' : '#fbbf24'};
`;


const StyledContainer = styled.div`
  background: linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%);
  min-height: 100vh;
  color: white;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
    top: -200px;
    right: -200px;
  }
`;

const GlassPaper = styled(Paper)`
  padding: 60px 40px;
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 30px !important;
  color: white !important;
  animation: ${fadeIn} 0.5s ease-out;
  position: relative;
`;

const StyledTextField = styled(TextField)`
  & .MuiOutlinedInput-root {
    color: white;
    & fieldset { border-color: rgba(255, 255, 255, 0.2); border-radius: 12px; }
    &:hover fieldset { border-color: rgba(255, 255, 255, 0.4); }
    &.Mui-focused fieldset { border-color: white; }
  }
  & .MuiInputLabel-root { color: rgba(255, 255, 255, 0.5); }
  & .MuiInputLabel-root.Mui-focused { color: white; }
`;

const RegisterButton = styled(Button)`
  background: white !important;
  color: #4c1d95 !important;
  padding: 12px !important;
  border-radius: 12px !important;
  font-weight: 800 !important;
  text-transform: none !important;
  font-size: 1.1rem !important;
  &:hover { background: rgba(255, 255, 255, 0.9) !important; transform: translateY(-2px); }
  &:disabled { background: rgba(255, 255, 255, 0.3) !important; }
`;
