// import React from "react";
// import {
//   Card,
//   CardBody,
//   Input,
//   Row,
//   Col,
//   Button,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// import axiosConfig from "../axiosConfig";
// import { ContextLayout } from "../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import {  Eye, Edit,Trash2, ChevronDown } from "react-feather";
// import "../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
// // import SwitchEvent from "../forms/form-elements/switch/SwitchEvent";
// import swal from "sweetalert";

// class Prescriptionhistory extends React.Component {
//   state = {
//     rowData: [],
//     paginationPageSize: 20,
//     currenPageSize: "",
//     getPageSize: "",
//     defaultColDef: {
//       sortable: true,
//       editable: true,
//       resizable: true,
//       suppressMenu: true,
//     },
//     columnDefs: [
//       {
//         headerName: "S.No",
//         valueGetter: "node.rowIndex + 1",
//         field: "node.rowIndex + 1",
//         width: 100,
//         filter: true,
//         // checkboxSelection: true,
//         // headerCheckboxSelectionFilteredOnly: true,
//         // headerCheckboxSelection: true,
//       },
//       {
//         headerName: "Image",
//         field: "userimg",
//         filter: false,
//         width: 100,
//         setColumnVisible: false,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               {params.data.userimg.map((i) => (
//                 <img
//                   className=" rounded-circle  mr-3"
//                   src={i}
//                   alt="user avatar"
//                   height="40"
//                   width="40"
//                 />
//               ))}
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Patient Name",
//         field: "patientname",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.PatientId?.fullname}</span>
             
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Patient Id",
//         field: "patientid",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.prescDoctor.walletId}</span>
//             </div>
//           );
//         },
//       },

//     //   {
//     //     headerName: "Email ID",
//     //     field: "email	",
//     //     filter: true,
//     //     width: 150,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div className="d-flex align-items-center cursor-pointer">
//     //           <span>{params.data.email}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },
//       {
//         headerName: "Phone Number",
//         field: "mobile",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="d-flex align-items-center cursor-pointer">
//               <span>{params.data.mobile}</span>
//             </div>
//           );
//         },
//       },
//     //   {
//     //     headerName: "Address",
//     //     field: "address",
//     //     filter: true,
//     //     width: 180,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div className="d-flex align-items-center cursor-pointer">
//     //           <span>{params.data.city}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },
//       // {
//       //   headerName: "DOB",
//       //   field: "dob	",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="d-flex align-items-center cursor-pointer">
//       //         <span>{params.data.email}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//     //   {
//     //     headerName: "Start Time",
//     //     field: "starttime",
//     //     filter: true,
//     //     width: 150,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div>
//     //           <span>{params.data?.updatedAt.split("T")[1].split(".")[0]}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },
//     //   {
//     //     headerName: "End Time",
//     //     field: "endtime",
//     //     filter: true,
//     //     width: 150,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div>
//     //           <span>{params.data?.createdAt.split("T")[1].split(".")[0]}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },
//     //   {
//     //     headerName: " Date",
//     //     field: "date",
//     //     filter: true,
//     //     width: 120,
//     //     cellRendererFramework: (params) => {
//     //       return (
//     //         <div>
//     //           <span>{params.data?.dob}</span>
//     //         </div>
//     //       );
//     //     },
//     //   },

//       {
//         headerName: " Gender",
//         field: "gender",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.bithplace}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   headerName: "Status",
//       //   field: "dateofregister",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.status}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Actions",
//         field: "sortorder",
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div className="actions cursor-pointer">
//               <Route
//                 render={({ history }) => (
//                   <Eye
//                     className="mr-50"
//                     size="25px"
//                     color="green"
//                     onClick={() =>
//                       history.push(`/View-Prescription-history/${params.data._id}`)
//                     }
//                   />
//                 )}
//               />
//               {/*
//               <Route
//                 render={({ history }) => (
//                   <Edit
//                     className="mr-50"
//                     size="25px"
//                     color="blue"
//                     onClick={() =>
//                       history.push(`/app/user/editUser/${params.data._id}`)
//                     }
//                   />
//                 )}
//               />
//                */}
//               <Trash2
//                 className="mr-50"
//                 size="25px"
//                 color="red"
//                 onClick={() => {
//                   let selectedData = this.gridApi.getSelectedRows();
//                   this.runthisfunction(params.data._id);
//                   // this.gridApi.updateRowData({ remove: selectedData });
//                 }}
//               />
//             </div>
//           );
//         },
//       },
//     ],
//   };
//   async componentDidMount() {
//     const doctorId = localStorage.getItem("userId")
//     await axiosConfig.get(`/presFrom/view-by-doctor/${doctorId}`).then((response) => {
//       let rowData = response.data?.prescription;
//       this.setState({rowData});
//       console.log(rowData);
      
