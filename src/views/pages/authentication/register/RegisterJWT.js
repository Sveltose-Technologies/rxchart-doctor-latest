// import React from "react"
// import { Form, FormGroup, Input, Label, Button } from "reactstrap"
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy"
// import { Check } from "react-feather"
// import { connect } from "react-redux"
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions"
// import { history } from "../../../../history"

// class RegisterJWT extends React.Component {
//   state = {
//     email: "",
//     password: "",
//     name: "",
//     confirmPass: ""
//   }

//   handleRegister = e => {
//     e.preventDefault()
//     this.props.signupWithJWT(
//       this.state.email,
//       this.state.password,
//       this.state.name
//     )
//   }

//   render() {
//     return (
//       <Form action="/" onSubmit={this.handleRegister}>
//         <FormGroup className="form-label-group">
//           <Input
//             type="text"
//             placeholder="Name"
//             required
//             value={this.state.name}
//             onChange={e => this.setState({ name: e.target.value })}
//           />
//           <Label>Name</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="email"
//             placeholder="Email"
//             required
//             value={this.state.email}
//             onChange={e => this.setState({ email: e.target.value })}
//           />
//           <Label>Email</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Password"
//             required
//             value={this.state.password}
//             onChange={e => this.setState({ password: e.target.value })}
//           />
//           <Label>Password</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Confirm Password"
//             required
//             value={this.state.confirmPass}
//             onChange={e => this.setState({ confirmPass: e.target.value })}
//           />
//           <Label>Confirm Password</Label>
//         </FormGroup>
//         <FormGroup>
//           <Checkbox
//             color="primary"
//             icon={<Check className="vx-icon" size={16} />}
//             label=" I accept the terms & conditions."
//             defaultChecked={true}
//           />
//         </FormGroup>
//         <div className="d-flex justify-content-between">
//           <Button.Ripple
//             color="primary"
//             outline
//             onClick={() => {
//               history.push("/pages/login")
//             }}
//           >
//             Login
//           </Button.Ripple>
//           <Button.Ripple color="primary" type="submit">
//             Register
//           </Button.Ripple>
//         </div>
//       </Form>
//     )
//   }
// }
// const mapStateToProps = state => {
//   return {
//     values: state.auth.register
//   }
// }
// export default connect(mapStateToProps, { signupWithJWT })(RegisterJWT)



// import React, { useState } from "react";
// import { Form, FormGroup, Input, Label, Button } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Check } from "react-feather";
// import axiosConfig from "../../../../axiosConfig";
// import { useDispatch } from "react-redux";
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions";
// import { useHistory } from "react-router-dom";
// import swal from "sweetalert";

// const RegisterJWT = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     name: "",
//     confirmPassword: "", // Fixed variable name
//   });

//   const dispatch = useDispatch();
//   const history = useHistory();

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevState) => ({ ...prevState, [name]: value }));
//   };

//   const handleRegister = (e) => {
//     e.preventDefault();

//     const { email, password, name, confirmPassword } = formData;

//     if (password !== confirmPassword) {
//       swal("Error!", "Passwords do not match!", "error");
//       return;
//     }

//     axiosConfig
//       .post("/doctorPanel/signup", { email, password, name })
//       .then((response) => {
//         if (response.data?.status) {
//           swal("Success!", "Registration successful!", "success");
//           dispatch(signupWithJWT(email, password, name));
//           history.push("/pages/login");
//         } else {
//           swal("Error!", response.data?.message || "Registration failed", "error");
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//         swal("Error!", "Something went wrong. Please try again.", "error");
//       });
//   };

