import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ser1 from "../../assets/images/ser-1.jpg";
import ser2 from "../../assets/images/ser-2.jpg";
import ser3 from "../../assets/images/ser-3.png";
import ser4 from "../../assets/images/ser-4.jpg";
import ser5 from "../../assets/images/ser-5.png";
import ser6 from "../../assets/images/ser-6.jpg";

const Services = () => {
  const { t, i18n } = useTranslation("home");
  const locale = i18n.language;

  const data = [
    { id: 1, img: ser1, title: t("service-1-title"), description: t("service-1-desc") },
    { id: 2, img: ser2, title: t("service-2-title"), description: t("service-2-desc") },
    { id: 3, img: ser3, title: t("service-3-title"), description: t("service-3-desc") },
    { id: 4, img: ser4, title: t("service-4-title"), description: t("service-4-desc") },
    { id: 5, img: ser5, title: t("service-5-title"), description: t("service-5-desc") },
    { id: 6, img: ser6, title: t("service-6-title"), description: t("service-6-desc") },
  ];

  return (
    <>
      <section className="flex flex-wrap justify-center gap-8 sm:gap-5 md:gap-y-8 lg:px-14">
        {data.map((item) => (
          <article
            key={item.id}
            className="w-[90%] sm:w-[48%] md:w-[45%] lg:w-[30%] mx-auto bg-white rounded-xl shadow-sm overflow-hidden border"
            dir={locale === "ar" ? "rtl" : "ltr"}
          >

            <figure className="h-48 overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <figcaption className="sr-only">{item.title}</figcaption>
            </figure>

            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-myPrimary mb-3">
                {item.title}
              </h3>

              <p className="text-textPrimary mb-5 leading-relaxed">
                {item.description}
              </p>

              <Link
                to={`/services/${item.id}`}
                className="flex justify-center items-center text-mySecondary font-semibold hover:text-myHover text-sm gap-2"
              >
                <span>{t("more")}</span>
                <ChevronLeft
                  className={`w-4 h-4 ${
                    locale === "ar" ? "scale-x-100" : "-scale-x-100"
                  }`}
                />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
};

export default Services;