//     });
//   }

//   async runthisfunction(id) {
//     swal(
//       `Sure You Want To Delete It`,
//       "Delete Or Cancel",

//       {
//         buttons: {
//           cancel: "Cancel",
//           catch: { text: "Delete ", value: "delete" },
//         },
//       }
//     ).then((value) => {
//       switch (value) {
//         case "delete":
//           axiosConfig.get(`/admin/dltuser/${id}`).then(
//             (response) => {
//               this.componentDidMount();
//               console.log(response);
//             },
//             (error) => {
//               console.log(error);
//             }
//           );
//           break;
//         default:
//           break;
//       }
//     });
//   }
//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//     this.setState({
//       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
//       getPageSize: this.gridApi.paginationGetPageSize(),
//       totalPages: this.gridApi.paginationGetTotalPages(),
//     });
//   };
//   updateSearchQuery = (val) => {
//     this.gridApi.setQuickFilter(val);
//   };
//   filterSize = (val) => {
//     if (this.gridApi) {
//       this.gridApi.paginationSetPageSize(Number(val));
//       this.setState({
//         currenPageSize: val,
//         getPageSize: val,
//       });
//     }
//   };
//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;
//     return (
//       console.log(rowData),
//       (
//         <div>
//         <h2>Prescription History</h2>

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
                
//                 <CardBody>
//                   {this.state.rowData === null ? null : (
//                     <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                       <div className="d-flex flex-wrap justify-content-between align-items-center">
//                         <div className="mb-1">
//                           <UncontrolledDropdown className="p-1 ag-dropdown">
//                             <DropdownToggle tag="div">
//                               {this.gridApi
//                                 ? this.state.currenPageSize
//                                 : "" * this.state.getPageSize -
//                                   (this.state.getPageSize - 1)}{" "}
//                               -{" "}
//                               {this.state.rowData.length -
//                                 this.state.currenPageSize *
//                                   this.state.getPageSize >
//                               0
//                                 ? this.state.currenPageSize *
//                                   this.state.getPageSize
//                                 : this.state.rowData.length}{" "}
//                               of {this.state.rowData.length}
//                               <ChevronDown className="ml-50" size={15} />
//                             </DropdownToggle>
//                             <DropdownMenu right>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(20)}
//                               >
//                                 20
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(50)}
//                               >
//                                 50
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(100)}
//                               >
//                                 100
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(134)}
//                               >
//                                 134
//                               </DropdownItem>
//                             </DropdownMenu>
//                           </UncontrolledDropdown>
//                         </div>
//                         <div className="d-flex flex-wrap justify-content-between mb-1">
//                           <div className="table-input mr-1">
//                             <Input
//                               placeholder="search..."
//                               onChange={(e) =>
//                                 this.updateSearchQuery(e.target.value)
//                               }
//                               value={this.state.value}
//                             />
//                           </div>
//                           <div className="export-btn">
//                             <Button.Ripple
//                               color="primary"
//                               onClick={() => this.gridApi.exportDataAsCsv()}
//                             >
//                               Export as CSV
//                             </Button.Ripple>
//                           </div>
//                         </div>
//                       </div>
//                       <ContextLayout.Consumer>
//                         {(context) => (
//                           <AgGridReact
//                             gridOptions={{}}
//                             rowSelection="multiple"
//                             defaultColDef={this.state.defaultColDef}
//                             columnDefs={this.state.columnDefs}
//                             rowData={this.state.rowData}
//                             onGridReady={this.onGridReady}
//                             colResizeDefault={"shift"}
//                             animateRows={true}
//                             floatingFilter={false}
//                             pagination={true}
//                             paginationPageSize={this.state.paginationPageSize}
//                             pivotPanelShow="always"
//                             enableRtl={context.state.direction === "rtl"}
//                           />
//                         )}
//                       </ContextLayout.Consumer>
//                     </div>
//                   )}
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>
//         </div>
//       )
//     );
//   }
// }
// export default Prescriptionhistory;