//   return (
//     <Form onSubmit={handleRegister}>
//       <FormGroup className="form-label-group">
//         <Input
//           type="text"
//           name="name"
//           placeholder="Name"
//           required
//           value={formData.name}
//           onChange={handleInputChange}
//         />
//         <Label>Name</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="email"
//           name="email"
//           placeholder="Email"
//           required
//           value={formData.email}
//           onChange={handleInputChange}
//         />
//         <Label>Email</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="password"
//           name="password"
//           placeholder="Password"
//           required
//           value={formData.password}
//           onChange={handleInputChange}
//         />
//         <Label>Password</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="password"
//           name="confirmPassword" // Fixed name to match state
//           placeholder="Confirm Password"
//           required
//           value={formData.confirmPassword}
//           onChange={handleInputChange}
//         />
//         <Label>Confirm Password</Label>
//       </FormGroup>
//       <FormGroup>
//         <Checkbox
//           color="primary"
//           icon={<Check className="vx-icon" size={16} />}
//           label=" I accept the terms & conditions."
//           defaultChecked={true}
//         />
//       </FormGroup>
//       <div className="d-flex justify-content-between">
//         <Button.Ripple
//           color="primary"
//           outline
//           type="button" // Ensures it doesn't trigger form submission
//           onClick={() => history.push("/pages/login")}
//         >
//           Login
//         </Button.Ripple>
//         <Button.Ripple color="primary" type="submit">
//           Register
//         </Button.Ripple>
//       </div>
//     </Form>
//   );
// };

// export default RegisterJWT;



// import React, { useState, useEffect } from "react";
// import {
//   Form, FormGroup, Input, Label, Button, Row, Col, 
//   Modal, ModalHeader, ModalBody, Card, CardBody
// } from "reactstrap";
// import { useHistory } from "react-router-dom";
// import axiosConfig from "../../../../axiosConfig";
// import Swal from "sweetalert2";
// import { Shield, Clock, User, Mail, Smartphone, MapPin, Briefcase, DollarSign } from "react-feather";

// const RegisterJWT = () => {
//   const history = useHistory();
  
//   // States
//   const [showOtpModal, setShowOtpModal] = useState(false);
//   const [timer, setTimer] = useState(60);
//   const [otp, setOtp] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // All 36+ Parameters as per your list
//   const [formData, setFormData] = useState({
//     fullname: "", email: "", mobileNumber: "", password: "", confirmPassword: "",
//     city: "", specialization: "", education: "", hospital: "", affiliations: "",
//     fromTime: "", toTime: "", physicianVisitFees: "", ratePerMin: "",
//     consultingFeesCharge: "", experience: "", rating: "0", 
//     researchAndPublications: "", personalVisitFee: "", ratePerMinChatFee: "",
//     ratePerMinVoiceFee: "", ratePerMinVideoCallFee: "", 
//     meetByPersonal: false, meetByChat: false, meetByVideo: false, meetVoiceCall: false,
//     available: "true", aboutMe: "", address: "", doctorAvailableTime: "",
//     morningTime: "", eveningTime: "", dob: "", walletBalance: "0", category: "",
//     image: null, logo: null
//   });

//   // Timer logic for OTP
//   useEffect(() => {
//     let interval;
//     if (showOtpModal && timer > 0) {
//       interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     } else if (timer === 0) {
//       clearInterval(interval);
//     }
//     return () => clearInterval(interval);
//   }, [showOtpModal, timer]);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value
//     });
//   };

//   // Step 1: Signup API /doctorPanel/signup
//   const handleSignup = async (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       Swal.fire("Warning", "Passwords do not match!", "warning");
//       return;
//     }
//     setIsSubmitting(true);
//     try {
//       const response = await axiosConfig.post("/doctorPanel/signup", formData);
//       if (response.data) {
//         setShowOtpModal(true); // Open OTP Modal
//         setTimer(60);
//         Swal.fire("OTP Sent", "Check your email for the verification code.", "success");
//       }
//     } catch (error) {
//       Swal.fire("Error", error.response?.data?.message || "Registration Failed", "error");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   // Step 2: Verify API /doctorPanel/verify
//   const handleVerify = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosConfig.post("/doctorPanel/verify", {
//         email: formData.email,
//         otp: otp
//       });
//       if (response.data) {
//         setShowOtpModal(false);
//         Swal.fire("Verified!", "Account activated successfully.", "success").then(() => {
//           history.push("/pages/login"); // Redirect to Login
//         });
//       }
//     } catch (error) {
//       Swal.fire("Error", "Invalid OTP. Please try again.", "error");
//     }
//   };

