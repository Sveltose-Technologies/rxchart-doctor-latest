// import React from "react";
// import { Row, Col, Card, CardTitle, CardText, CardBody } from "reactstrap";

// import axiosConfig from "../axiosConfig";
// import "../assets/scss/pages/dashboard-analytics.scss";

// import * as Icon from "react-feather";


// class Dashboard extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       Allplans: "",
//       adminearning: "",
//       rechargelist: "",
//       packageoffer: "",
//       completecall: "",
//       failed: "",
//       Rejected: "",
//       userCount: "",
//       AstroCount: "",
//       OfflineAstroCount: "",
//       busyAstroCount: "",
//       ActiveUser: "",
//       InActiveUser: "",
//     };
//   }

//   componentDidMount() {
//     axiosConfig.get(`/user/userCount`).then((res) => {
//       this.setState({ userCount: res?.data?.count });
//     });
//     // axiosConfig.get(`/user/onlineAstroCount`).then((res) => {
//     //   this.setState({ AstroCount: res?.data?.count });
//     // });
//     // axiosConfig.get(`/user/offlineAstroCount`).then((res) => {
//     //   this.setState({ OfflineAstroCount: res?.data?.count });
//     // });
//     // axiosConfig.get(`/user/busyAstroCount`).then((res) => {
//     //   this.setState({ busyAstroCount: res?.data?.count });
//     // });
//     axiosConfig.get(`/user/inActiveUserCount`).then((res) => {
//       this.setState({ InActiveUser: res?.data?.count });
//     });
//     axiosConfig.get(`/user/activeUserCount`).then((res) => {
//       this.setState({ ActiveUser: res?.data?.count });
//     });
//     axiosConfig.get(`/admin/adminCallHistory`).then((response) => {
//       let callhistory = response.data.data;
//       const completecall = callhistory.filter(
//         (value) => value?.Status === "completed"
//       );
//       const failed = callhistory.filter((value) => value?.Status === "failed");
//       const Rejected = callhistory.filter(
//         (value) => value?.Status === "rejected"
//       );

//       this.setState({ completecall: completecall?.length });
//       this.setState({ failed: failed?.length });
//       this.setState({ Rejected: Rejected?.length });
//     });
//     axiosConfig.get("/admin/allplans").then((response) => {
//       let Allplans = response.data?.data?.length;
//       // console.log(Allplans);
//       this.setState({ Allplans });
//     });
//     axiosConfig.get("/user/recharge_list").then((response) => {
//       let rechargelist = response.data?.data?.length;
//       // console.log(rechargelist);
//       this.setState({ rechargelist });
//     });
//     axiosConfig.get("/admin/getPackage").then((response) => {
//       let packageoffer = response.data?.data?.length;
//       // console.log(packageoffer);
//       this.setState({ packageoffer });
//     });
//     axiosConfig.get(`/admin/getAdminEarnings`).then((response) => {
//       let adminearning = response.data.data?.total;
//       // console.log(adminearning);
//       this.setState({ adminearning });
//     });
//   }

//   render() {
//     return (
//       <React.Fragment>
//         <Card>
           
//           <CardTitle className="ast-3">Dashboard</CardTitle>
//           <hr></hr>
           
