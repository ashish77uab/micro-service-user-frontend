
import "./App.css";
import {  useEffect } from "react";
import CustomRoutes from "./routes";
import ToasterProvider from "./components/common/CustomToaster";
import { useSelector } from "react-redux";

function App() {
  const { siteDetails } = useSelector((state) => state.general);
  useEffect(() => {
    if (siteDetails?.applicationName) {
      document.title = siteDetails.applicationName;
      const link = document.querySelector("link[rel~='icon']");
      if (link) {
        link.href = siteDetails?.logo;
      }
    } else {
      document.title = 'Stream DFS';
    }
  }, [siteDetails]);

  // Removed duplicate getSiteDetails dispatch, Header handles it
  return (
    <>
      <ToasterProvider />
      <main>
      <CustomRoutes />
      </main>
    </>
  );
}

export default App;