//   return (
//     <div className="p-1">
//       <Form onSubmit={handleSignup}>
//         {/* Section 1: Basic Info */}
//         <div className="mb-2">
//           <h5 className="text-primary font-weight-bold"><User size={18}/> Basic Information</h5>
//           <hr />
//           <Row>
//             <Col md="4"><FormGroup><Label>Full Name</Label><Input name="fullname" onChange={handleInputChange} required /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Email</Label><Input name="email" type="email" onChange={handleInputChange} required /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Mobile</Label><Input name="mobileNumber" onChange={handleInputChange} required /></FormGroup></Col>
//           </Row>
//           <Row>
//             <Col md="4"><FormGroup><Label>Date of Birth</Label><Input name="dob" type="date" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Password</Label><Input name="password" type="password" onChange={handleInputChange} required /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Confirm Password</Label><Input name="confirmPassword" type="password" onChange={handleInputChange} required /></FormGroup></Col>
//           </Row>
//         </div>

//         {/* Section 2: Professional Info */}
//         <div className="mb-2">
//           <h5 className="text-primary font-weight-bold"><Briefcase size={18}/> Professional Details</h5>
//           <hr />
//           <Row>
//             <Col md="4"><FormGroup><Label>Specialization</Label><Input name="specialization" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Experience (Yrs)</Label><Input name="experience" type="number" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Education</Label><Input name="education" onChange={handleInputChange} /></FormGroup></Col>
//           </Row>
//           <Row>
//             <Col md="4"><FormGroup><Label>Hospital</Label><Input name="hospital" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>City</Label><Input name="city" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="4"><FormGroup><Label>Category</Label><Input name="category" onChange={handleInputChange} /></FormGroup></Col>
//           </Row>
//         </div>

//         {/* Section 3: Consultation Fees */}
//         <div className="mb-2">
//           <h5 className="text-primary font-weight-bold"><DollarSign size={18}/> Consultation & Fees</h5>
//           <hr />
//           <Row>
//             <Col md="3"><FormGroup><Label>Personal Visit Fee</Label><Input name="personalVisitFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>Video Call Fee</Label><Input name="ratePerMinVideoCallFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>Chat Fee</Label><Input name="ratePerMinChatFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>Voice Fee</Label><Input name="ratePerMinVoiceFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//           </Row>
//           <Row className="px-1 mt-1">
//             <Col md="3"><FormGroup check inline><Label check><Input type="checkbox" name="meetByPersonal" onChange={handleInputChange} /> Personal</Label></FormGroup></Col>
//             <Col md="3"><FormGroup check inline><Label check><Input type="checkbox" name="meetByChat" onChange={handleInputChange} /> Chat</Label></FormGroup></Col>
//             <Col md="3"><FormGroup check inline><Label check><Input type="checkbox" name="meetByVideo" onChange={handleInputChange} /> Video</Label></FormGroup></Col>
//             <Col md="3"><FormGroup check inline><Label check><Input type="checkbox" name="meetVoiceCall" onChange={handleInputChange} /> Voice</Label></FormGroup></Col>
//           </Row>
//         </div>

//         {/* Section 4: Availability */}
//         <div className="mb-2">
//           <h5 className="text-primary font-weight-bold"><Clock size={18}/> Availability & Timing</h5>
//           <hr />
//           <Row>
//             <Col md="3"><FormGroup><Label>Morning Time</Label><Input name="morningTime" placeholder="e.g. 9AM-1PM" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>Evening Time</Label><Input name="eveningTime" placeholder="e.g. 5PM-9PM" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>From Time</Label><Input name="fromTime" type="time" onChange={handleInputChange} /></FormGroup></Col>
//             <Col md="3"><FormGroup><Label>To Time</Label><Input name="toTime" type="time" onChange={handleInputChange} /></FormGroup></Col>
//           </Row>
//         </div>

