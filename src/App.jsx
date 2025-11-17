import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layout from "./components/shared/Layout"
import Home from "./pages/Home"
import Services from "./pages/Services"
import AboutUs from "./pages/AboutUs"
import ContactUs from "./pages/ContactUs"
import JoinUs from "./pages/JoinUs"
import ScrollToTop from "./components/shared/ScrollToTop"

function App() {

  return (
    <>
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/aboutUs" element={<AboutUs />} />
            <Route path="/contactUs" element={<ContactUs />} />
            <Route path="/joinUs" element={<JoinUs />} />
            <Route path="/services/:id" element={<Services />} />
          </Route>
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