//           <CardBody>
//             <Row className="match-height">
//               <Col md="4" className="mt-1 mb-1">
//                 <div className="bg-t">
//                   <span className="ast-1">
//                     <Icon.User size={40} className="mr-50" />
//                   </span>
//                   <h2 className="ast-2">
//                     Total Patient
//                     <span className="ast-4">{this.state.userCount}</span>
//                   </h2>
//                 </div>
//               </Col>
//               <Col md="4" className="mt-1 mb-1">
//                 <div className="bg-s">
//                   <span className="ast-1">
//                     <Icon.FileText size={40} className="mr-50" />
//                   </span>
//                   <h2 className="ast-2">
//                     Total Appointment
//                     <span className="ast-4">{this.state.ActiveUser}</span>
//                   </h2>
//                 </div>
//               </Col>
//               {/* <Col md="4" className="mt-1 mb-1">
//                 <div className="bg-p">
//                   <span className="ast-1">
//                     <Icon.FileText size={40} className="mr-50" />
//                   </span>
//                   <h2 className="ast-2">
//                   New Appointment
//                     <span className="ast-4">{this.state.InActiveUser}</span>
//                   </h2>
//                 </div>
//               </Col> */}
//               <Col md="4" className="mt-1 mb-1">
//                 <div style={{backgroundColor:'teal'}} className="bg-p">
//                   <span className="ast-1">
//                     <Icon.Users size={40} className="mr-50" />
//                   </span>
//                   <h2 className="ast-2">
//                  Total Prescription
//                     <span className="ast-4">{this.state.InActiveUser}</span>
//                   </h2>
//                 </div>
//               </Col>
//               {/* <Col md="4" className="mt-1 mb-1">
//               <div style={{backgroundColor:'violet'}} className="bg-p">
//                 <span className="ast-1">
//                   <Icon.Mail size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                Today SMS
//                   <span className="ast-4">{this.state.InActiveUser}</span>
//                 </h2>
//               </div>
//             </Col> */}
//               {/* <Col md="4" className="mt-1 mb-1">
//                 <div style={{backgroundColor:'orange'}} className="bg-p">
//                   <span className="ast-1">
//                     <Icon.Mail size={40} className="mr-50" />
//                   </span>
//                   <h2 className="ast-2">
//                  Total SMS
//                     <span className="ast-4">{this.state.InActiveUser}</span>
//                   </h2>
//                 </div>
//               </Col> */}
//               {/* <Col md="4" className="mt-1 mb-1">
//               <div style={{backgroundColor:'tan'}} className="bg-p">
//                 <span className="ast-1">
//                   <Icon.Mail size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                Custom SMS
//                   <span className="ast-4">{this.state.InActiveUser}</span>
//                 </h2>
//               </div>
//             </Col> */}
//             {/* <Col md="4" className="mt-1 mb-1">
//               <div style={{backgroundColor:'steelblue'}} className="bg-p">
//                 <span className="ast-1">
//                   <Icon.Mail size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                Send Total Email
//                   <span className="ast-4">{this.state.InActiveUser}</span>
//                 </h2>
//               </div>
//             </Col> */}

//             </Row>
//           </CardBody>
//         </Card>

     

//         {/* call management counter */}

       

//         {/* Earning management counter */}

       

       
//         {/* <Row>
//           <Col sm="12">
//             <TodayAstrologerList />
//           </Col>
//           <Col sm="12">
//             <TodayCustomerList />
//           </Col>
//           <Col sm="12">
//             <TodayRechargeList />
//           </Col>
//           <Col sm="12">
//             <TodayCallHistory />
//           </Col>
//         </Row> */}
//       </React.Fragment>
//     );
//   }
// }

// export default Dashboard;



// import React, { useState, useEffect } from "react";
// import { Row, Col, Card, CardTitle, CardBody, Table } from "reactstrap";
// import axiosConfig from "../axiosConfig";
// import "../assets/scss/pages/dashboard-analytics.scss";
// import * as Icon from "react-feather";
// import { useHistory } from "react-router-dom";

// const Dashboard = () => {
//   const history = useHistory();
//   const [data, setData] = useState({
//     userCount: 0,
//     activeUser: 0,
//     inactiveUser: 0,
//     voiceuser : 0
//   });
//   const [appointments, setAppointments] = useState([]); 
//   const [todayAppointments, setTodayAppointments] = useState([]);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       const doctorId = localStorage.getItem("userId");

//       try {
//         const [
//           userCountRes,
//           activeUserRes,
//           inactiveUserRes,
//           voiceuserRes
//         ] = await Promise.all([
//           axiosConfig.get(`/docReqAppointment/viewByDoctor/${doctorId}`),
//           axiosConfig.get(`/patientPanel-appointment/viewDocId/${doctorId}`),
//           axiosConfig.get(`/presFrom/view-by-doctor/${doctorId}`),
//           // axiosConfig.get(`/docVoice/voicebyDoctor/${doctorId}`),
//         ]);

