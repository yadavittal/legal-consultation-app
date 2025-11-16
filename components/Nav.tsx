"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import GoogleTranslate from "@/components/GoogleTranslate";

export default function Navbar() {
  const [openServices, setOpenServices] = useState(false);
  const [openInput, setOpenInput] = useState(false);
  const [lang, setLang] = useState("en");

  const handleSearch = () => {
    setOpenInput(true);
  };

  const validationSchema = Yup.object({
    userData: Yup.string().required("must required"),
  });

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <nav className="w-full bg-[#4B2615] relative">
      <div
        className="
          mx-auto max-w-[1300px] 
          flex flex-wrap items-center justify-between 
          gap-3 sm:gap-4 md:gap-0 
          py-4 sm:py-4 px-4 sm:px-6 lg:px-8
        "
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg "
          alt="logo"
          className="h-10 sm:h-12 w-auto object-contain bg-[#4B2615]"
        />
        <div className="hidden lg:ml-9 md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm text-white/80">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About Us
          </Link>

          <button
            onClick={() => setOpenServices(!openServices)}
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            Services{" "}
            <span>
              {openServices ? (
                <FiChevronUp className="w-5 h-5 cursor-pointer" />
              ) : (
                <FiChevronDown className="w-5 h-5 cursor-pointer" />
              )}
            </span>
          </button>

          <Link href="/blog" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link href="/team" className="hover:text-white transition-colors">
            Our Team
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact Us
          </Link>
        </div>
        <div
          className="
            flex items-center 
            gap-3 sm:gap-4 md:gap-6 
            ml-auto
          "
        >
          {openInput ? (
            <div className="max-w-[180px] sm:max-w-xs">
              <Formik
                initialValues={{ userData: "" }}
                validationSchema={validationSchema}
                onSubmit={(values) => {
                  console.log(values);
                }}
              >
                {() => (
                  <Form className="flex flex-col gap-1">
                    <div>
                      <input
                        type="text"
                        name="userData"
                        onChange={(e) => console.log(e.target.value)}
                        placeholder="enter something"
                        className="
                          w-full 
                          rounded-md 
                          px-2 py-1 
                          text-sm 
                          outline-none 
                          border border-white/60 
                          bg-white text-black
                        "
                      />
                      <ErrorMessage
                        name="userData"
                        component="div"
                        className="text-red-700 text-xs mt-1"
                      />
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          ) : (
            <button onClick={handleSearch} className="p-1">
              <IoSearchOutline className="text-white text-xl cursor-pointer" />
            </button>
          )}
          <div className="relative flex items-center">
            <div className="cursor-pointer">
              <FiChevronDown
                className="
                  absolute 
                  right-0 top-1 
                  w-4 h-4 
                  text-[#4B2615]
                  pointer-events-none
                "
              />
              <div className="min-w-[120px] max-w-[150px] overflow-hidden">
                <GoogleTranslate />
              </div>
            </div>
          </div>
          <button
            className="
              border border-white cursor-pointer 
              text-white px-3 sm:px-4 py-1.5 sm:py-2 
              rounded-md text-xs sm:text-sm 
              hover:bg-white hover:text-black 
              duration-200
              whitespace-nowrap
            "
          >
            Book Appointment
          </button>
        </div>
      </div>
      {openServices && (
        <div className="w-full absolute left-0 top-full z-[999] bg-[#4B2615] text-white py-6 sm:py-8 md:py-10">
          <div
            className="
              mx-auto max-w-[1300px] 
              grid 
              grid-cols-1 
              sm:grid-cols-2 
              md:grid-cols-3 
              lg:grid-cols-4 
              xl:grid-cols-5 
              gap-4 sm:gap-6 md:gap-8 lg:gap-10 
              px-4 sm:px-6 lg:px-8
            "
          >
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm opacity-80">
              <p>Legal Consultation Services</p>
              <p>Foreign Investment Services</p>
              <p>Contracts</p>
              <p>Notarization</p>
              <p>Insurance</p>
            </div>

            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm opacity-80">
              <p>… and Defense in All Cases</p>
              <p>Banks and Financial Institutions</p>
              <p>Corporate Governance Services</p>
              <p>Companies Liquidation</p>
              <p>Internal Regulations for Companies</p>
            </div>

            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm opacity-80">
              <p>Services for Companies and Institutions</p>
              <p>Arbitration</p>
              <p>Intellectual Property</p>
              <p>Corporate Restructuring and Reorganization</p>
            </div>

            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm opacity-80">
              <p>Establishing National and Foreign Companies</p>
              <p>Commercial Agencies</p>
              <p>Supporting Vision 2030</p>
              <p>Estates</p>
            </div>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm opacity-80"></div>
          </div>
        </div>
      )}
    </nav>
  );
}
