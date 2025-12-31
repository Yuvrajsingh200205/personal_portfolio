import { Helmet, HelmetProvider } from "react-helmet-async";
import udemy from "../../assets/images/udemy.jpeg";
import postman from "../../assets/images/postman.jpeg";
import scalar from "../../assets/images/scalar.avif";
import goldman from "../../assets/images/goldman.png";
import ibm from "../../assets/images/ibm.png";
import maven from "../../assets/images/maven.png";
import spoken from "../../assets/images/spoken.jpeg";
import jp from "../../assets/images/jp.jpeg";
import scholtest_cert from "../../assets/images/scholtest-certificate.png";
import "../../features/certification/certification.css"
import HyperText from "../../components/ui/hyper-text";

function certification() {

  return (
    <HelmetProvider>
      <Helmet>
        <title>Yuvraj Singh | Certifications</title>
      </Helmet>
      <div className="bg-mainBg p-8">
        <div className="mb-5 flex flex-col items-center gap-x-10 xl:flex-row ">
          <div>
            <HyperText
              className="pb-5 text-3xl text-white"
              text="My Certifications"
            />
          </div>
        </div>

        <div className="custom-zoom-effect relative mt-3 flex max-w-full flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg sm:flex-row">
          <div className="mb-2 ml-2 mt-2 flex flex-col items-center p-3 sm:flex-row">
            <img
              src={udemy}
              className="mb-1 h-[180px] w-[180px] rounded-b-xl rounded-t-md object-fill sm:mb-0 sm:mr-2 sm:self-center"
              alt="Certifications"
            />
            <div className="ml-3 flex flex-col">
              <div className="mt-3 text-3xl font-bold text-white">
                Web Development Certificate
              </div>
              <div className="mb-1 text-sm text-gray-300 ">Udemy</div>
              <div className="mb-1 text-sm text-gray-300 ">
                Skills Learned: HTML, CSS, JavaScript, React, Node.js, MongoDB
              </div>
            </div>
          </div>

          {/* Blur overlay and button */}
          <div className="blur-bg absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-in-out">
            <a
              href="https://www.udemy.com/certificate/UC-52a4e4bc-386b-47a1-a684-ac57ba60b3e6/"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2 me-2 inline-flex items-center rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-100  dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 dark:focus:ring-gray-800"
            >
              View Credential
            </a>
          </div>
        </div>

        <div className="custom-zoom-effect relative mt-3 flex max-w-full flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg sm:flex-row">
          <div className="mb-2 ml-2 mt-2 flex flex-col items-center p-3 sm:flex-row">
            <img
              src={scalar}
              className="mb-3 h-[180px] w-[180px] rounded-b-xl rounded-t-md object-fill sm:mb-0 sm:mr-2 sm:self-center"
              alt="Certifications"
            />
            <div className="ml-3 flex flex-col">
              <div className="text-3xl font-bold text-white">
                5-Star Java Coder
              </div>
              <div className="mb-1 text-sm text-gray-300 ">HackerRank</div>
              <div className="mb-1 text-sm text-gray-300 ">
                Skills Learned: Java Programming, Problem Solving, Data Structures
              </div>
            </div>
          </div>
          {/* Blur overlay and button */}
          <div className="blur-bg absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-in-out">
            <a
              href="https://www.hackerrank.com/profile/yuvrajsingh20022"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2 me-2 inline-flex items-center rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-100  dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 dark:focus:ring-gray-800"
            >
              View Credential
            </a>
          </div>
        </div>

        <div className="custom-zoom-effect relative mt-3 flex max-w-full flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg sm:flex-row">
          <div className="mb-2 ml-2 mt-2 flex flex-col items-center p-3 sm:flex-row">
            <img
              src={scholtest_cert}
              className="mb-3 h-[180px] w-[180px] rounded-b-xl rounded-t-md object-fill sm:mb-0 sm:mr-2 sm:self-center"
              alt="Scholtest Experience Certificate"
            />
            <div className="ml-3 flex flex-col">
              <div className="text-3xl font-bold text-white">
                Experience Certificate
              </div>
              <div className="mb-1 text-sm text-gray-300 ">Scholtest Pvt. Ltd.</div>
              <div className="mb-1 text-sm text-gray-300 ">
                Web Development Intern - Feb 2024 to Jul 2024 (6 months)
              </div>
            </div>
          </div>
          {/* Blur overlay and button */}
          <div className="blur-bg absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-in-out">
            <a
              href="https://drive.google.com/file/d/1O9K6mIqBV050WB8PlfnDK-_LKVb7VrYI/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2 me-2 inline-flex items-center rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-100  dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 dark:focus:ring-gray-800"
            >
              View Certificate
            </a>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
}


export default certification;
