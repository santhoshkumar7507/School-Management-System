import { Container, Grid, Paper, Box, Typography } from '@mui/material'
import SeeNotice from '../../components/SeeNotice';
import Students from "../../assets/img1.png";
import Classes from "../../assets/img2.png";
import Teachers from "../../assets/img3.png";
import Fees from "../../assets/img4.png";
import styled from 'styled-components';
import CountUp from 'react-countup';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';
import CustomBarChart from '../../components/CustomBarChart';

const AdminHomePage = () => {
    const dispatch = useDispatch();
    const { studentsList } = useSelector((state) => state.student);
    const { sclassesList } = useSelector((state) => state.sclass);
    const { teachersList } = useSelector((state) => state.teacher);

    const { currentUser } = useSelector(state => state.user)

    const adminID = currentUser._id

    useEffect(() => {
        dispatch(getAllStudents(adminID));
        dispatch(getAllSclasses(adminID, "Sclass"));
        dispatch(getAllTeachers(adminID));
    }, [adminID, dispatch]);

    const numberOfStudents = studentsList && studentsList.length;
    const numberOfClasses = sclassesList && sclassesList.length;
    const numberOfTeachers = teachersList && teachersList.length;

    const chartData = sclassesList ? sclassesList.map((sclass) => {
        const studentCount = studentsList ? studentsList.filter(student => student.sclass && student.sclass._id === sclass._id).length : 0;
        return { name: sclass.sclassName, count: studentCount };
    }) : [];

    return (
        <>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={3}>
                        <StyledPaper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <img src={Students} alt="Students" style={{ width: '50px', filter: 'brightness(0) invert(1)' }} />
                                <Box>
                                    <Title style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Total Students</Title>
                                    <Data start={0} end={numberOfStudents} duration={2.5} style={{ color: 'white' }} />
                                </Box>
                            </Box>
                        </StyledPaper>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <StyledPaper sx={{ background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <img src={Classes} alt="Classes" style={{ width: '50px', filter: 'brightness(0) invert(1)' }} />
                                <Box>
                                    <Title style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Total Classes</Title>
                                    <Data start={0} end={numberOfClasses} duration={2.5} style={{ color: 'white' }} />
                                </Box>
                            </Box>
                        </StyledPaper>
                    </Grid>
                    <Grid item xs={12} md={3} >
                        <StyledPaper sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <img src={Teachers} alt="Teachers" style={{ width: '50px', filter: 'brightness(0) invert(1)' }} />
                                <Box>
                                    <Title style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Total Teachers</Title>
                                    <Data start={0} end={numberOfTeachers} duration={2.5} style={{ color: 'white' }} />
                                </Box>
                            </Box>
                        </StyledPaper>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <StyledPaper sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <img src={Fees} alt="Fees" style={{ width: '50px', filter: 'brightness(0) invert(1)' }} />
                                <Box>
                                    <Title style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>Fees Collection</Title>
                                    <Data start={0} end={23000} duration={2.5} prefix="$" style={{ color: 'white' }} />
                                </Box>
                            </Box>
                        </StyledPaper>
                    </Grid>

                    <Grid item xs={12} lg={8}>
                        <CustomBarChart 
                            data={chartData} 
                            title="Students Per Class" 
                            dataKey="count" 
                        />
                    </Grid>

                    <Grid item xs={12} lg={4}>
                        <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', borderRadius: '15px', height: '100%', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)' }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Notices</Typography>
                            <SeeNotice />
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </>
    );
};


const StyledPaper = styled(Paper)`
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 120px;
  justify-content: center;
  align-items: center;
  text-align: center;
  border-radius: 15px;
  box-shadow: 0 4px 20px 0 rgba(0,0,0,0.1);
  transition: transform 0.3s ease-in-out;
  &:hover {
    transform: scale(1.03);
  }
`;

const Title = styled.p`
  font-size: 1rem;
  font-weight: 500;
`;

const Data = styled(CountUp)`
  font-size: 1.8rem;
  font-weight: 700;
`;

export default AdminHomePage