// import React from "react";
// import {
//   Card,
//   CardBody,
//   Input,
//   Row,
//   Col,
//   Button,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// import axiosConfig from "../axiosConfig";
// import { ContextLayout } from "../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Trash2, ChevronDown } from "react-feather";
// import "../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../assets/scss/pages/users.scss";
// import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
// import swal from "sweetalert";

// class PrescriptionHistory extends React.Component {
//   state = {
//     rowData: [],
//     paginationPageSize: 20,
//     currenPageSize: 1,
//     getPageSize: 20,
//     defaultColDef: {
//       sortable: true,
//       editable: false,
//       resizable: true,
//       suppressMenu: true,
//     },
//     columnDefs: [
//       {
//         headerName: "S.No",
//         valueGetter: "node.rowIndex + 1",
//         width: 100,
//       },
//       {
//         headerName: "Image",
//         field: "userimg",
//         filter: false,
//         width: 100,
//         cellRendererFramework: (params) => (
//           <div className="d-flex align-items-center cursor-pointer">
//             {params.data.userimg?.map((img, idx) => (
//               <img
//                 key={idx}
//                 className="rounded-circle mr-3"
//                 src={img}
//                 alt="user avatar"
//                 height="40"
//                 width="40"
//               />
//             ))}
//           </div>
//         ),
//       },
//       {
//         headerName: "Patient Name",
//         field: "patientname",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => (
//           <span>{params.data?.[0].PatientId.fullname || "N/A"}</span>
//         ),
//       },
//       {
//         headerName: "Patient ID",
//         field: "patientid",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => (
//           <span>{params.data?.prescription.PatientId || "N/A"}</span>
//         ),
//       },
//       {
//         headerName: "Phone Number",
//         field: "mobile",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => (
//           <span>{params.data?.mobile || "N/A"}</span>
//         ),
//       },
//       {
//         headerName: "Gender",
//         field: "gender",
//         filter: true,
//         width: 100,
//         cellRendererFramework: (params) => (
//           <span>{params.data?.bithplace || "N/A"}</span>
//         ),
//       },
//       {
//         headerName: "Actions",
//         field: "actions",
//         width: 150,
//         cellRendererFramework: (params) => (
//           <div className="actions cursor-pointer">
//             <Eye
//               className="mr-50"
//               size="25px"
//               color="green"
//               onClick={() =>
//                 this.props.history.push(
//                   `/View-Prescription-history/${params.data._id}`
//                 )
//               }
//             />
//             <Trash2
//               className="mr-50"
//               size="25px"
//               color="red"
//               onClick={() => this.handleDelete(params.data._id)}
//             />
//           </div>
//         ),
//       },
//     ],
//   };

//   async componentDidMount() {
//     const doctorId = JSON.parse(localStorage.getItem("doctor"));
//     try {
//       const response = await axiosConfig.get(`/presFrom/view-by-doctor/${doctorId._}`);
//       const rowData = response.data?.prescription
//       console.log("list of prescriptionhistory=>",rowData);
      
//       this.setState({rowData});
//     } catch (error) {
//       console.error("Error fetching prescription data:", error);
//     }
//   }

//   handleDelete = async (id) => {
//     swal("Are you sure you want to delete?", "Delete or cancel", {
//       buttons: {
//         cancel: "Cancel",
//         confirm: { text: "Delete", value: true },
//       },
//     }).then((confirmed) => {
//       if (confirmed) {
//         axiosConfig.delete(`/admin/dltuser/${id}`).then(
//           () => {
//             this.componentDidMount();
//             swal("Deleted successfully!", "", "success");
//           },
//           (error) => {
//             console.error("Error deleting user:", error);
//             swal("Error deleting user!", "", "error");
//           }
//         );
//       }
//     });
//   };

//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//     this.setState({
//       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
//       getPageSize: this.gridApi.paginationGetPageSize(),
//     });
//   };

