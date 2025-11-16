"use client"
import { FaTwitter, FaFacebookF, FaGooglePlusG } from "react-icons/fa";
import { Formik, Form, ErrorMessage, Field } from "formik";
import * as Yup from 'yup'

const Footer = () => {

  const validationSchema = Yup.object({
    email: Yup.string().email().required('must required'),
    subscribe: Yup.number()
  })

  return (
    <footer className="w-full bg-[#4A2411] text-white py-15 px-6 sm:px-10 md:px-14 lg:px-20">
      <div className="max-w-[1500px] mx-auto">

        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between lg:justify-end gap-6 sm:gap-10">

          <div className="flex relative items-center gap-2 w-full sm:w-auto">
            <Formik
              initialValues={{ email: '', subscribe:0 }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                console.log(values)
              }}
            >
              {() => (
                <Form className="w-full sm:w-auto">
                  <div className="relative w-full max-w-[320px]">
                    <Field
                      name="email"
                      type="email"
                      placeholder="Email"
                      className="px-4 py-2 rounded-md bg-white text-black outline-none w-full"
                    />
                    <ErrorMessage name="email" component='div' className="text-red-700 text-xs mt-1" />

                    <button
                      type="submit"
                      className="bg-[#4A2411] absolute right-[5px] top-1 text-white px-3 py-1 cursor-pointer rounded-md text-sm"
                    >
                      Subscribe
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          <div className="flex items-center gap-4 justify-center sm:justify-start text-lg">
            <span className="text-sm">Contacts</span>
            <FaTwitter className="cursor-pointer" />
            <FaFacebookF className="cursor-pointer" />
            <FaGooglePlusG className="cursor-pointer" />
          </div>
        </div>

        <div className="w-full border-t border-white/30 pt-4"></div>

        <div className="flex  flex-col sm:flex-row mt-5 items-center lg:justify-between sm:justify-start gap-4 sm:gap-0">

          <div className="flex  w-max sm:w-auto flex-wrap gap-4 sm:max-w-max sm:gap-18 md:gap-8 text-sm sm:justify-start max-w-[580px]">
            <span>About</span>
            <span>Our Advantages</span>
            <span>Social Responsibility</span>
            <span>Our Services</span>
          </div>

          <p className="text-sm  sm:w-[280px] sm:text-right">
            © 2024 . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
