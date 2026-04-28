// import React, { useState, useEffect } from "react";
// import {
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// import axiosConfig from "../../../axiosConfig";
// import * as Icon from "react-feather";
// import { useHistory } from "react-router-dom";

// const NavbarUser = () => {
//   const [doctorView, setDoctorView] = useState({});
//   const history = useHistory();

//   useEffect(() => {
//     const fetchNotifications = async () => {
//       const token = localStorage.getItem("ad-token");
//       if (!token) {
//         sessionStorage.clear();
//         window.location.replace("/#/pages/login");
//         return;
//       }
//       try {
//         const userdata = localStorage.getItem("userId");
//         const response = await axiosConfig.get(
//           `/doctorPanel/viewById/${userdata}`
//         );
//         setDoctorView(response.data.data);
//         console.log(response.data.data)
//       } catch (error) {
//         console.error(
//           "Something went wrong while fetching notifications.",
//           error
//         );
//       }
//     };

//     fetchNotifications();
//   }, []);

//   const handleNavigation = (e, path) => {
//     e.preventDefault();
//     // history.push(path);
//     window.location.replace(path);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("ad-token");
//     localStorage.clear();
//     history.push("/pages/login");
//   };

//   return (
//     <ul className="nav navbar-nav navbar-nav-user float-right">
//       <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
//         <DropdownToggle tag="a" className="nav-link dropdown-user-link">
//           <div className="user-nav d-sm-flex d-none">
//             <span className="user-name text-bold-600" color="#fff">
//               {doctorView?.fullname || "Guest"}
//             </span>
//           </div>
//           <span data-tour="user">
//             <img
//               src={
//                 doctorView?.image
//                   ? `https://node.yahuplus.in/Images/${doctorView.image}`
//                   : "https://via.placeholder.com/40?text=User"
//               }
//               className="round"
//               height="40"
//               width="40"
//               alt="avatar"
//             />
//           </span>
//         </DropdownToggle>
//         <DropdownMenu right>
//           <DropdownItem
//             tag="a"
//             href="#"
//             onClick={(e) => handleNavigation(e, "/#/pages/profile")}
//           >
//             <Icon.User size={14} className="mr-50" />
//             <span className="align-middle">Edit Profile</span>
//           </DropdownItem>

//           <DropdownItem divider />
//           <DropdownItem tag="a" onClick={handleLogout}>
//             <Icon.Power size={14} className="mr-50" />
//             <span className="align-middle">Log Out</span>
//           </DropdownItem>
//         </DropdownMenu>
//       </UncontrolledDropdown>
//     </ul>
//   );
// };

// export default NavbarUser;



import React, { useState, useEffect } from "react";
import {
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
} from "reactstrap";
import axiosConfig from "../../../axiosConfig";
import * as Icon from "react-feather";
import { useHistory } from "react-router-dom";

const NavbarUser = () => {
  const [doctorView, setDoctorView] = useState({});
  const history = useHistory();

  // axiosConfig se dynamic base URL le rha hai
  const BASE_URL = axiosConfig.defaults.baseURL;

  useEffect(() => {
    const fetchNotifications = async () => {
      const token = localStorage.getItem("ad-token");
      if (!token) {
        localStorage.clear();
        sessionStorage.clear();
        history.push("/pages/login");
        return;
      }
      try {
        const userdata = localStorage.getItem("userId");
        const response = await axiosConfig.get(
          `/doctorPanel/viewById/${userdata}`,
        );
        // JSON structure ke hisaab se data set kar rha hai
        setDoctorView(response.data.data || {});
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchNotifications();
  }, [history]);

  const handleNavigation = (path) => {
    history.push(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    history.push("/pages/login");
  };

  // Image URL logic
  const getImageUrl = () => {
    const imgPath = doctorView?.image || doctorView?.adminimg;
    if (imgPath) {
      if (imgPath.startsWith("http")) return imgPath;
      return `${BASE_URL}Images/${imgPath}`;
    }
    return "https://via.placeholder.com/40?text=User";
  };

  return (
    <ul className="nav navbar-nav navbar-nav-user float-right">
      <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
        <DropdownToggle tag="a" className="nav-link dropdown-user-link">
          <div className="user-nav d-sm-flex d-none">
            <span className="user-name text-bold-600">
              {doctorView?.fullname || "Doctor"}
            </span>
            <span className="user-status">Available</span>
          </div>
          <span data-tour="user">
            <img
              src={getImageUrl()}
              className="round"
              height="40"
              width="40"
              alt="avatar"
              style={{ objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/40?text=User";
              }}
            />
          </span>
        </DropdownToggle>
        <DropdownMenu right>
          <DropdownItem
            tag="div"
            className="cursor-pointer"
            onClick={() => handleNavigation("/pages/profile")}
          >
            <Icon.User size={14} className="mr-50" />
            <span className="align-middle">Edit Profile</span>
          </DropdownItem>

          <DropdownItem divider />

          <DropdownItem
            tag="div"
            className="cursor-pointer"
            onClick={handleLogout}
          >
            <Icon.Power size={14} className="mr-50" />
            <span className="align-middle">Log Out</span>
          </DropdownItem>
        </DropdownMenu>
      </UncontrolledDropdown>
    </ul>
  );
};

export default NavbarUser;