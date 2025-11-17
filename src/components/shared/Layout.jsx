import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTranslation } from "react-i18next";

const Layout = () => {
    const { i18n } = useTranslation();
    const locale = i18n.language;

    return (
        <div dir={i18n.language == 'ar' ? 'rtl' : 'ltr'} style={{
            fontFamily: locale === 'ar' ? "'Almarai', Tahoma, Arial, sans-serif" : "'Roboto', Arial, sans-serif",
        }}>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