//   updateSearchQuery = (val) => {
//     if (this.gridApi) {
//       this.gridApi.setQuickFilter(val);
//     }
//   };

//   filterSize = (val) => {
//     if (this.gridApi) {
//       this.gridApi.paginationSetPageSize(Number(val));
//       this.setState({ getPageSize: Number(val) });
//     }
//   };

//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;

//     return (
//       <div>
//         <Breadcrumbs
//           breadCrumbTitle="Prescription History"
//           breadCrumbParent="Home"
//           breadCrumbActive="History"
//         />
//         <Row className="app-user-list">
//           <Col sm="12">
//             <Card>
//               <CardBody>
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <div className="d-flex flex-wrap justify-content-between align-items-center mb-1">
//                     <div>
//                       <UncontrolledDropdown className="p-1 ag-dropdown">
//                         <DropdownToggle tag="div">
//                           {`${this.state.currenPageSize} - ${
//                             this.state.rowData.length
//                           } of ${this.state.rowData.length}`}
//                           <ChevronDown className="ml-50" size={15} />
//                         </DropdownToggle>
//                         <DropdownMenu right>
//                           {[20, 50, 100].map((size) => (
//                             <DropdownItem
//                               key={size}
//                               tag="div"
//                               onClick={() => this.filterSize(size)}
//                             >
//                               {size}
//                             </DropdownItem>
//                           ))}
//                         </DropdownMenu>
//                       </UncontrolledDropdown>
//                     </div>
//                     <div className="table-input mr-1">
//                       <Input
//                         placeholder="Search..."
//                         onChange={(e) => this.updateSearchQuery(e.target.value)}
//                       />
//                     </div>
//                     <div>
//                       <Button.Ripple
//                         color="primary"
//                         onClick={() => this.gridApi.exportDataAsCsv()}
//                       >
//                         Export as CSV
//                       </Button.Ripple>
//                     </div>
//                   </div>
//                   <ContextLayout.Consumer>
//                     {(context) => (
//                       <AgGridReact
//                         gridOptions={{}}
//                         rowSelection="multiple"
//                         defaultColDef={defaultColDef}
//                         columnDefs={columnDefs}
//                         rowData={rowData}
//                         onGridReady={this.onGridReady}
//                         pagination={true}
//                         paginationPageSize={this.state.paginationPageSize}
//                         enableRtl={context.state.direction === "rtl"}
//                       />
//                     )}
//                   </ContextLayout.Consumer>
//                 </div>
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     );
//   }
// }

// export default PrescriptionHistory;



import React, { useState, useEffect, useRef, useContext } from "react";
import {
  Card,
  CardBody,
  Input,
  Row,
  Col,
  Button,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
} from "reactstrap";
import axiosConfig from "../axiosConfig";
import { ContextLayout } from "../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Eye, Trash2, ChevronDown } from "react-feather";
import "../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../assets/scss/pages/users.scss";
import Breadcrumbs from "../components/@vuexy/breadCrumbs/BreadCrumb";
import swal from "sweetalert";
import DefaultImage from '../assets/img/patient.jpeg'
import { param } from "jquery";

