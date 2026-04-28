

// import React, { useState, useEffect } from "react";
// import Swal from "sweetalert2";
// import {
//   Row,
//   Col,
//   Button,
//   Form,
//   Label,
//   Input,
//   Card,
//   CardBody,
//   CardHeader,
//   CardTitle,
//   Badge,
// } from "reactstrap";
// import {
//   User,
//   Mail,
//   Phone,
//   Lock,
//   MapPin,
//   CheckCircle,
//   XCircle,
//   Camera,
// } from "react-feather";
// import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
// import axiosConfig from "../axiosConfig";
// import "../assets/scss/pages/users-profile.scss";

// const EditProfile = () => {
//   const [profileData, setProfileData] = useState({
//     fullname: "",
//     email: "",
//     mobile: "",
//     password: "",
//     cnfmPassword: "",
//     adminimg: "",
//     status: "Active", // Default status
//   });
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const baseURL = axiosConfig.defaults.baseURL;
//   const doctorId = localStorage.getItem("userId");

//   useEffect(() => {
//     getDoctorData();
//   }, []);

//   const getDoctorData = () => {
//     if (doctorId) {
//       axiosConfig
//         .get(`/doctorPanel/viewById/${doctorId}`)
//         .then((response) => {
//           const data = response.data?.data;
//           if (data) {
//             setProfileData({
//               fullname: data.fullname || "",
//               email: data.email || "",
//               mobile: data.mobile || "",
//               password: data.password || "",
//               cnfmPassword: data.cnfmPassword || "",
//               adminimg: data.adminimg || "",
//               status: data.status || "Active",
//             });
//           }
//           setLoading(false);
//         })
//         .catch((error) => {
//           console.error("Error fetching data", error);
//           setLoading(false);
//         });
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfileData((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   const handleFileChange = (e) => {
//     setSelectedFile(e.target.files[0]);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     data.append("fullname", profileData.fullname);
//     data.append("email", profileData.email);
//     data.append("mobile", profileData.mobile);
//     data.append("password", profileData.password);
//     data.append("cnfmPassword", profileData.cnfmPassword);

//     if (selectedFile) {
//       data.append("image", selectedFile);
//     }

//     axiosConfig
//       .put(`/doctorPanel/doctor-edit/${doctorId}`, data)
//       .then((response) => {
//         Swal.fire({
//           icon: "success",
//           title: "Profile Updated",
//           text: "Doctor profile updated successfully!",
//           timer: 2000,
//         });
//         getDoctorData(); // Refresh data
//       })
//       .catch((error) => {
//         Swal.fire("Error!", "Profile update failed!", "error");
//         console.log(error.response);
//       });
//   };

//   return (
//     <React.Fragment>
//       <Breadcrumbs
//         breadCrumbTitle="Account Settings"
//         breadCrumbParent="Doctor"
//         breadCrumbActive="Edit Profile"
//       />
//       <div id="user-profile" className="p-1">
//         <Row>
//           {/* Left Column: Profile Card (Same as Pharma) */}
//           <Col lg="4" md="5">
//             <Card className="profile-card-left border-0 shadow-sm overflow-hidden">
//               <CardBody className="text-center">
//                 <div className="avatar-wrapper position-relative d-inline-block mb-2">
//                   <img
//                     src={
//                       profileData.adminimg?.startsWith("http")
//                         ? profileData.adminimg
//                         : `${baseURL}/Images/${profileData.adminimg}`
//                     }
//                     alt="profile"
//                     className="rounded-circle border-primary border-3 shadow"
//                     style={{
//                       width: "150px",
//                       height: "150px",
//                       objectFit: "cover",
//                     }}
//                     onError={(e) => {
//                       e.target.src = "https://via.placeholder.com/150";
//                     }}
//                   />
//                   <Badge
//                     color={
//                       profileData.status === "Active" ? "success" : "danger"
//                     }
//                     className="position-absolute border-2 border-white"
//                     style={{ bottom: "10px", right: "10px", padding: "5px" }}
//                   >
//                     {profileData.status === "Active" ? (
//                       <CheckCircle size={14} />
//                     ) : (
//                       <XCircle size={14} />
//                     )}{" "}
//                     {profileData.status}
//                   </Badge>
//                 </div>
//                 <h4 className="font-weight-bold mb-0">
//                   {profileData.fullname}
//                 </h4>
//                 <p className="text-muted small">{profileData.email}</p>

//                 <hr />

//                 <div className="text-left px-2 mt-2">
//                   <p className="mb-1 small text-dark">
//                     <Phone size={14} className="mr-1 text-primary" />
//                     <strong>Phone:</strong> {profileData.mobile}
//                   </p>
//                   <p className="mb-1 small text-dark">
//                     <Mail size={14} className="mr-1 text-primary" />
//                     <strong>Email:</strong> {profileData.email}
//                   </p>
//                 </div>
//               </CardBody>
//             </Card>
//           </Col>

//           {/* Right Column: Edit Form (Same as Pharma) */}
//           <Col lg="8" md="7">
//             <Card className="border-0 shadow-sm">
//               <CardHeader className="border-bottom bg-transparent">
//                 <CardTitle tag="h4" className="text-primary">
//                   <User size={20} className="mr-1" /> General Settings
//                 </CardTitle>
//               </CardHeader>
//               <CardBody className="pt-2">
//                 <Form onSubmit={handleSubmit}>
//                   <Row>
//                     <Col md="6" className="mb-1">
//                       <Label className="font-weight-bold">Full Name</Label>
//                       <Input
//                         type="text"
//                         name="fullname"
//                         value={profileData.fullname}
//                         onChange={handleChange}
//                         placeholder="Enter full name"
//                       />
//                     </Col>
//                     <Col md="6" className="mb-1">
//                       <Label className="font-weight-bold">Email Address</Label>
//                       <Input
//                         type="email"
//                         name="email"
//                         value={profileData.email}
//                         onChange={handleChange}
//                         placeholder="Enter email"
//                       />
//                     </Col>
//                     <Col md="6" className="mb-1">
//                       <Label className="font-weight-bold">Mobile Number</Label>
//                       <Input
//                         type="number"
//                         name="mobile"
//                         value={profileData.mobile}
//                         onChange={handleChange}
//                         placeholder="Enter mobile number"
//                       />
//                     </Col>
//                     <Col md="6" className="mb-1">
//                       <Label className="font-weight-bold">Profile Photo</Label>
//                       <Input
//                         type="file"
//                         onChange={handleFileChange}
//                         className="form-control"
//                       />
//                     </Col>
//                   </Row>

//                   <h5 className="mt-2 mb-2 border-bottom pb-1 text-primary">
//                     <Lock size={18} className="mr-1" /> Security Settings
//                   </h5>
//                   <Row>
//                     <Col md="6" className="mb-1">
//                       <Label>New Password</Label>
//                       <Input
//                         type="password"
//                         name="password"
//                         value={profileData.password}
//                         onChange={handleChange}
//                         placeholder="Leave blank to keep current"
//                       />
//                     </Col>
//                     <Col md="6" className="mb-1">
//                       <Label>Confirm Password</Label>
//                       <Input
//                         type="password"
//                         name="cnfmPassword"
//                         value={profileData.cnfmPassword}
//                         onChange={handleChange}
//                         placeholder="Confirm new password"
//                       />
//                     </Col>
//                   </Row>

//                   <div className="d-flex justify-content-end mt-2">
//                     <Button
//                       color="primary"
//                       type="submit"
//                       className="px-3 shadow"
//                     >
//                       Save Changes
//                     </Button>
//                   </div>
//                 </Form>
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     </React.Fragment>
//   );
// };

// export default EditProfile;


import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
  Row,
  Col,
  Button,
  Form,
  Label,
  Input,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
} from "reactstrap";
import { User, Mail, Phone, Lock, CheckCircle, XCircle } from "react-feather";
import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
import axiosConfig from "../axiosConfig";
import "../assets/scss/pages/users-profile.scss";

const EditProfile = () => {
  const [profileData, setProfileData] = useState({
    fullname: "",
    email: "",
    mobile: "",
    password: "",
    cnfmPassword: "",
    adminimg: "", // Isme hum image store karenge
    status: "Active",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const baseURL = axiosConfig.defaults.baseURL; // axiosConfig se base URL liya
  const doctorId = localStorage.getItem("userId");

  // ================= GET PROFILE =================
  useEffect(() => {
    if (!doctorId) return;

    axiosConfig
      .get(`/doctorPanel/viewById/${doctorId}`)
      .then((res) => {
        const data = res.data?.data;
        if (data) {
          setProfileData({
            fullname: data.fullname || "",
            email: data.email || "",
            mobile: data.mobile || "",
            password: "",
            cnfmPassword: "",
            // Navbar ki tarah dono fields check kar rhe hain
            adminimg: data.image || data.adminimg || "",
            status: data.status || "Active",
          });
        }
      })
      .catch((err) => {
        console.error("Profile Fetch Error:", err);
      });
  }, [doctorId]);

  // ================= IMAGE URL (EXACT SAME AS NAVBAR) =================
  const getImageUrl = () => {
    const imgPath = profileData.adminimg;
    if (imgPath) {
      if (imgPath.startsWith("http")) return imgPath;

      // Slashes handle karne ke liye clean path
      const cleanBaseUrl = baseURL.endsWith("/") ? baseURL : `${baseURL}/`;
      return `${cleanBaseUrl}Images/${imgPath}`;
    }
    return "https://via.placeholder.com/150?text=User";
  };
  // ================= INPUT HANDLERS =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // ================= UPDATE PROFILE =================
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", profileData.fullname);
    formData.append("email", profileData.email);
    formData.append("mobile", profileData.mobile);

    if (profileData.password) {
      formData.append("password", profileData.password);
      formData.append("cnfmPassword", profileData.cnfmPassword);
    }

    if (selectedFile) {
      formData.append("image", selectedFile);
    }

    axiosConfig
      .put(`/doctorPanel/doctor-edit/${doctorId}`, formData)
      .then(() => {
        Swal.fire("Success", "Profile updated successfully", "success");
        window.location.reload(); // refresh image + navbar
      })
      .catch((err) => {
        console.error("Update Error:", err);
        Swal.fire("Error", "Profile update failed", "error");
      });
  };

  return (
    <React.Fragment>
      <Breadcrumbs
        breadCrumbTitle="Account Settings"
        breadCrumbParent="Doctor"
        breadCrumbActive="Edit Profile"
      />

      <div id="user-profile" className="p-1">
        <Row>
          {/* ===== LEFT PROFILE CARD ===== */}
          <Col lg="4" md="5">
            <Card className="border-0 shadow-sm text-center">
              <CardBody>
                <img
                  src={getImageUrl()}
                  alt="profile"
                  className="rounded-circle shadow"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/150?text=User";
                  }}
                />

                <Badge
                  color={profileData.status === "Active" ? "success" : "danger"}
                  className="mt-1"
                >
                  {profileData.status === "Active" ? (
                    <CheckCircle size={14} />
                  ) : (
                    <XCircle size={14} />
                  )}{" "}
                  {profileData.status}
                </Badge>

                <h4 className="mt-1">{profileData.fullname}</h4>
                <p className="text-muted">{profileData.email}</p>

                <p>
                  <Phone size={14} /> {profileData.mobile}
                </p>
              </CardBody>
            </Card>
          </Col>

          {/* ===== RIGHT FORM ===== */}
          <Col lg="8" md="7">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle tag="h4">
                  <User size={18} /> Edit Profile
                </CardTitle>
              </CardHeader>

              <CardBody>
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md="6">
                      <Label>Full Name</Label>
                      <Input
                        name="fullname"
                        value={profileData.fullname}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md="6">
                      <Label>Email</Label>
                      <Input
                        name="email"
                        value={profileData.email}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md="6" className="mt-1">
                      <Label>Mobile</Label>
                      <Input
                        name="mobile"
                        value={profileData.mobile}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md="6" className="mt-1">
                      <Label>Profile Image</Label>
                      <Input type="file" onChange={handleFileChange} />
                    </Col>

                    <Col md="6" className="mt-1">
                      <Label>Password</Label>
                      <Input
                        type="password"
                        name="password"
                        value={profileData.password}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md="6" className="mt-1">
                      <Label>Confirm Password</Label>
                      <Input
                        type="password"
                        name="cnfmPassword"
                        value={profileData.cnfmPassword}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md="12" className="mt-2 text-right">
                      <Button color="primary" type="submit">
                        Save Changes
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </React.Fragment>
  );
};

export default EditProfile;