//         <Button color="primary" block size="lg" type="submit" disabled={isSubmitting}>
//           {isSubmitting ? "Creating Account..." : "Register as Doctor"}
//         </Button>
//       </Form>

//       {/* OTP Verification Modal */}
//       <Modal isOpen={showOtpModal} centered backdrop="static">
//         <ModalHeader className="bg-primary text-white">Email Verification</ModalHeader>
//         <ModalBody className="text-center p-3">
//           <Shield size={60} className="text-primary mb-2" />
//           <h4>Verification Code</h4>
//           <p>Please enter the 6-digit code sent to<br/><strong>{formData.email}</strong></p>
          
//           <Input 
//             type="text" 
//             placeholder="000000" 
//             className="text-center mb-2" 
//             style={{ fontSize: "30px", letterSpacing: "10px", fontWeight: "bold" }}
//             onChange={(e) => setOtp(e.target.value)}
//             maxLength="6"
//           />

//           <div className="mb-2">
//             {timer > 0 ? (
//               <span className="text-muted">Resend code in <strong className="text-danger">{timer}s</strong></span>
//             ) : (
//               <Button color="link" className="p-0" onClick={handleSignup}>Resend OTP</Button>
//             )}
//           </div>

//           <Button color="success" block size="lg" onClick={handleVerify} disabled={otp.length < 4}>
//             Verify & Finish
//           </Button>
//         </ModalBody>
//       </Modal>
//     </div>
//   );
// };

// export default RegisterJWT;



// import React, { useState, useEffect } from "react";
// import {
//   Form, FormGroup, Input, Label, Button, Row, Col, 
//   Modal, ModalHeader, ModalBody, Badge
// } from "reactstrap";
// import { useHistory } from "react-router-dom";
// import axiosConfig from "../../../../axiosConfig";
// import Swal from "sweetalert2";
// import { Shield, Clock, User, Mail, Smartphone, MapPin, Briefcase, DollarSign } from "react-feather";

// const RegisterJWT = () => {
//   const history = useHistory();
  
//   const [showOtpModal, setShowOtpModal] = useState(false);
//   const [timer, setTimer] = useState(60);
//   const [otp, setOtp] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const [formData, setFormData] = useState({
//     fullname: "", email: "", mobileNumber: "", password: "", confirmPassword: "",
//     city: "", specialization: "", education: "", hospital: "", affiliations: "",
//     fromTime: "", toTime: "", physicianVisitFees: "", ratePerMin: "",
//     consultingFeesCharge: "", experience: "", rating: "0", 
//     researchAndPublications: "", personalVisitFee: "", ratePerMinChatFee: "",
//     ratePerMinVoiceFee: "", ratePerMinVideoCallFee: "", 
//     meetByPersonal: false, meetByChat: false, meetByVideo: false, meetVoiceCall: false,
//     available: "Active", aboutMe: "", address: "", doctorAvailableTime: "",
//     morningTime: "", eveningTime: "", dob: "", walletBalance: "0", category: "",
//     image: null, logo: null
//   });

//   useEffect(() => {
//     let interval;
//     if (showOtpModal && timer > 0) {
//       interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     } else if (timer === 0) {
//       clearInterval(interval);
//     }
//     return () => clearInterval(interval);
//   }, [showOtpModal, timer]);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === "checkbox" ? checked : value
//     });
//   };

//   const handleSignup = async (e) => {
//     if (e) e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       Swal.fire("Warning", "Passwords do not match!", "warning");
//       return;
//     }
//     setIsSubmitting(true);
//     try {
//       const response = await axiosConfig.post("/doctorPanel/signup", formData);
//       if (response.data) {
//         setShowOtpModal(true);
//         setTimer(60);
//         Swal.fire("Success", "OTP sent to your email.", "success");
//       }
//     } catch (error) {
//       Swal.fire("Error", error.response?.data?.message || "Registration Failed", "error");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosConfig.post("/doctorPanel/verify", {
//         email: formData.email,
//         otp: otp.toString()
//       });
//       if (response.data.status === true || response.data) {
//         setShowOtpModal(false);
//         Swal.fire("Success", "Verified! Redirecting to Login...", "success").then(() => {
//           history.push("/pages/login");
//         });
//       }
//     } catch (error) {
//       Swal.fire("Error", error.response?.data?.message || "Invalid OTP", "error");
//     }
//   };