//         // Setting dashboard data
//         setData({
//           userCount: userCountRes?.data?.reqAppointment.length || 0,
//           activeUser: activeUserRes?.data?.appointments.length || 0,
//           inactiveUser: inactiveUserRes?.data.prescription.length || 0,
//           voiceuser : voiceuserRes?.data.length||0
//         });

//         // Setting appointments list
//         setAppointments(activeUserRes?.data?.appointments || []);
//         const allAppointments = activeUserRes?.data?.appointments || [];
//         setTodayAppointments(allAppointments)
//         const today = new Date().toISOString().split("T")[0];
//         const filteredAppointments = allAppointments.filter(
//           (appointment) => appointment.date === today
//         );
//         setTodayAppointments(filteredAppointments);
//       } catch (error) {
//         console.error("Error fetching dashboard data:", error.message);
//       }
//     };

//     fetchDashboardData();
//   }, []);

//   return (
//     <React.Fragment>
//       <Card>
//         <CardTitle className="ast-3">Dashboard</CardTitle>
//         <hr />
//         <CardBody>
//           <Row className="match-height">
//             {/* Total Patients */}
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-t">
//                 <span className="ast-1">
//                   <Icon.User size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Patients
//                   <span className="ast-4">{data.userCount}</span>
//                 </h2>
//               </div>
//             </Col>

//             {/* Total Appointments */}
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <span className="ast-1">
//                   <Icon.FileText size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Appointments
//                   <span className="ast-4">{data.activeUser}</span>
//                 </h2>
//               </div>
//             </Col>

//             {/* Total Prescriptions */}
//             <Col md="4" className="mt-1 mb-1">
//               <div style={{ backgroundColor: "teal" }} className="bg-p">
//                 <span className="ast-1">
//                   <Icon.Users size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Prescriptions
//                   <span className="ast-4">{data.inactiveUser}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div style={{ backgroundColor: "lightgreen" }} className="bg-p">
//                 <span className="ast-1">
//                   <Icon.Users size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Today's Total Appoinments
//                   <span className="ast-4">{data.inactiveUser}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <span className="ast-1">
//                   <Icon.FileText size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Voice Call Appointments
//                   <span className="ast-4">{data.voiceuser}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <span className="ast-1">
//                   <Icon.FileText size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Video call Appointments
//                   <span className="ast-4">{data.activeUser}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <span className="ast-1">
//                   <Icon.FileText size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Completed Appointments
//                   <span className="ast-4">{data.activeUser}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <span className="ast-1">
//                   <Icon.FileText size={40} className="mr-50" />
//                 </span>
//                 <h2 className="ast-2">
//                   Total Chat Appointments
//                   <span className="ast-4">{data.activeUser}</span>
//                 </h2>
//               </div>
//             </Col>
//           </Row>

//           <hr />

//           {/* Total Appointments Table */}
//           {/* <h3>Total Appointments Table</h3>
//           <Table responsive bordered striped>
//             <thead>
//               <tr>
//                 <th>#</th>
//                 <th>Patient Name</th>
//                 <th>Date</th>
//                 <th>Time</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {appointments.length > 0 ? (
//                 appointments.map((appointment, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{appointment.patientName || "N/A"}</td>
//                     <td>{appointment.date || "N/A"}</td>
//                     <td>{appointment.time || "N/A"}</td>
//                     <td>{appointment.status || "Pending"}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="text-center">
//                     No Appointments Found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table> */}
         
//            <h2>Today’s Appointments</h2>
//           <Table responsive bordered striped>
//             <thead>
//               <tr>
//                 <th>S.No.</th>
//                 <th>Patient Name</th>
//                 <th>Time</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {todayAppointments.length > 0 ? (
//                 todayAppointments.map((appointment, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{appointment.patientName || "N/A"}</td>
//                     <td>{appointment.time || "N/A"}</td>
//                     <td>{appointment.status || "Pending"}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="4" className="text-center">
//                     No Appointments Today
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         </CardBody>
//       </Card>
//     </React.Fragment>
//   );
// };