const PrescriptionHistory = ({ history }) => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState(1);
  const [getPageSize, setPageSize] = useState(20);
  const [gridApi, setGridApi] = useState(null);

  const defaultColDef = {
    sortable: true,
    editable: false,
    resizable: true,
    suppressMenu: true,
  };

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      width: 100,
    },
    {
      headerName: "Image",
      field: "image",
      filter: false,
      width: 100,
      cellRendererFramework: (params) => {
        // <div className="d-flex align-items-center cursor-pointer">
        //   {params.data.PatientId?.image?.map((img, idx) => (
        //     <img
        //       key={idx}
        //       className="rounded-circle mr-3"
        //       src={img}
        //       alt="user avatar"
        //       height="40"
        //       width="40"
        //     />
        //   ))}
        // </div>
        const imageUrl = params.data?.PatientId?.image
        if(imageUrl){
          return(
            <img
            src={imageUrl}
            alt="user avtar"
            className="rounded-circle mr-3"
            height={40}
            width={40}
            />
          )
        }
        else{
          return(
            <img
            src={DefaultImage}
            alt="default avtar"
            className="rounded-circle mr-3"
            height={40}
            width={40}
            />
          )
        }
     },
    },
    {
      headerName: "Patient Name",
      field: "patientname",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => {
        console.log("Prescription Data:", params?.data?.PatientId?.fullname);
        // const PatientId = params.data
        return <span>{params?.data?.PatientId?.fullname}</span>
      },
    },
    {
      headerName: "Patient ID",
      field: "patientid",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => {
        const prescription = params?.data?.PatientId?._id;

        return <span>{prescription || "N/A"}</span>;
      },
    },
    {
      headerName: "Phone Number",
      field: "mobile",
      filter: true,
      width: 150,
      cellRendererFramework: (params) => {
        const PatientId = params.data?.PatientId
        return <span>{PatientId.mobileNumber || "N/A"}</span>
      },
    },
    {
      headerName: "Gender",
      field: "gender",
      filter: true,
      width: 100,
      cellRendererFramework: (params) => {
        const PatientId = params?.data?.PatientId
        return <span>{PatientId.gender || "N/A"}</span>
      },
    },
    {
      headerName: "Actions",
      field: "actions",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer">
          <Eye
            className="mr-50"
            size="25px"
            color="green"
            onClick={() =>
              history.push(`/View-Prescription-history/${params.data._id}`)
            }
          />
          <Trash2
            className="mr-50"
            size="25px"
            color="red"
            onClick={() => handleDelete(params.data._id)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const doctorId = JSON.parse(localStorage.getItem("doctor"));
      try {
        const response = await axiosConfig.get(
          `/presFrom/view-by-doctor/${doctorId._id}`
        );
        const data = response.data?.prescription || [];
        console.log("prescription history list ",data);
        
        setRowData(data);
      } catch (error) {
        console.error("Error fetching prescription data:", error);
      }
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
    swal("Are you sure you want to delete?", "Delete or cancel", {
      buttons: {
        cancel: "Cancel",
        confirm: { text: "Delete", value: true },
      },
    }).then((confirmed) => {
      if (confirmed) {
        axiosConfig.delete(`/presFrom/delete-pres/${id}`).then(
          () => {
            swal("Deleted successfully!", "", "success");
            setRowData((prevData) => prevData.filter((row) => row._id !== id));
          },
          (error) => {
            console.error("Error deleting user:", error);
            swal("Error deleting user!", "", "error");
          }
        );
      }
    });
  };

  const onGridReady = (params) => {
    setGridApi(params.api);
    setCurrenPageSize(params.api.paginationGetCurrentPage() + 1);
    setPageSize(params.api.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApi && gridApi.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi) {
      gridApi.paginationSetPageSize(Number(val));
      setPageSize(Number(val));
    }
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Prescription History"
        breadCrumbParent="Home"
        breadCrumbActive="History"
      />
      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <CardBody>
              <div className="ag-theme-material w-100 my-2 ag-grid-table">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-1">
                  <div>
                    <UncontrolledDropdown className="p-1 ag-dropdown">
                      <DropdownToggle tag="div">
                        {`${currenPageSize} - ${rowData.length} of ${rowData.length}`}
                        <ChevronDown className="ml-50" size={15} />
                      </DropdownToggle>
                      <DropdownMenu right>
                        {[20, 50, 100].map((size) => (
                          <DropdownItem
                            key={size}
                            tag="div"
                            onClick={() => filterSize(size)}
                          >
                            {size}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                  <div className="table-input mr-1">
                    <Input
                      placeholder="Search..."
                      onChange={(e) => updateSearchQuery(e.target.value)}
                    />
                  </div>
                  <div>
                    <Button.Ripple
                      color="primary"
                      onClick={() => gridApi.exportDataAsCsv()}
                    >
                      Export as CSV
                    </Button.Ripple>
                  </div>
                </div>
                <ContextLayout.Consumer>
                  {(context) => (
                    <AgGridReact
                      gridOptions={{}}
                      rowSelection="multiple"
                      defaultColDef={defaultColDef}
                      columnDefs={columnDefs}
                      rowData={rowData}
                      onGridReady={onGridReady}
                      pagination={true}
                      paginationPageSize={paginationPageSize}
                      enableRtl={context.state.direction === "rtl"}
                    />
                  )}
                </ContextLayout.Consumer>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PrescriptionHistory;

