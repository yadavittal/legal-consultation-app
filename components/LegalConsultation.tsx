import { IoChevronBack } from "react-icons/io5";

const LegalConsultation = () => {
  return (
    <div className="w-full min-h-screen bg-[#f7f5f3] text-[#3b2c25] md:px-20 py-20 px-6 sm:px-8 lg:px-24 sm:py-16 lg:py-24">
      <div className="max-w-[1300px] mx-auto w-full">
        <button className="flex items-center gap-1 text-sm text-[#3b2c25] mb-6 hover:opacity-80 transition">
          <IoChevronBack size={18} />
          <span className="hidden xs:inline">Back</span>
        </button>
        <h1 className="text-4xl md:text-5xl lg:text-[44px] font-semibold mb-4 leading-snug">
          Legal Consultation Services
        </h1>
        <p className="text-sm md:text-base leading-relaxed max-w-4xl text-[#6b645e] mb-10">
          Law Firm is one of the leading legal offices that offer exceptional
          advisory services for both individuals and companies. Our mission is
          to provide comprehensive and specialized legal support to meet our
          clients' needs and offer the best legal solutions in various cases and
          legal fields, we provide our legal consultations services as a follow:
        </p>
        <div className="mb-10">
          <h2 className="font-semibold text-sm md:text-base mb-2">
            General Legal Consultations
          </h2>
          <div className="flex gap-3 items-start">
            <div className="mt-1 h-2 w-2 bg-[#c28b47] rounded-sm flex-shrink-0"></div>
            <p className="text-sm md:text-base leading-relaxed text-[#4b433f] max-w-3xl">
              At Law Firm, we provide comprehensive legal consultations covering
              all legal aspects that our clients may encounter in their daily
              lives or business activities. Our goal is to offer accurate legal
              advice based on a deep understanding of local and international
              laws.
            </p>
          </div>
        </div>
        <div className="mb-10">
          <h2 className="font-semibold text-sm md:text-base mb-2">
            Corporate Legal Consultations
          </h2>

          <div className="flex gap-3 mb-4 items-start">
            <div className="mt-1 h-2 w-2 bg-[#c28b47] rounded-sm flex-shrink-0"></div>
            <p className="text-sm md:text-base text-[#4b433f] max-w-3xl leading-relaxed">
              We at the Law Firm understand the importance of legal
              consultations for companies in building and enhancing their
              businesses.
            </p>
          </div>

          <div className="ml-5 sm:ml-6 md:ml-8 text-sm md:text-base text-[#4b433f]">
            <p className="font-medium mb-1">Our advisory services about:</p>

            <ul className="space-y-1 list-none">
              <li>- Establishing and registering companies.</li>
              <li>- All kinds of contracts and agreements.</li>
              <li>- Commercial disputes.</li>
              <li>
                - Compliance with local and international laws and regulations.
              </li>
            </ul>
          </div>
        </div>
        <div className="mb-10">
          <h2 className="font-semibold text-sm md:text-base mb-2">
            Individual Legal Consultations
          </h2>

          <div className="flex gap-3 mb-4 items-start">
            <div className="mt-1 h-2 w-2 bg-[#c28b47] rounded-sm flex-shrink-0"></div>
            <p className="text-sm md:text-base leading-relaxed text-[#4b433f] max-w-3xl">
              Law Firm offers customized advisory services for individuals,
              including:
            </p>
          </div>

          <ul className="space-y-1 ml-5 sm:ml-6 md:ml-8 text-sm md:text-base text-[#4b433f]">
            <li>- Family issues such as divorce, alimony, and custody.</li>
            <li>
              - Real estate matters like buying, selling, and renting
              properties.
            </li>
            <li>
              - Employment issues such as hiring and wrongful termination.
            </li>
            <li>- Criminal cases and defending personal rights.</li>
          </ul>
        </div>

        <p className="text-sm md:text-base leading-relaxed text-[#6b645e] max-w-3xl pb-4">
          At Law Firm, we aim to provide the best legal services to ensure your
          rights and offer effective legal solutions. Contact us today to
          receive professional and comprehensive legal consultation.
        </p>
      </div>
    </div>
  );
};

export default LegalConsultation;