//   return (
//     <div className="register-doctor-panel">
//       <Form onSubmit={handleSignup}>
        
//         <div style={{ 
//           maxHeight: "450px", 
//           overflowY: "auto", 
//           padding: "20px", 
//           border: "1px solid #dcdcdc", 
//           borderRadius: "8px", 
//           backgroundColor: "#fcfcfc",
//           marginBottom: "20px"
//         }}>
          
//           <div className="section-title mb-2">
//             <h5 className="text-primary font-weight-bold"><User size={20} className="mr-1" />Personal Info</h5>
//             <hr />
//             <Row>
//               <Col md="6"><FormGroup><Label>Full Name</Label><Input name="fullname" placeholder="Dr. Name" onChange={handleInputChange} required /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Email</Label><Input name="email" type="email" placeholder="email@test.com" onChange={handleInputChange} required /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Mobile</Label><Input name="mobileNumber" placeholder="91XXXXXXXX" onChange={handleInputChange} required /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>DOB</Label><Input name="dob" type="date" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Password</Label><Input name="password" type="password" placeholder="********" onChange={handleInputChange} required /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Confirm Password</Label><Input name="confirmPassword" type="password" placeholder="********" onChange={handleInputChange} required /></FormGroup></Col>
//             </Row>
//           </div>

//           <div className="section-title mb-2">
//             <h5 className="text-primary font-weight-bold"><Briefcase size={20} className="mr-1" />Professional Details</h5>
//             <hr />
//             <Row>
//               <Col md="6"><FormGroup><Label>Specialization</Label><Input name="specialization" placeholder="e.g Cardiologist" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Experience (Yrs)</Label><Input name="experience" type="number" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Education</Label><Input name="education" placeholder="MBBS, MD" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Hospital</Label><Input name="hospital" placeholder="Hospital Name" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Category</Label><Input name="category" placeholder="Surgeon" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Affiliations</Label><Input name="affiliations" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="12"><FormGroup><Label>About Me</Label><Input type="textarea" name="aboutMe" rows="2" onChange={handleInputChange} /></FormGroup></Col>
//             </Row>
//           </div>

//           <div className="section-title mb-2">
//             <h5 className="text-primary font-weight-bold"><DollarSign size={20} className="mr-1" />Fees & Modes</h5>
//             <hr />
//             <Row>
//               <Col md="3"><FormGroup><Label>In-Person Fee</Label><Input name="personalVisitFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="3"><FormGroup><Label>Chat Fee</Label><Input name="ratePerMinChatFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="3"><FormGroup><Label>Voice Fee</Label><Input name="ratePerMinVoiceFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="3"><FormGroup><Label>Video Fee</Label><Input name="ratePerMinVideoCallFee" type="number" onChange={handleInputChange} /></FormGroup></Col>
//             </Row>
//             <div className="d-flex justify-content-between mt-1">
//               <FormGroup check><Label check><Input type="checkbox" name="meetByVideo" onChange={handleInputChange} /> Video</Label></FormGroup>
//               <FormGroup check><Label check><Input type="checkbox" name="meetVoiceCall" onChange={handleInputChange} /> Voice</Label></FormGroup>
//               <FormGroup check><Label check><Input type="checkbox" name="meetByChat" onChange={handleInputChange} /> Chat</Label></FormGroup>
//               <FormGroup check><Label check><Input type="checkbox" name="meetByPersonal" onChange={handleInputChange} /> In-Person</Label></FormGroup>
//             </div>
//           </div>