// export default Dashboard;


// import React, { useState, useEffect } from "react";
// import { Row, Col, Card, CardTitle, CardBody, Table } from "reactstrap";
// import axiosConfig from "../../src/axiosConfig";
// import "../assets/scss/pages/dashboard-analytics.scss";
// import * as Icon from "react-feather";
// import { useHistory } from "react-router-dom";
// import moment from "moment";

// const Dashboard = () => {
//   const history = useHistory();

//   const [userCount, setUserCount] = useState(0);
//   const [totalAppointments, setTotalAppointments] = useState(0);
//   const [prescriptions, setPrescriptions] = useState(0);
//   const [voiceCalls, setVoiceCalls] = useState(0);
//   const [videoCalls, setVideoCalls] = useState(0);
//   const [chatAppointments, setChatAppointments] = useState(0);
//   const [completedAppointments, setCompletedAppointments] = useState(0);
//   const [todayAppointments, setTodayAppointments] = useState([]);

//   useEffect(() => {
//     const doctorId = localStorage.getItem("userId");
  
//     const fetchData = async () => {
//       try {
//         const [
//           userRes,
//           appointmentsRes,
//           prescriptionsRes,
//           voiceCallsRes,
//           videoCallsRes,
//           chatAppointmentsRes,
//           completedAppointmentsRes,
//         ] = await Promise.allSettled([
//           axiosConfig.get(`/docReqAppointment/viewByDoctor/${doctorId}`), // Total Patients
//           axiosConfig.get(`/patientPanel-appointment/viewDocId/${doctorId}`), // Total Appointments
//           axiosConfig.get(`/presFrom/view-by-doctor/${doctorId}`), // Total Prescriptions
//           axiosConfig.get(`/docVoice/voicebyDoctor/${doctorId}`), // Total Voice Calls
//           axiosConfig.get(`/docVideo/videoByDoctor/${doctorId}`), // Total Video Calls
//           axiosConfig.get(`/docChat/chatViewByDoctor/${doctorId}`), // Total Chat Appointments
//           axiosConfig.get(`/completedAppointments/byDoctor/${doctorId}`), // Total Completed Appointments
//         ]);
//         console.log("sdfggdsg",appointmentsRes.value?.data?.appointments);

//         // Update state for each API call if fulfilled
//         setUserCount(userRes.status === "fulfilled" ? userRes.value?.data?.reqAppointment?.length || 0 : 0);
//         setTotalAppointments(
//           appointmentsRes.status === "fulfilled" ? appointmentsRes.value?.data?.appointments?.length || 0 : 0
//         );
//         setPrescriptions(
//           prescriptionsRes.status === "fulfilled" ? prescriptionsRes.value?.data?.prescription?.length || 0 : 0
//         );
//         setVoiceCalls(voiceCallsRes.status === "fulfilled" ? voiceCallsRes.value?.data?.Voice?.length || 0 : 0);
//         setVideoCalls(videoCallsRes.status === "fulfilled" ? videoCallsRes.value?.data?.length || 0 : 0);
//         setChatAppointments(
//           chatAppointmentsRes.status === "fulfilled" ? chatAppointmentsRes.value?.data?.Chat?.length || 0 : 0
//         );
//         setCompletedAppointments(
//           completedAppointmentsRes.status === "fulfilled" ? completedAppointmentsRes.value?.data?.length || 0 : 0
//         );
//         // Filter today's appointments if appointmentsRes was successful
//         if (appointmentsRes.status === "fulfilled") {
//           // const today = new Date().toISOString().split("T")[0];
//           const today = moment().format('YYYY-MM-DD');
        
          
//           const filteredToday = appointmentsRes.value?.data?.appointments?.filter(
//             (appointment) => appointment.date === today
//           );
       
          
//           setTodayAppointments(filteredToday || []);
//         } else {
//           setTodayAppointments([]);
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };
  
//     fetchData();
//   }, []);
  
