import React, { useEffect } from 'react';
import Hero from '@/components/shared/Hero';
import { useTranslation } from 'react-i18next';
import about1 from '../assets/images/about-1.jpg';
import about2 from '../assets/images/about-2.jpg';
import about3 from '../assets/images/about-3.png';
import about4 from '../assets/images/about-4.jpg';

const AboutUs = () => {
    const { t, i18n } = useTranslation('aboutUs');
    const locale = i18n.language;

    useEffect(() => {
        document.title = "من نحن | Ertikaz";
    }, []);

    const images = [about1, about2, about3, about4];

    const paragraphs = [1, 2, 3, 4].map((id, index) => ({
        id,
        title: t(`about-${id}-title`),
        content: t(`about-${id}-desc`),
        img: images[index],
    }));

    return (
        <div dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <Hero
                title={t("heroTitle")}
                desc={t("heroDesc")}
            />

            {paragraphs.map(item => (
                <article
                    key={item.id}
                    className={`${item.id === 2 ? "bg-[#CCAA6F33]" : "container mx-auto py-12 px-4 flex flex-col justify-center md:px-32"}`}
                >
                    <div className={`${item.id === 2 ? "max-w-6xl mx-auto py-8 px-4 md:px-20" : "max-w-6xl mx-auto"}`}>
                        <div className={`flex flex-col gap-20 items-center ${item.id % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>

                            <div className="lg:flex-1 space-y-6 text-myPrimary text-xl leading-relaxed">
                                <h3 className={`py-2 px-6 font-semibold bg-[#BC9E6A52] inline-block rounded-lg shadow-sm ${item.id === 2 ? "text-primary bg-[#CCAA6F33]" : ""}`}>
                                    {item.title}
                                </h3>
                                <p className="whitespace-pre-line text-[16px] font-normal text-textPrimary">
                                    {item.content}
                                </p>
                            </div>

                            <div className="w-full sm:w-[500px] lg:w-[35%] flex-shrink-0">
                                <div className="rounded-lg overflow-hidden shadow-lg">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className={`w-full object-cover ${item.id === 1 ? "lg:h-auto h-72" : "h-72 lg:h-80"}`}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default AboutUs;
