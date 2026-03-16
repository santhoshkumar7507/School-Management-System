import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Grid, Box, Typography, Paper, Checkbox, FormControlLabel, TextField, CssBaseline, IconButton, InputAdornment, CircularProgress } from '@mui/material';
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';
import styled, { keyframes } from 'styled-components';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const LoginPage = ({ role }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false)
    const [guestLoader, setGuestLoader] = useState(false)
    const [loader, setLoader] = useState(false)
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (role === "Student") {
            const rollNum = event.target.rollNumber.value;
            const studentName = event.target.studentName.value;
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                return;
            }
            const fields = { rollNum, studentName, password }
            setLoader(true)
            dispatch(loginUser(fields, role))
        } else {
            const email = event.target.email.value;
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                return;
            }

            const fields = { email, password }
            setLoader(true)
            dispatch(loginUser(fields, role))
        }
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'rollNumber') setRollNumberError(false);
        if (name === 'studentName') setStudentNameError(false);
    };

    const guestModeHandler = () => {
        const password = "zxc"
        if (role === "Admin") {
            const email = "yogendra@12"
            const fields = { email, password }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
        } else if (role === "Student") {
            const rollNum = "269"
            const studentName = "Thalapathy Vijay M."
            const studentPassword = "student123"
            const fields = { rollNum, studentName, password: studentPassword }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
        } else if (role === "Teacher") {
            const email = "tony@12"
            const fields = { email, password }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
        }
    }

    useEffect(() => {
        if (status === 'success' || currentUser !== null) {
            if (currentRole === 'Admin') navigate('/Admin/dashboard');
            else if (currentRole === 'Student') navigate('/Student/dashboard');
            else if (currentRole === 'Teacher') navigate('/Teacher/dashboard');
        } else if (status === 'failed') {
            setMessage(response)
            setShowPopup(true)
            setLoader(false)
            setGuestLoader(false)
        } else if (status === 'error') {
            setMessage(error || "Network Error: Backend is unreachable.")
            setShowPopup(true)
            setLoader(false)
            setGuestLoader(false)
        }
    }, [status, currentRole, navigate, response, error, currentUser]);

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
                                {role} Login
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.7 }}>
                                Welcome back! Please enter your details.
                            </Typography>
                        </Box>
                        <Box component="form" noValidate onSubmit={handleSubmit}>
                            {role === "Student" ? (
                                <>
                                    <StyledTextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        id="rollNumber"
                                        label="Roll Number"
                                        name="rollNumber"
                                        type="number"
                                        error={rollNumberError}
                                        helperText={rollNumberError && 'Roll Number is required'}
                                        onChange={handleInputChange}
                                    />
                                    <StyledTextField
                                        margin="normal"
                                        required
                                        fullWidth
                                        id="studentName"
                                        label="Name"
                                        name="studentName"
                                        error={studentNameError}
                                        helperText={studentNameError && 'Name is required'}
                                        onChange={handleInputChange}
                                    />
                                </>
                            ) : (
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
                            )}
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
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                                <FormControlLabel
                                    control={<Checkbox value="remember" sx={{ color: 'rgba(255,255,255,0.5)', '&.Mui-checked': { color: 'white' } }} />}
                                    label={<Typography variant="body2" sx={{ opacity: 0.8 }}>Remember me</Typography>}
                                />
                                <Typography variant="body2" component={Link} to="#" sx={{ color: 'white', opacity: 0.8, textDecoration: 'none', '&:hover': { opacity: 1 } }}>
                                    Forgot password?
                                </Typography>
                            </Box>
                            <LoginButton
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 4 }}
                                disabled={loader || guestLoader}
                            >
                                {loader ? <CircularProgress size={24} color="inherit" /> : "Login"}
                            </LoginButton>
                            <GuestButton
                                fullWidth
                                onClick={guestModeHandler}
                                variant="outlined"
                                sx={{ mt: 2 }}
                                disabled={loader || guestLoader}
                            >
                                {guestLoader ? <CircularProgress size={24} color="inherit" /> : "Login as Guest"}
                            </GuestButton>
                            {role === "Admin" && (
                                <Box sx={{ mt: 3, textAlign: 'center' }}>
                                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                                        Don't have an account?{' '}
                                        <Link to="/Adminregister" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>
                                            Sign up
                                        </Link>
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </GlassPaper>
                </Grid>
            </Grid>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </StyledContainer>
    );
}

export default LoginPage

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`;

const StyledContainer = styled.div`
  background: linear-gradient(135deg, #1e3a8a 0%, #1e1b4b 100%);
  min-height: 100vh;
  color: white;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
    top: -200px;
    left: -200px;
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

const LoginButton = styled(Button)`
  background: white !important;
  color: #1e3a8a !important;
  padding: 12px !important;
  border-radius: 12px !important;
  font-weight: 800 !important;
  text-transform: none !important;
  font-size: 1.1rem !important;
  &:hover { background: rgba(255, 255, 255, 0.9) !important; transform: translateY(-2px); }
  &:disabled { background: rgba(255, 255, 255, 0.3) !important; }
`;

const GuestButton = styled(Button)`
  border-color: rgba(255, 255, 255, 0.3) !important;
  color: white !important;
  padding: 11px !important;
  border-radius: 12px !important;
  text-transform: none !important;
  font-size: 1rem !important;
  &:hover { border-color: white !important; background: rgba(255, 255, 255, 0.05) !important; transform: translateY(-2px); }
`;