// const handlnavigate = (path) =>{
//   history.push(path)
// }
//   return (
//     <React.Fragment>
//       <Card>
//         <CardTitle className="ast-3">Dashboard</CardTitle>
//         <hr />
//         <CardBody>
//           <Row className="match-height">
//             {/* Display Cards */}
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-t">
//                 <Icon.User size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Patients
//                   <span className="ast-4">{userCount}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <Icon.FileText size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Appointments
//                   <span className="ast-4">{totalAppointments}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div style={{ backgroundColor: "teal" }} className="bg-p">
//                 <Icon.Users size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Prescriptions
//                   <span className="ast-4">{prescriptions}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div style={{ backgroundColor: "lightgreen" }} className="bg-p">
//                 <Icon.Users size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Today's Appointments
//                   <span className="ast-4">{todayAppointments.length}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <Icon.FileText size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Voice Call Appointments
//                   <span className="ast-4">{voiceCalls}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <Icon.FileText size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Video Call Appointments
//                   <span className="ast-4">{videoCalls}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <Icon.FileText size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Completed Appointments
//                   <span className="ast-4">{completedAppointments}</span>
//                 </h2>
//               </div>
//             </Col>
//             <Col md="4" className="mt-1 mb-1">
//               <div className="bg-s">
//                 <Icon.FileText size={40} className="mr-50" />
//                 <h2 className="ast-2">
//                   Total Chat Appointments
//                   <span className="ast-4">{chatAppointments}</span>
//                 </h2>
//               </div>
//             </Col>
            
//           </Row>
//           <hr />
//           <h2>Today's Appointments</h2>
//           <Table responsive bordered striped>
//             <thead>
//               <tr>
//                 <th>S.No.</th>
//                 <th>Patient Name</th>
//                 <th>Time</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
              
//               {todayAppointments.length > 0 ? (
                
//                 todayAppointments.map((appointment, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{appointment.patientId.fullname || "N/A"}</td>
//                     <td>{appointment.time || "N/A"}</td>
//                     <td>{appointment.patientId.status || "Pending"}</td>
//                   </tr>
//                 ))
                
//               ) : (
//                 <tr>
//                   <td colSpan="4" className="text-center">
//                     No Appointments Today
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         </CardBody>
//       </Card>
//     </React.Fragment>
//   );
// };

// export default Dashboard;



import React, { useState, useEffect } from "react";
import { Row, Col, Card, CardTitle, CardBody, Table } from "reactstrap";
import axiosConfig from "../../src/axiosConfig";
import "../assets/scss/pages/dashboard-analytics.scss";
import * as Icon from "react-feather";
import { useHistory } from "react-router-dom";
import moment from "moment";