//           <div className="section-title mb-2">
//             <h5 className="text-primary font-weight-bold"><Clock size={20} className="mr-1" />Location & Time</h5>
//             <hr />
//             <Row>
//               <Col md="6"><FormGroup><Label>Morning</Label><Input name="morningTime" placeholder="9AM-1PM" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Evening</Label><Input name="eveningTime" placeholder="5PM-9PM" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="12"><FormGroup><Label>Address</Label><Input name="address" placeholder="Hospital Address" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>City</Label><Input name="city" onChange={handleInputChange} /></FormGroup></Col>
//               <Col md="6"><FormGroup><Label>Research</Label><Input name="researchAndPublications" type="textarea" rows="1" onChange={handleInputChange} /></FormGroup></Col>
//             </Row>
//           </div>
//         </div>

//         {/* --- REGISTER BUTTON IS HERE --- */}
//         <div className="text-center">
//           <Button color="primary" block size="lg" type="submit" className="shadow-lg font-weight-bold" disabled={isSubmitting}>
//             {isSubmitting ? "Please Wait..." : "REGISTER AS DOCTOR"}
//           </Button>
//         </div>

//       </Form>

//       <Modal isOpen={showOtpModal} centered backdrop="static">
//         <ModalHeader className="bg-primary text-white border-0">Email Verification</ModalHeader>
//         <ModalBody className="text-center p-3">
//           <Shield size={60} className="text-primary mb-1" />
//           <h4 className="font-weight-bold">Enter OTP</h4>
//           <p className="text-muted">6-digit code sent to: <br/><b>{formData.email}</b></p>
//           <Input 
//             type="text" 
//             placeholder="XXXXXX" 
//             className="text-center mb-2" 
//             style={{ fontSize: "32px", letterSpacing: "12px", fontWeight: "bold", border: "2px solid #7367f0", color: "#7367f0" }}
//             onChange={(e) => setOtp(e.target.value)}
//             maxLength="6"
//           />
//           <div className="mb-2">
//             {timer > 0 ? (
//               <Badge color="light-info" className="p-1">Resend in {timer}s</Badge>
//             ) : (
//               <Button color="link" onClick={handleSignup}>Resend Now</Button>
//             )}
//           </div>
//           <Button color="success" block size="lg" onClick={handleVerify} disabled={otp.length < 4}>VERIFY & LOGIN</Button>
//         </ModalBody>
//       </Modal>
//     </div>
//   );
// };

// export default RegisterJWT;




import React, { useState, useEffect } from "react";
import {
  Form, FormGroup, Input, Label, Button, Row, Col, 
  Modal, ModalBody, Badge
} from "reactstrap";
import { useHistory } from "react-router-dom";
import axiosConfig from "../../../../axiosConfig";
import Swal from "sweetalert2";
import { Shield, Clock, User, Briefcase, DollarSign, MapPin } from "react-feather";

