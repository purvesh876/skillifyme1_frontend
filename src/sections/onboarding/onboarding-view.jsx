import { useState, useEffect, useRef } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { alpha, useTheme } from '@mui/material/styles';
import Snackbar from '@mui/material/Snackbar';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

import { useParams, useSearchParams } from 'react-router-dom';

import { faker } from '@faker-js/faker';

import { MuiTelInput } from 'mui-tel-input'
import axios from 'axios';

import { useRouter } from 'src/routes/hooks';

import { bgGradient } from 'src/theme/css';

import Logo from 'src/components/logo';
import MainLogo from 'src/assets/logo.png';

import SuccessCard from './success-card';
import { API_SERVICE } from '../../config';
import { Button, Paper } from '@mui/material';

function extractNumber(str) {
  // Remove all non-digit characters except commas
  const numWithCommas = str.replace(/[^0-9,]/g, '');
  
  // Remove commas and convert the remaining string to a number
  const num = parseInt(numWithCommas.replace(/,/g, ''));
  
  return num;
}

function isValidEmail(email) {
  // Regular expression pattern for email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Test the email against the pattern
  return emailPattern.test(email);
}

function isValidPhoneNumberLength(phoneNumber) {
  // Remove any non-digit characters from the phone number
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  
  // Check if the length of the digits is within the valid range
  const isValid = digitsOnly.length >= 10 && digitsOnly.length <= 15;
  
  return isValid;
}

// New course options with enhanced descriptions
const courseOptions = [
  { 
    id: 'cpp', 
    name: 'C++ Zero to Hero', 
    price: 4500, 
    displayText: 'C++ Zero to Hero',
    description: 'Master C++ programming from fundamentals to advanced concepts',
    duration: '12 weeks',
    level: 'Beginner to Advanced'
  },
  { 
    id: 'python', 
    name: 'Python to ML Pathway', 
    price: 5500, 
    displayText: 'Python to ML Pathway',
    description: 'Complete Python programming with Machine Learning specialization',
    duration: '16 weeks',
    level: 'Beginner to Advanced'
  },
  { 
    id: 'devsecops', 
    name: 'DevSecops Workshop', 
    price: 6500, 
    displayText: 'DevSecops Workshop',
    description: 'Learn DevOps with integrated security practices',
    duration: '14 weeks',
    level: 'Intermediate to Advanced'
  }
];

