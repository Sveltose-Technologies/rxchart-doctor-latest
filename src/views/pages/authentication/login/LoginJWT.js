// import React from "react";
// import { Link } from "react-router-dom";
// import { CardBody, FormGroup, Form, Input, Button, Label } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Mail, Lock, Check } from "react-feather";
// import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";
// import { connect } from "react-redux";
// import { Route } from "react-router-dom";
// import swal from "sweetalert";
// import axiosConfig from "../../../../axiosConfig";
// class LoginJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       email: "",
//       password: "",
//       // token: "",
//     };
//   }
//   handlechange = (e) => {
//     e.preventDefault();
//     this.setState({ [e.target.name]: e.target.value });
//   };

//   // checkHandler = (e) => {
//   //   e.preventDefault();
//   //   if (e.target.value.trim() == "") {
//   //     this.setState({
//   //       // username: e.target.value.trim(),
//   //       // mobile: "",
//   //       email: "",
//   //     });
//   //     return;
//   //   }
//   //   if (isNaN(e.target.value.trim())) {
//   //     if (
//   //       /^([A-Za-z0-9_\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/.test(
//   //         e.target.value.trim()
//   //       ) === false
//   //     ) {
//   //       //invalid email
//   //       this.setState({
//   //         // username: e.target.value.trim(),
//   //         // mobile: "",
//   //         email: "",
//   //         // _id: "62dfe40467dfb9d7ac812fce",
//   //       });
//   //     } else {
//   //       // valid mail
//   //       this.setState({
//   //         // username: e.target.value.trim(),
//   //         // mobile: "",
//   //         email: e.target.value.trim(),
//   //         // _id: "62dfe40467dfb9d7ac812fce",
//   //       });
//   //     }
//   //   } else {
//   //     //valid mobile
//   //     this.setState({
//   //       // username: e.target.value.trim(),
//   //       // mobile: e.target.value.trim(),
//   //       email: "",
//   //       // _id: "62dfe40467dfb9d7ac812fce",
//   //     });
//   //   }
//   // };

//   handleLogin = (e) => {
//     e.preventDefault();

//     axiosConfig
//       .post("/doctorPanel/login", this.state)
//       .then((response) => {
//         if (response.data?.status === true) {
//           this.setState({ ad_token: response?.data.user.token });
//           localStorage.setItem("ad-token", response?.data.user.token);
//           localStorage.setItem("userId", response.data.user._id);
//           localStorage.setItem("doctor", JSON.stringify(response.data.user));
//           swal(`${response.data.message}`);
//           window.location.replace("/");
//         }
//       })
//       .catch((error) => {
//         console.log(error);
//         swal(
//           "error!",
//           "Invalied! Please enter valied Email. or Password",
//           "error"
//         );
//       });
//   };
//   render() {
//     return (
//       <React.Fragment>
//         <CardBody className="pt-1">
//           <Form onSubmit={this.handleLogin}>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="email"
//                 name="email"
//                 placeholder="E-mail "
//                 value={this.state.email}
//                 onChange={this.handlechange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Mail size={15} />
//               </div>
//               <Label>Email </Label>
//             </FormGroup>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={this.state.password}
//                 onChange={this.handlechange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Lock size={15} />
//               </div>
//               <Label>Password</Label>
//             </FormGroup>
//             <FormGroup className="d-flex justify-content-between align-items-center">
//               <Checkbox
//                 color="primary"
//                 icon={<Check className="vx-icon" size={16} />}
//                 label="Remember me"
//                 defaultChecked={false}
//                 onChange={this.handleRemember}
//                 required
//               />
//               <div className="float-right">
//                 <Link to="/pages/forgot-password">Forgot Password?</Link>
//               </div>
//             </FormGroup>
//             <div className="d-flex justify-content-between">
//               <Route
//                 render={({ history }) => (
//                   <Button.Ripple color="primary" type="submit">
//                     Login
//                   </Button.Ripple>
//                 )}
//               />
//             </div>
//           </Form>
//         </CardBody>
//       </React.Fragment>
//     );
//   }
// }
// const mapStateToProps = (state) => {
//   return {
//     values: state.auth.login,
//   };
// };
// export default connect(mapStateToProps, { loginWithJWT })(LoginJWT);





import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { CardBody, FormGroup, Form, Input, Button, Label, Col } from "reactstrap";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Mail, Lock, Check } from "react-feather";
import { useDispatch } from "react-redux";
import swal from "sweetalert";
import axiosConfig from "../../../../axiosConfig";
import logo from '../../../../assets/img/logo/jeet.png.jpeg'
import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";

const LoginJWT = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const dispatch = useDispatch();
  const history = useHistory();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
  };

  const handleRemember = () => {
    setRememberMe(!rememberMe);
  };

  const handleLogin = (e) => {
  e.preventDefault();
  
  // Email ko trim karein (spaces hatane ke liye) aur lowercase karein
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  axiosConfig
    .post("/doctorPanel/login", { 
      email: cleanEmail, 
      password: cleanPassword 
    })
    .then((response) => {
      if (response.data?.status === true) {
        localStorage.setItem("ad-token", response?.data.user.token);
        localStorage.setItem("userId", response.data.user._id);
        localStorage.setItem("doctor", JSON.stringify(response.data.user));
        swal("Success!", "Login successfully!", "success");
        history.replace("/");
      } else {
        swal("Error!", response.data.message || "Invalid Login", "error");
      }
    })
    .catch((error) => {
     
      const errorMsg = error.response?.data?.message || "Invalid Email or Password";
      swal("Error!", errorMsg, "error");
    });
};

  return (
    <React.Fragment>
      <CardBody className="pt-1">
      <div className="logo-container mb-2">
            <img
              src={logo}
              alt="Logo"
              style={{ width: "170px", height: "120px", paddingLeft: "70px",marginBottom:"20px" }}
            />
          </div>

        <Form onSubmit={handleLogin}>
          <FormGroup className="form-label-group position-relative has-icon-left">
            <Input
              type="email"
              name="email"
              placeholder="E-mail"
              value={email}
              onChange={handleChange}
              required
            />
            <div className="form-control-position">
              <Mail size={15} />
            </div>
            <Label>Email</Label>
          </FormGroup>
          <FormGroup className="form-label-group position-relative has-icon-left">
            <Input
              type="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={handleChange}
              required
            />
            <div className="form-control-position">
              <Lock size={15} />
            </div>
            <Label>Password</Label>
          </FormGroup>
          <FormGroup className="d-flex justify-content-between align-items-center">
            <Checkbox
              color="primary"
              icon={<Check className="vx-icon" size={16} />}
              label="Remember me"
              checked={rememberMe}
              onChange={handleRemember}
            />
            <div className="float-right">
              <Link to="/pages/forgot-password">Forgot Password?</Link>
            </div>
          </FormGroup>
          <div className="d-flex justify-content-between">
            <Button.Ripple color="primary" type="submit" style={{height:"3rem"}}>
              Login Dr
            </Button.Ripple>
            <Col lg="7" xl="7" md="7" xs="12">
                <div className="mt-2">
                  <Link to={"/pages/register"}>New User Register Here..</Link>
                </div>
              </Col>
          </div>
        </Form>
      </CardBody>
    </React.Fragment>
  );
};

export default LoginJWT;
