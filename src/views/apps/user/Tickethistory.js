import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Row,
  Col,
  Container,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Input,
  Badge,
} from "reactstrap";
import { MessageSquare, Eye, Send } from "react-feather";
import axiosConfig from "../../../axiosConfig";
import swal from "sweetalert";

const Tickethistory = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [viewModal, setViewModal] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // --- 1. GET DOCTOR INFO (LocalStorage से) ---
  const userId = localStorage.getItem("userId");
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const docName = userData?.fullname || userData?.name || "Doctor";

  const scrollToBottom = () => {
    if (chatEndRef.current)
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (userId) {
      console.log("📌 1. Doctor ID Detected:", userId);
      fetchDoctorTickets();
    }
  }, [userId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- 2. API: FETCH ALL TICKETS ---
  const fetchDoctorTickets = async () => {
    setLoading(true);
    const url = `/doctor-ticket/ticket-get-by-doctor/${userId}`;
    console.log("📡 2. [GET] Calling Tickets API:", url);

    try {
      const res = await axiosConfig.get(url);
      console.log("✅ 3. [RESPONSE] Tickets Data Received:", res.data);
      setTicketList(res.data?.data || []);
    } catch (err) {
      console.error("❌ Ticket API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- 3. API: FETCH CHAT MESSAGES ---
  const fetchChats = async (ticketId, isBackground = false) => {
    if (!isBackground) setChatLoading(true);
    const url = `/doctor-conversation/get-by-doctor/${userId}`;
    console.log("🔍 4. [GET] Calling Chat History API:", url);

    try {
      const res = await axiosConfig.get(url);
      const allConvs = res.data?.data || [];
      console.log("📥 5. [RESPONSE] Full Chat List:", allConvs);

      const foundChat = allConvs.find(
        (c) => (c.ticketId?._id || c.ticketId || c._id) === ticketId,
      );

      if (foundChat) {
        console.log("🎯 6. Match Found! Messages:", foundChat.messages);
        setMessages(foundChat.messages || []);
      } else {
        setMessages([]);
      }
    } catch (err) {
      console.error("❌ Chat Fetch Error:", err);
    } finally {
      setChatLoading(false);
    }
  };

  // --- 4. AUTO REFRESH (Silent Polling) ---
  useEffect(() => {
    let interval;
    if (chatModal && selectedTicket) {
      interval = setInterval(() => {
        fetchChats(selectedTicket._id, true);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [chatModal, selectedTicket]);

  // --- 5. API: SEND MESSAGE ---
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedTicket) return;

    const payload = {
      adminId:
        selectedTicket.adminId?._id ||
        selectedTicket.adminId ||
        "69148df69d6774fee5440e64",
      doctorId: userId,
      ticketId: selectedTicket._id,
      senderType: "doctor",
      message: newMessage,
    };

    console.log("📤 7. [POST] Sending Message Payload:", payload);

    try {
      const res = await axiosConfig.post("/doctor-conversation/send", payload);
      console.log("🚀 8. [RESPONSE] Message Success:", res.data);
      setNewMessage("");
      fetchChats(selectedTicket._id, true);
    } catch (err) {
      console.error("❌ Send Message Error:", err);
    }
  };

  return (
    <Container fluid className="mt-4 text-dark">
      <Row className="mb-3">
        <Col>
          <h3 className="font-weight-bold">Doctor Ticket History</h3>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm mt-3">
        <CardBody className="p-0">
          <div className="table-responsive">
            <Table hover className="text-center align-middle m-0 text-dark">
              <thead className="bg-light">
                <tr>
                  <th>S.No</th>
                  <th>Ticket ID</th>
                  <th>Doctor Name</th>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Concern</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Chat</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="10" className="py-5">
                      <Spinner color="primary" />
                    </td>
                  </tr>
                ) : ticketList.length > 0 ? (
                  ticketList.map((ticket, index) => (
                    <tr key={ticket._id} className="border-bottom">
                      <td>{index + 1}</td>
                      <td className="font-weight-bold">
                        {ticket._id
                          ?.substring(ticket._id.length - 8)
                          .toUpperCase()}
                      </td>
                      <td>{docName}</td>
                      <td>{ticket.orderId || "N/A"}</td>
                      <td>
                        {ticket.dateOfOrder
                          ? ticket.dateOfOrder.split("T")[0]
                          : "N/A"}
                      </td>
                      <td>{ticket.concernName}</td>
                      <td
                        className="text-truncate"
                        style={{ maxWidth: "120px" }}
                      >
                        {ticket.ticketTitle}
                      </td>
                      <td>
                        <Badge
                          pill
                          color={
                            ticket.status === "Open" ? "success" : "secondary"
                          }
                        >
                          {ticket.status}
                        </Badge>
                      </td>
                      <td>
                        <Button
                          color="link"
                          className="p-0"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setChatModal(true);
                            fetchChats(ticket._id);
                          }}
                        >
                          <MessageSquare size={20} className="text-primary" />
                        </Button>
                      </td>
                      <td>
                        <Button
                          color="link"
                          className="p-0"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setViewModal(true);
                          }}
                        >
                          <Eye size={20} className="text-success" />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="py-5 text-muted">
                      No tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      {/* CHAT MODAL */}
      <Modal
        isOpen={chatModal}
        toggle={() => setChatModal(false)}
        centered
        size="md"
      >
        <ModalHeader toggle={() => setChatModal(false)}>
          Doctor Conversation
        </ModalHeader>
        <ModalBody className="p-0 bg-light">
          <div style={{ height: "400px", overflowY: "auto", padding: "15px" }}>
            {chatLoading ? (
              <div className="text-center mt-5">
                <Spinner size="sm" />
              </div>
            ) : messages.length > 0 ? (
              messages.map((m, i) => (
                <div
                  key={i}
                  className={`d-flex mb-2 ${m.senderType === "doctor" ? "justify-content-end" : "justify-content-start"}`}
                >
                  <div
                    className={`p-2 rounded shadow-sm ${m.senderType === "doctor" ? "bg-primary text-white" : "bg-white text-dark"}`}
                    style={{ maxWidth: "80%", fontSize: "14px" }}
                  >
                    {m.message}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted mt-5">
                No messages yet.
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 bg-white border-top">
            <form onSubmit={handleSendMessage} className="d-flex">
              <Input
                placeholder="Type message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button color="primary" className="ml-2" type="submit">
                <Send size={18} />
              </Button>
            </form>
          </div>
        </ModalBody>
      </Modal>

      {/* VIEW MODAL */}
      <Modal isOpen={viewModal} toggle={() => setViewModal(false)} centered>
        <ModalHeader toggle={() => setViewModal(false)}>
          Ticket Full Details
        </ModalHeader>
        <ModalBody>
          {selectedTicket && (
            <div className="p-2">
              <p>
                <strong>Ticket ID:</strong> {selectedTicket._id}
              </p>
              <p>
                <strong>Order ID:</strong> {selectedTicket.orderId}
              </p>
              <p>
                <strong>Title:</strong> {selectedTicket.ticketTitle}
              </p>
              <p>
                <strong>Concern:</strong> {selectedTicket.concernName}
              </p>
              <p>
                <strong>Description:</strong> {selectedTicket.description}
              </p>
              <p>
                <strong>Status:</strong> {selectedTicket.status}
              </p>
              {selectedTicket.image && (
                <div>
                  <strong>Attachment:</strong>
                  <br />
                  <img
                    src={`https://node.rxchartsquare.com/${selectedTicket.image}`}
                    alt="att"
                    style={{
                      maxWidth: "100%",
                      marginTop: "10px",
                      borderRadius: "5px",
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </ModalBody>
      </Modal>
    </Container>
  );
};

export default Tickethistory;