export default function OnBoardingView() {
  let { courseType } = useParams();
  const [searchParams] = useSearchParams();
  const ambasadorId = searchParams.get('a') || "NA";
  
  const theme = useTheme();
  const router = useRouter();
  const confirmationRef = useRef(null);

  // Updated initial state - start with no selection
  const [packagePlan, setpackagePlan] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Add state for course modes (Online/Offline)
  const [courseModes, setCourseModes] = useState({
    cpp: 'Online',
    python: 'Online',
    devsecops: 'Online'
  });

  const handlePackage = (event) => {
    const selectedDisplayText = event.target.value;
    const course = courseOptions.find(c => c.displayText === selectedDisplayText);
    setpackagePlan(selectedDisplayText);
    setSelectedCourse(course);
  };

  // Handle mode change for each course
  const handleModeChange = (courseId, mode) => {
    setCourseModes(prev => ({
      ...prev,
      [courseId]: mode
    }));
  };

  const [step, setstep] = useState(1);
  const [isLoading, setisLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const [fullName, setfullName] = useState('');
  const [userId, setuserId] = useState('');
  
  const [email, setemail] = useState('');
  const [institutionName, setinstitutionName] = useState('');
  const [referalCode, setreferalCode] = useState('');
  const [referalCodeDiscount, setreferalCodeDiscount] = useState(0);

  const [phone, setphone] = useState('');
  const [message, setmessage] = useState('');
  const [post, setpost] = useState({});

  const [course, setcourse] = useState('B.Tech');

  // Updated useEffect to handle different route cases
  useEffect(() => {
    if (courseType === "all") {
      // For /onboarding/all - user has to select, so no default selection
      setpackagePlan('');
      setSelectedCourse(null);
    } else if (courseType === "cplus") {
      // For /onboarding/cplus - default to C++ course
      const cppCourse = courseOptions.find(c => c.id === 'cpp');
      setpackagePlan(cppCourse.displayText);
      setSelectedCourse(cppCourse);
    } else if (courseType === "python") {
      // For /onboarding/python - default to Python course
      const pythonCourse = courseOptions.find(c => c.id === 'python');
      setpackagePlan(pythonCourse.displayText);
      setSelectedCourse(pythonCourse);
    } else if (courseType === "dev") {
      // For /onboarding/dev - default to DevSecOps course
      const devsecOpsCourse = courseOptions.find(c => c.id === 'devsecops');
      setpackagePlan(devsecOpsCourse.displayText);
      setSelectedCourse(devsecOpsCourse);
    } else {
      // For all other routes - no default selection (like /onboarding/all)
      setpackagePlan('');
      setSelectedCourse(null);
    }
  }, [courseType]);

  const handleChangeCourse = (event) => {
    setcourse(event.target.value);
  };

  const [state, setState] = useState(false);

  const handleClick = () => {
    setState(true);
  };
  const handleClose = () => {
    setState(false);
  };

  const handleChangePhone = (newphone) => {
    setphone(newphone)
  }

  function loadScript(src) {
      return new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = src;
          script.onload = () => {
              resolve(true);
          };
          script.onerror = () => {
              resolve(false);
          };
          document.body.appendChild(script);
      });
  }

  // Screenshot and download functionality
  const downloadConfirmation = async () => {
    setIsDownloading(true);
    
    try {
      // Check if html2canvas is available
      if (typeof window !== 'undefined' && window.html2canvas) {
        // Use html2canvas if available
        const canvas = await window.html2canvas(confirmationRef.current, {
          backgroundColor: '#ffffff',
          scale: 2,
          useCORS: true,
          allowTaint: true
        });
        
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `SkillifyMe_Confirmation_${fullName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          
          handleClick();
          setmessage('Confirmation downloaded successfully!');
        }, 'image/png');
      } else {
        // Fallback: Create a text-based confirmation
        const confirmationText = `
SKILLIFYME - COURSE REGISTRATION CONFIRMATION

Student Name: ${fullName}
Email: ${email}
Course: ${selectedCourse ? selectedCourse.name : 'N/A'}
Mode: ${selectedCourse ? courseModes[selectedCourse.id] : 'N/A'}
User ID: ${userId}
Registration Date: ${new Date().toLocaleDateString()}
Institution: ${institutionName}
Phone: ${phone}

Next Steps:
• Please submit this details to the person incharge
• Keep your User ID safe for future reference

Thank you for choosing SkillifyMe!
Visit: https://www.skillifyme.tech
        `;
        
        const blob = new Blob([confirmationText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `SkillifyMe_Confirmation_${fullName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        handleClick();
        setmessage('Confirmation details downloaded successfully!');
      }
    } catch (error) {
      console.error('Error generating confirmation:', error);
      handleClick();
      setmessage('Failed to download confirmation. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const submitDetail = async () => {
    if (fullName.length === 0 || email.length === 0 || institutionName.length === 0 || phone.length === 0) {
      handleClick();
      setmessage('Please fill out all required fields.')
      return;
    }

    if (!isValidEmail(email)) {
      handleClick();
      setmessage('Please enter a valid email address.')
      return;
    }

    if (!isValidPhoneNumberLength(phone)) {
      handleClick();
      setmessage('Please enter a valid phone number.')
      return;
    }

    if (step === 1) {
      if (referalCode === "PIET25" || referalCode === "MAYANK") {
        setreferalCodeDiscount(2000);
      } else if (referalCode === "RA") {
        setreferalCodeDiscount(4000);
      } else {
          handleClick();
          setmessage('Invalid Referral Code. Please check and try again.');
          return;
      }
      
      setstep(2);
      return;
    }

    if (step === 2) {
      // Add course selection validation
      if (!selectedCourse) {
        handleClick();
        setmessage('Please select a course to continue.');
        return;
      }
    }

    setisLoading(true);
    const res = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        setisLoading(false);
        return;
    }

    // Calculate final amount with null check
    let amountNumber = selectedCourse ? selectedCourse.price : 0;
    let actualNumber = amountNumber;

    // Apply referral discount
    if (referalCode === "PIET25" || referalCode === "MAYANK") {
      actualNumber = amountNumber - 2000;
    } else if (referalCode === "RA") {
      actualNumber = 2;
    }

    console.log("Original Amount:", amountNumber);
    console.log("Final Amount after discount:", actualNumber);

    var packageData = {
      amount: actualNumber,
      courseName: selectedCourse ? selectedCourse.name : '',
      courseId: selectedCourse ? selectedCourse.id : ''
    }
    
    try {
      const result = await axios.post(`${API_SERVICE}/api/v1/main/payments/order`, packageData);

      if (!result) {
          alert("Server error. Are you online?");
          setisLoading(false);
          return;
      }

      // Getting the order details back
      const { amount, id: order_id, currency } = result.data;
      
      const options = {
          key: "rzp_live_D6X63J6yqnZjWk", // Enter the Key ID generated from the Dashboard
          amount: amount.toString(),
          currency: currency,
          name: "SkillifyMe",
          description: "Order Transaction",
          image: Logo,
          order_id: order_id,
          method: {
            "netbanking": "1",
            "card": "1",
            "upi": "1",
            "wallet": "1"
          },
          handler: async function (response) {
              const data = {
                  orderCreationId: order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpayOrderId: response.razorpay_order_id,
                  razorpaySignature: response.razorpay_signature,
                  fullName,
                  email,
                  phone,
                  institutionName,
                  packagePlan: selectedCourse ? `${selectedCourse.name} - ${courseModes[selectedCourse.id]}` : '',
                  course,
                  ambasadorId,
                  referalCode,
                  // Updated to use the selected mode for the chosen course
                  ccsmode: selectedCourse?.id === 'cpp' ? courseModes.cpp : 'Online',
                  dsamode: selectedCourse?.id === 'python' ? courseModes.python : 'Online',
                  mlmode: selectedCourse?.id === 'devsecops' ? courseModes.devsecops : 'Online'
              };

              try {
                const result = await axios.post(`${API_SERVICE}/api/v1/main/payments/success`, data);

                if ( result.data.msg === "success" ) {
                  setstep(3);
                  localStorage.setItem("userId", result.data.userId);
                  setuserId(result.data.userId);
                  setpost({
                    cover: `/assets/images/covers/cover_${1}.jpg`,
                    title: fullName,
                    createdAt: faker.date.past(),
                    view: faker.number.int(99999),
                    comment: faker.number.int(99999),
                    share: faker.number.int(99999),
                    favorite: faker.number.int(99999),
                    author: {
                      name: fullName,
                      avatarUrl: `/assets/images/avatars/avatar_${1}.jpg`,
                    },
                  });
                }
              } catch (error) {
                console.error("Payment success API error:", error);
                alert("Payment processed but registration failed. Please contact support.");
              }
              setisLoading(false);
          }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Order creation error:", error);
      alert("Failed to create order. Please try again.");
    }
    
    setisLoading(false);
  };

  const getCurrentStepTitle = () => {
    switch(step) {
      case 1: return "Personal Information";
      case 2: return "Course Selection";
      case 3: return "Registration Complete";
      default: return "Registration";
    }
  };

  // Custom Success Card Component (since we can't modify the imported one)
  const CustomSuccessCard = () => (
    <div ref={confirmationRef}>
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 4, 
          textAlign: 'center',
          bgcolor: 'background.paper',
          border: '2px solid',
          borderColor: 'success.main'
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" color="success.main" fontWeight="700" sx={{ mb: 1 }}>
            🎉 Registration Successful!
          </Typography>
          <Typography variant="h6" color="text.primary" fontWeight="600">
            Welcome to SkillifyMe, {fullName}!
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Stack spacing={2} textAlign="left">
          <Box>
            <Typography variant="body2" color="text.secondary">Student Name:</Typography>
            <Typography variant="body1" fontWeight="600">{fullName}</Typography>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary">Email:</Typography>
            <Typography variant="body1" fontWeight="600">{email}</Typography>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary">Course Enrolled:</Typography>
            <Typography variant="body1" fontWeight="600">{selectedCourse ? selectedCourse.name : 'N/A'}</Typography>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary">Learning Mode:</Typography>
            <Typography variant="body1" fontWeight="600" color="primary.main">
              {selectedCourse ? courseModes[selectedCourse.id] : 'N/A'}
            </Typography>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary">User ID:</Typography>
            <Typography variant="body1" fontWeight="600" color="primary.main">{userId}</Typography>
          </Box>
          
          <Box>
            <Typography variant="body2" color="text.secondary">Registration Date:</Typography>
            <Typography variant="body1" fontWeight="600">{new Date().toLocaleDateString()}</Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Alert severity="success" sx={{ textAlign: 'left', borderRadius: 2 }}>
          <Typography variant="body2">
            <strong>Next Steps:</strong><br />
            • Course will start as per the schedule communicated<br />
            • Keep your User ID safe for future reference
          </Typography>
        </Alert>
      </Paper>
    </div>
  );

  const renderForm = (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={state}
        onClose={handleClose}
        autoHideDuration={4000}
        sx={{ top: { xs: 100, sm: 24 } }}
      >
        <Alert onClose={handleClose} severity={message.includes('Success') || message.includes('downloaded') ? 'success' : 'error'} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>

      {/* Progress Indicator */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" fontWeight="600" textAlign="center" sx={{ mb: 2 }}>
          {getCurrentStepTitle()}
        </Typography>
        <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
          {[1, 2, 3].map((stepNumber) => (
            <Box key={stepNumber} display="flex" alignItems="center">
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: step >= stepNumber ? 'primary.main' : 'grey.300',
                  color: step >= stepNumber ? 'white' : 'grey.600',
                  fontWeight: '600',
                  fontSize: '14px'
                }}
              >
                {stepNumber}
              </Box>
              {stepNumber < 3 && (
                <Box
                  sx={{
                    width: 40,
                    height: 2,
                    bgcolor: step > stepNumber ? 'primary.main' : 'grey.300',
                    mx: 1
                  }}
                />
              )}
            </Box>
          ))}
        </Box>
      </Box>

      <Stack spacing={3}>
        {
          step === 1 ? (
            <>
              <TextField 
                value={fullName} 
                onChange={(e) => setfullName(e.target.value)} 
                name="fullname" 
                label="Full Name" 
                required 
                variant="outlined"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />

              <TextField 
                value={email} 
                onChange={(e) => setemail(e.target.value)} 
                name="email" 
                label="Email Address" 
                type="email"
                required 
                variant="outlined"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />

              <TextField 
                value={institutionName} 
                onChange={(e) => setinstitutionName(e.target.value)} 
                name="institution" 
                label="Institution/College Name" 
                required 
                variant="outlined"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />

              <MuiTelInput 
                defaultCountry='IN' 
                value={phone} 
                onChange={handleChangePhone}
                label="Phone Number"
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />

              <FormControl fullWidth>
                <InputLabel id="course-select-label">Current Course</InputLabel>
                <Select
                  labelId="course-select-label"
                  id="course-select"
                  value={course}
                  label="Current Course"
                  onChange={handleChangeCourse}
                  sx={{
                    borderRadius: 2,
                  }}
                >
                  <MenuItem value="B.Tech">B.Tech</MenuItem>
                  <MenuItem value="M.Tech">M.Tech</MenuItem>
                  <MenuItem value="BCA">BCA</MenuItem>
                  <MenuItem value="MCA">MCA</MenuItem>
                  <MenuItem value="BSc.">BSc.</MenuItem>
                  <MenuItem value="MSc.">MSc.</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>

              <TextField 
                value={referalCode} 
                onChange={(e) => setreferalCode(e.target.value)} 
                name="referalCode" 
                label="Referral Code (Optional)" 
                variant="outlined"
                fullWidth
                placeholder="Enter PIET25 or MAYANK for discount"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
              
              {(referalCode === "PIET25" || referalCode === "MAYANK") && (
                <Alert severity="success" sx={{ borderRadius: 2 }}>
                  <Typography variant="body2">
                    Great! You'll get ₹2,000 discount on your selected course.
                  </Typography>
                </Alert>
              )}
            </>
          ) : step === 2 ? (
            <>
              {(referalCode === "PIET25" || referalCode === "MAYANK") && (
                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 3, 
                    bgcolor: 'success.light', 
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'success.main'
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography variant="h6" color="success.dark" fontWeight="600">
                        Referral Discount Applied!
                      </Typography>
                      <Typography variant="body2" color="success.dark">
                        You've saved ₹2,000 with code {referalCode}
                      </Typography>
                    </Box>
                    <Chip 
                      label="₹2,000 OFF" 
                      color="success" 
                      sx={{ fontWeight: '600', fontSize: '14px' }}
                    />
                  </Stack>
                </Paper>
              )}
              
              <FormControl sx={{ mt: 2 }}>
                <FormLabel 
                  sx={{ 
                    mb: 3, 
                    fontSize: '18px', 
                    fontWeight: '600',
                    color: 'text.primary'
                  }} 
                  id="course-selection-group"
                >
                  Choose Your Training Program
                </FormLabel>
                
                <RadioGroup
                  aria-labelledby="course-selection-group"
                  name="course-selection"
                  value={packagePlan}
                  onChange={handlePackage}
                >
                  {courseOptions.map((courseOption, index) => (
                    <Paper 
                      key={courseOption.id} 
                      elevation={packagePlan === courseOption.displayText ? 8 : 1}
                      sx={{ 
                        p: 3, 
                        mb: 2, 
                        borderRadius: 3,
                        border: '2px solid',
                        borderColor: packagePlan === courseOption.displayText ? 'primary.main' : 'transparent',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        '&:hover': {
                          elevation: 4,
                          borderColor: 'primary.light'
                        }
                      }}
                      onClick={() => {
                        setpackagePlan(courseOption.displayText);
                        setSelectedCourse(courseOption);
                      }}
                    >
                      <FormControlLabel 
                        value={courseOption.displayText} 
                        control={<Radio sx={{ display: 'none' }} />} 
                        label=""
                        sx={{ m: 0, width: '100%' }}
                      />
                      
                      <Stack spacing={2}>
                        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                          <Box flex={1}>
                            <Typography variant="h6" fontWeight="600" color="text.primary">
                              {courseOption.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 1 }}>
                              {courseOption.description}
                            </Typography>
                          </Box>
                          <Box textAlign="right" ml={2}>
                            <Typography variant="h5" fontWeight="700" color="primary.main">
                              ₹{((referalCode === "PIET25" || referalCode === "MAYANK") ? courseOption.price - 2000 : courseOption.price).toLocaleString()}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Learning Mode Selection */}
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="body2" fontWeight="600" color="text.primary" sx={{ mb: 1 }}>
                            Learning Mode:
                          </Typography>
                          <RadioGroup
                            row
                            value={courseModes[courseOption.id]}
                            onChange={(e) => handleModeChange(courseOption.id, e.target.value)}
                            onClick={(e) => e.stopPropagation()} // Prevent card selection when clicking mode
                          >
                            <FormControlLabel 
                              value="Online" 
                              control={<Radio size="small" />} 
                              label={
                                <Box display="flex" alignItems="center" gap={1}>
                                  <Typography variant="body2">💻 Online</Typography>
                                </Box>
                              }
                              sx={{ mr: 3 }}
                            />
                            <FormControlLabel 
                              value="Offline" 
                              control={<Radio size="small" />} 
                              label={
                                <Box display="flex" alignItems="center" gap={1}>
                                  <Typography variant="body2">🏫 Offline</Typography>
                                </Box>
                              }
                            />
                          </RadioGroup>
                        </Box>
                      </Stack>
                    </Paper>
                  ))}
                </RadioGroup>
              </FormControl>

              {/* Price Summary */}
              {selectedCourse && (
                <Paper 
                  elevation={2} 
                  sx={{ 
                    p: 3, 
                    borderRadius: 3,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  <Typography variant="h6" fontWeight="600" sx={{ mb: 2 }}>
                    Order Summary
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <Stack spacing={1}>
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="body1">
                        {selectedCourse.name}
                      </Typography>
                      <Typography variant="body1" fontWeight="500">
                        ₹{selectedCourse.price.toLocaleString()}
                      </Typography>
                    </Box>
                    
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Learning Mode:
                      </Typography>
                      <Typography variant="body2" fontWeight="500" color="primary.main">
                        {courseModes[selectedCourse.id] === 'Online' ? '💻 Online' : '🏫 Offline'}
                      </Typography>
                    </Box>
                    
                    {(referalCode === "PIET25" || referalCode === "MAYANK") && (
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="body1" color="success.main">
                          Referral Discount ({referalCode})
                        </Typography>
                        <Typography variant="body1" color="success.main" fontWeight="500">
                          -₹2,000
                        </Typography>
                      </Box>
                    )}
                    
                    <Divider sx={{ my: 1 }} />
                    
                    <Box display="flex" justifyContent="space-between">
                      <Typography variant="h6" fontWeight="600">
                        Total Amount
                      </Typography>
                      <Typography variant="h6" fontWeight="700" color="primary.main">
                        ₹{((referalCode === "PIET25" || referalCode === "MAYANK") ? selectedCourse.price - 2000 : selectedCourse.price).toLocaleString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              )}
            </>
          ) : step === 3 ? (
            <>
              <CustomSuccessCard />
              
              {/* Download Button */}
              <LoadingButton
                fullWidth
                size="large"
                loading={isDownloading}
                variant="contained"
                color="success"
                onClick={downloadConfirmation}
                sx={{
                  mt: 3,
                  py: 1.5,
                  borderRadius: 3,
                  fontSize: '16px',
                  fontWeight: '600',
                  textTransform: 'none'
                }}
              >
                📸 Download Confirmation
              </LoadingButton>
            </>
          ) : null
        }
      </Stack>

      <LoadingButton
        sx={{
          display: step === 3 ? "none" : "",
          mt: 4,
          py: 1.5,
          borderRadius: 3,
          fontSize: '16px',
          fontWeight: '600',
          textTransform: 'none'
        }}
        fullWidth
        size="large"
        loading={isLoading}
        type="submit"
        variant="contained"
        color="primary"
        onClick={submitDetail}
      >
        { step === 1 ? "Continue to Course Selection" : "Proceed to Payment" }
      </LoadingButton>

      {step !== 3 && (
        <Button
          size='large'
          sx={{
            mt: 2,
            py: 1.5,
            borderRadius: 3,
            fontSize: '16px',
            fontWeight: '500',
            textTransform: 'none'
          }}
          type="button"
          color="inherit"
          variant="outlined"
          fullWidth
          href="https://www.skillifyme.co.in/trainings.html"
        >
          Back to Home
        </Button>
      )}
      
      {
        step === 2 ? (
          <Button
            fullWidth
            size="large"
            type="button"
            variant="text"
            color="inherit"
            onClick={() => setstep(1)}
            sx={{
              mt: 1,
              py: 1.5,
              borderRadius: 3,
              fontSize: '16px',
              fontWeight: '500',
              textTransform: 'none'
            }}
          >
            ← Back to Personal Information
          </Button>
        ) : null
      }
    </>
  );

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.background.default, 0.95),
        }),
        minHeight: '100vh',
        py: 4
      }}
    >
      <Logo
        sx={{
          position: 'fixed',
          top: { xs: 16, md: 24 },
          left: { xs: 16, md: 24 },
          zIndex: 1000
        }}
      />

      <Stack alignItems="center" justifyContent="center" sx={{ minHeight: '100vh', px: 2 }}>
        <Card
          elevation={12}
          sx={{
            p: { xs: 3, sm: 4 },
            width: '100%',
            maxWidth: 600,
            borderRadius: 4,
            bgcolor: 'background.paper'
          }}
        >
          <Stack alignItems="center" justifyContent="center" sx={{ mb: 4 }}>
            <Box
              component="img"
              src={MainLogo}
              sx={{ 
                width: { xs: "50%", sm: "40%" }, 
                height: "auto", 
                cursor: 'pointer',
                mb: 2
              }}
            />
          </Stack>

          {renderForm}
        </Card>
      </Stack>
    </Box>
  );
}