const RegisterJWT = () => {
  const history = useHistory();
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [timer, setTimer] = useState(60);
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "", email: "", mobileNumber: "", password: "", confirmPassword: "",
    city: "", specialization: "", education: "", hospital: "", affiliations: "",
    fromTime: "", toTime: "", physicianVisitFees: "", ratePerMin: "",
    consultingFeesCharge: "", experience: "", rating: "0", 
    researchAndPublications: "", personalVisitFee: "", ratePerMinChatFee: "",
    ratePerMinVoiceFee: "", ratePerMinVideoCallFee: "", 
    meetByPersonal: false, meetByChat: false, meetByVideo: false, meetVoiceCall: false,
    available: "Active", aboutMe: "", address: "", doctorAvailableTime: "",
    morningTime: "", eveningTime: "", dob: "", walletBalance: "0", category: "",
    image: null, logo: null
  });

  useEffect(() => {
    let interval;
    if (showOtpModal && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) clearInterval(interval);
    return () => clearInterval(interval);
  }, [showOtpModal, timer]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSignup = async (e) => {
    if (e) e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      Swal.fire("Warning", "Passwords do not match!", "warning");
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await axiosConfig.post("/doctorPanel/signup", formData);
      if (response.data) {
        setShowOtpModal(true);
        setTimer(60);
        Swal.fire("Success", "OTP sent to your email.", "success");
      }
    } catch (error) {
      Swal.fire("Error", error.response?.data?.message || "Registration Failed", "error");
    } finally { setIsSubmitting(false); }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosConfig.post("/doctorPanel/verify", {
        email: formData.email,
        otp: otp.toString()
      });
      if (response.data.status === true || response.data) {
        setShowOtpModal(false);
        Swal.fire("Success", "Verified! Redirecting...", "success").then(() => {
          history.push("/pages/login");
        });
      }
    } catch (error) {
      Swal.fire("Error", "Invalid OTP", "error");
    }
  };

  // Styles for Premium Look
  const fieldStyle = { borderRadius: "8px", padding: "10px", border: "1px solid #d8d6de", fontSize: "0.9rem" };
  const labelStyle = { fontWeight: "600", fontSize: "0.85rem", color: "#5e5e5e", marginBottom: "4px" };
  const sectionTitle = { display: "flex", alignItems: "center", gap: "10px", color: "#7367f0", marginBottom: "15px", marginTop: "10px" };

  return (
    <div className="register-doctor-panel">
      <Form onSubmit={handleSignup}>
        {/* Scrollable Container Start */}
        <div style={{ 
          maxHeight: "55vh", 
          overflowY: "auto", 
          overflowX: "hidden", 
          paddingRight: "15px",
          paddingBottom: "20px" 
        }} className="custom-scrollbar">
          
          {/* Section 1: Personal */}
          <div className="mb-4">
            <h6 style={sectionTitle}><User size={18}/> Personal Details</h6>
            <Row>
              <Col md="6"><FormGroup><Label style={labelStyle}>Full Name</Label><Input style={fieldStyle} name="fullname" placeholder="Dr. John Doe" onChange={handleInputChange} required /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Email Address</Label><Input style={fieldStyle} name="email" type="email" placeholder="john@example.com" onChange={handleInputChange} required /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Mobile Number</Label><Input style={fieldStyle} name="mobileNumber" placeholder="+91 0000000000" onChange={handleInputChange} required /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Date of Birth</Label><Input style={fieldStyle} name="dob" type="date" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Password</Label><Input style={fieldStyle} name="password" type="password" placeholder="••••••••" onChange={handleInputChange} required /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Confirm Password</Label><Input style={fieldStyle} name="confirmPassword" type="password" placeholder="••••••••" onChange={handleInputChange} required /></FormGroup></Col>
            </Row>
          </div>

          {/* Section 2: Professional */}
          <div className="mb-4">
            <h6 style={sectionTitle}><Briefcase size={18}/> Professional Info</h6>
            <Row>
              <Col md="6"><FormGroup><Label style={labelStyle}>Specialization</Label><Input style={fieldStyle} name="specialization" placeholder="e.g. Cardiologist" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Experience (Years)</Label><Input style={fieldStyle} name="experience" type="number" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Education</Label><Input style={fieldStyle} name="education" placeholder="MBBS, MD" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Category</Label><Input style={fieldStyle} name="category" placeholder="Surgeon" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="12"><FormGroup><Label style={labelStyle}>About Me</Label><Input style={fieldStyle} type="textarea" name="aboutMe" rows="2" placeholder="Brief bio..." onChange={handleInputChange} /></FormGroup></Col>
            </Row>
          </div>

          {/* Section 3: Fees & Modes */}
          <div className="mb-4 bg-light p-2 rounded border">
            <h6 style={sectionTitle}><DollarSign size={18}/> Consultation Fees</h6>
            <Row>
              <Col md="3" xs="6"><FormGroup><Label style={labelStyle}>In-Person</Label><Input style={fieldStyle} name="personalVisitFee" type="number" placeholder="₹" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="3" xs="6"><FormGroup><Label style={labelStyle}>Chat/Min</Label><Input style={fieldStyle} name="ratePerMinChatFee" type="number" placeholder="₹" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="3" xs="6"><FormGroup><Label style={labelStyle}>Voice/Min</Label><Input style={fieldStyle} name="ratePerMinVoiceFee" type="number" placeholder="₹" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="3" xs="6"><FormGroup><Label style={labelStyle}>Video/Min</Label><Input style={fieldStyle} name="ratePerMinVideoCallFee" type="number" placeholder="₹" onChange={handleInputChange} /></FormGroup></Col>
            </Row>
            <div className="d-flex flex-wrap justify-content-around mt-1 pt-2 border-top">
               <Label className="d-flex align-items-center mb-1"><Input type="checkbox" name="meetByVideo" className="mr-1" onChange={handleInputChange} /> Video</Label>
               <Label className="d-flex align-items-center mb-1"><Input type="checkbox" name="meetVoiceCall" className="mr-1" onChange={handleInputChange} /> Voice</Label>
               <Label className="d-flex align-items-center mb-1"><Input type="checkbox" name="meetByChat" className="mr-1" onChange={handleInputChange} /> Chat</Label>
               <Label className="d-flex align-items-center mb-1"><Input type="checkbox" name="meetByPersonal" className="mr-1" onChange={handleInputChange} /> In-Person</Label>
            </div>
          </div>

          {/* Section 4: Location */}
          <div className="mb-4">
            <h6 style={sectionTitle}><MapPin size={18}/> Timing & Location</h6>
            <Row>
              <Col md="6"><FormGroup><Label style={labelStyle}>Morning Slot</Label><Input style={fieldStyle} name="morningTime" placeholder="9AM - 1PM" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="6"><FormGroup><Label style={labelStyle}>Evening Slot</Label><Input style={fieldStyle} name="eveningTime" placeholder="5PM - 9PM" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="8"><FormGroup><Label style={labelStyle}>Full Address</Label><Input style={fieldStyle} name="address" placeholder="Hospital Address" onChange={handleInputChange} /></FormGroup></Col>
              <Col md="4"><FormGroup><Label style={labelStyle}>City</Label><Input style={fieldStyle} name="city" onChange={handleInputChange} /></FormGroup></Col>
            </Row>
          </div>

          {/* --- REGISTER BUTTON AB ANDAR HAI --- */}
          <div className="mt-2">
            <Button color="primary" block size="lg" type="submit" className="shadow font-weight-bold" disabled={isSubmitting} style={{ borderRadius: "8px", padding: "12px" }}>
              {isSubmitting ? "Processing..." : "REGISTER AS DOCTOR"}
            </Button>
          </div>

        </div>
        {/* Scrollable Container End */}
      </Form>

      {/* Modern OTP Modal */}
      <Modal isOpen={showOtpModal} centered backdrop="static" contentClassName="border-0 shadow-lg" style={{ borderRadius: "12px" }}>
        <ModalBody className="text-center p-4">
          <Shield size={50} className="text-primary mb-2" />
          <h4 className="font-weight-bold">Verify Account</h4>
          <p className="text-muted small">Enter the 6-digit code sent to your email.</p>
          <Input 
            type="text" 
            className="text-center mb-3" 
            style={{ fontSize: "28px", letterSpacing: "8px", fontWeight: "bold", border: "2px solid #7367f0", borderRadius: "10px" }}
            onChange={(e) => setOtp(e.target.value)}
            maxLength="6"
          />
        <div className="mb-3">
  {timer > 0 ? (
    <span style={{ color: "black", fontWeight: "600", fontSize: "0.9rem" }}>
      Resend in <span style={{ color: "#7367f0", fontWeight: "bold" }}>{timer}s</span>
    </span>
  ) : (
    <Button color="link" size="sm" className="p-0 font-weight-bold" onClick={handleSignup}>
      Resend OTP
    </Button>
  )}
</div>
          <Button color="success" block size="lg" onClick={handleVerify} disabled={otp.length < 4} style={{ borderRadius: "8px" }}>VERIFY & LOGIN</Button>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default RegisterJWT;