const Dashboard = () => {
  const history = useHistory();

  const [userCount, setUserCount] = useState(0);
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [prescriptions, setPrescriptions] = useState(0);
  const [voiceCalls, setVoiceCalls] = useState(0);
  const [videoCalls, setVideoCalls] = useState(0);
  const [chatAppointments, setChatAppointments] = useState(0);
  const [completedAppointments, setCompletedAppointments] = useState(0);
  const [todayAppointments, setTodayAppointments] = useState([]);

  useEffect(() => {
    const doctorId = localStorage.getItem("userId");

    const fetchData = async () => {
      try {
        const [
          userRes,
          appointmentsRes,
          prescriptionsRes,
          voiceCallsRes,
          videoCallsRes,
          chatAppointmentsRes,
          completedAppointmentsRes,
        ] = await Promise.allSettled([
          axiosConfig.get(`/docReqAppointment/viewByDoctor/${doctorId}`),
          axiosConfig.get(`/patientPanel-appointment/viewDocId/${doctorId}`),
          axiosConfig.get(`/presFrom/view-by-doctor/${doctorId}`),
          axiosConfig.get(`/docVoice/voicebyDoctor/${doctorId}`),
          axiosConfig.get(`/docVideo/videoByDoctor/${doctorId}`),
          axiosConfig.get(`/docChat/chatViewByDoctor/${doctorId}`),
          axiosConfig.get(`/completedAppointments/byDoctor/${doctorId}`),
        ]);

        setUserCount(userRes.status === "fulfilled" ? userRes.value?.data?.reqAppointment?.length || 0 : 0);
        setTotalAppointments(
          appointmentsRes.status === "fulfilled" ? appointmentsRes.value?.data?.appointments?.length || 0 : 0
        );
        setPrescriptions(
          prescriptionsRes.status === "fulfilled" ? prescriptionsRes.value?.data?.prescription?.length || 0 : 0
        );
        setVoiceCalls(voiceCallsRes.status === "fulfilled" ? voiceCallsRes.value?.data?.Voice?.length || 0 : 0);
        setVideoCalls(videoCallsRes.status === "fulfilled" ? videoCallsRes.value?.data?.length || 0 : 0);
        setChatAppointments(
          chatAppointmentsRes.status === "fulfilled" ? chatAppointmentsRes.value?.data?.Chat?.length || 0 : 0
        );
        setCompletedAppointments(
          completedAppointmentsRes.status === "fulfilled" ? completedAppointmentsRes.value?.data?.length || 0 : 0
        );

        if (appointmentsRes.status === "fulfilled") {
          const today = moment().format("YYYY-MM-DD");
          const filteredToday = appointmentsRes.value?.data?.appointments?.filter(
            (appointment) => appointment.date === today
          );
          setTodayAppointments(filteredToday || []);
        } else {
          setTodayAppointments([]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const navigateTo = (path) => {
    history.push(path);
  };

  return (
    <React.Fragment>
      <Card>
        <CardTitle className="ast-3">Dashboard</CardTitle>
        <hr />
        <CardBody>
          <Row className="match-height">
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/userList/patient-list")} 
              style={{ cursor: "pointer" }}
            >
              <div className="bg-t">
                <Icon.User size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Patients
                  <span className="ast-4">{userCount}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/Appointment-management/Appointment")}
              style={{ cursor: "pointer" }}
            >
              <div className="bg-s">
                <Icon.FileText size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Appointments
                  <span className="ast-4">{totalAppointments}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/Appointment-management/Prescription-history")}
              style={{ cursor: "pointer" }}
            >
              <div style={{ backgroundColor: "teal" }} className="bg-p">
                <Icon.Users size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Prescriptions
                  <span className="ast-4">{prescriptions}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"

            >
              <div style={{ backgroundColor: "lightgreen" }} className="bg-p">
                <Icon.Calendar size={40} className="mr-50" />
                <h2 className="ast-2">
                  Today's Appointments
                  <span className="ast-4">{todayAppointments.length}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/Appointment-management/call-history")}
              style={{ cursor: "pointer" }}
            >
              <div className="bg-s">
                <Icon.Phone size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Voice Call Appointments
                  <span className="ast-4">{voiceCalls}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/Appointment-management/Video-call-history")}
              style={{ cursor: "pointer" }}
            >
              <div className="bg-s">
                <Icon.Video size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Video Call Appointments
                  <span className="ast-4">{videoCalls}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
             
            >
              <div className="bg-s">
                <Icon.CheckCircle size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Completed Appointments
                  <span className="ast-4">{completedAppointments}</span>
                </h2>
              </div>
            </Col>
            <Col
              md="4"
              className="mt-1 mb-1"
              onClick={() => navigateTo("/Appointment-management/Chat-history")}
              style={{ cursor: "pointer" }}
            >
              <div className="bg-s">
                <Icon.MessageCircle size={40} className="mr-50" />
                <h2 className="ast-2">
                  Total Chat Appointments
                  <span className="ast-4">{chatAppointments}</span>
                </h2>
              </div>
            </Col>
          </Row>
          <hr />
          <h2>Today's Appointments</h2>
          <Table responsive bordered striped>
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Patient Name</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {todayAppointments.length > 0 ? (
                todayAppointments.map((appointment, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{appointment.patientId.fullname || "N/A"}</td>
                    <td>{appointment.time || "N/A"}</td>
                    <td>{appointment.patientId.status || "Pending"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">
                    No Appointments Today
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </React.Fragment>
  );
};

export default Dashboard;
