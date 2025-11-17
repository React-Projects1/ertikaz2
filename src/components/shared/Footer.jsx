import React from 'react';
import { useTranslation } from 'react-i18next';
import logo2 from "../../assets/images/logo2.png";
import youtube from "../../assets/images/youtube.svg";
import twitter from "../../assets/images/twitter.png";
import instagram from "../../assets/images/instagram.png";
import facebook from "../../assets/images/facebook.png";

const Footer = () => {
    const { t, i18n } = useTranslation();

    const locale = i18n.language;

    const quickLinks = [
        { name: t('footer.quickLinks.ourServices'), href: `/` },
        { name: t('footer.quickLinks.aboutUs'), href: `/aboutUs` },
        { name: t('footer.quickLinks.contactUs'), href: `/contactUs` },
    ];

    const services = [
        { name: t('footer.services.litigation') },
        { name: t('footer.services.companyServices') },
        { name: t('footer.services.foreignTrainees') },
        { name: t('footer.services.contracts') },
        { name: t('footer.services.consulting') },
        { name: t('footer.services.commercialCases') },
    ];
    
    const socialMedia = [
        { icon: youtube, alt: 'youtube', href: 'https://www.youtube.com/@ErtikazLawfirm' },
        { icon: twitter, alt: 'Twitter', href: 'https://x.com/ertikazlawfirm?s=11' },
        { icon: instagram, alt: 'Instagram', href: 'https://www.instagram.com/ertikazlawfirm?igsh=a2wzZGtvOWducnJm' },
        { icon: facebook, alt: 'Facebook', href: 'https://www.facebook.com/share/1A2ZjxBwb5/?mibextid=wwXIfr' },
    ];

    return (
        <footer className="w-full">
            <div className='text-white py-12 px-6 lg:px-20 bg-myPrimary'>
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              
                    <div className="flex flex-col items-center justify-center md:items-start md:justify-start col-span-1">
                        <div className="mb-4 w-32 h-32 relative">
                            <img
                                src={logo2}
                                alt="Logo"
                                className="object-contain w-full h-full"
                            />
                        </div>

                        <div className="flex items-center gap-4 mt-4">
                            {socialMedia.map((item) => (
                                <a
                                    key={item.alt}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:opacity-80 transition"
                                >
                                    <img
                                        src={item.icon}
                                        alt={item.alt}
                                        className="w-5 h-5 object-contain"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
   
                    <div className="col-span-1">
                        <h4 className="text-lg font-bold text-mySecondary mb-4">
                            {t('footer.quickLinks.title')}
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="hover:text-mySecondary transition"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h4 className="text-lg font-bold text-mySecondary mb-4">
                            {t('footer.services.title')}
                        </h4>
                        <ul className="space-y-3 text-sm">
                            {services.map((link) => (
                                <li key={link.name}>
                                    <p>{link.name}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="col-span-1 hidden md:block"></div>
                </div>
            </div>

            <div className='text-center text-sm text-white py-3 bg-mySecondary'>
                <div className="max-w-7xl mx-auto px-6">
                    <p>{t('footer.copyRight', { year: new Date().getFullYear() })}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
