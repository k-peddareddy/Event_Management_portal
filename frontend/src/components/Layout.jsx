import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />

      <div className="container">
        <Outlet />
      </div>
      <Footer/>
    </>
  );
}

export default Layout;