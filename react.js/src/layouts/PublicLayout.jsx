import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import FloatingContact from "../components/FloatingContact.jsx";

export default function PublicLayout({ data, setData }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const onNewInquiry = (inquiry) => {
    setData((d) => ({ ...d, inquiries: [...d.inquiries, inquiry] }));
  };

  return (
    <div className="public-layout">
      <Navbar />
      <Outlet context={{ data, onNewInquiry }} />
      <Footer contact={data.contact} />
      <FloatingContact phone={data.contact.phone} />
    </div>
  );
}
