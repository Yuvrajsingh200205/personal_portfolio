import { useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import scholtest from "../../assets/images/scholtest.png";
import farmershop from "../../assets/images/farmershop.png";
import suhtech from "../../assets/images/suhFront_page.png";
import HyperText from '../../components/ui/hyper-text';

function Experience() {
  const [showFullTextScholtest, setShowFullTextScholtest] = useState(false);
  const [showFullTextFarmer, setShowFullTextFarmer] = useState(false);
  const [showFullTextSuh, setShowFullTextSuh] = useState(false);

  const toggleTextScholtest = () => {
    setShowFullTextScholtest(!showFullTextScholtest);
  };

  const toggleTextFarmer = () => {
    setShowFullTextFarmer(!showFullTextFarmer);
  };

  const toggleTextSuh = () => {
    setShowFullTextSuh(!showFullTextSuh);
  };

  return (
    <HelmetProvider>
      <Helmet>
        <title>Yuvraj Singh | Experience</title>
      </Helmet>
      <div className="bg-mainBg p-8">
        <div className="mb-5 flex flex-col items-center gap-x-10 xl:flex-row ">
          <div>
            <HyperText
              className="pb-5 text-3xl text-white"
              text="My Experiences"
            />
          </div>
        </div>

        {/* Experience Cards Container */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {/* Scholtest Experience */}
          <div className="flex max-w-md cursor-pointer flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg ">
            <img
              src={scholtest}
              className="h-[180px] rounded-b-xl rounded-t-lg object-cover"
              alt="Scholtest"
            />

            <div className="p-5">
              <div className="text-xl font-bold text-white ">Scholtest Pvt. Ltd., Gurgaon</div>
              <div className=" mb-2 text-sm text-gray-300">
                Web Development Intern - Feb 2024 - Jul 2024 (6 mos)
              </div>

              <p className="text-base text-white">
                {showFullTextScholtest ? (
                  <>
                    <h2 className="font-bold">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developed and deployed 8+ responsive web templates,
                        improving UI consistency and reducing design duplication by 30%.
                      </li>
                      <li>
                        Built and integrated RESTful APIs for phone app, enabling
                        seamless data management and mobile integration for 100+ users.
                      </li>
                      <li>
                        Optimized backend communication, achieving 20% faster data
                        retrieval and smoother frontend-backend performance.
                      </li>
                      <li>
                        Created 8+ dynamic web pages for user modules, reducing
                        manual support tickets by 15%.
                      </li>
                      <li>
                        Collaborated with a 5-member team using Git/GitHub, ensuring
                        efficient version control and workflow.
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextScholtest}
                    >
                      Hide
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="font-bold ">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developed and deployed 8+ responsive web templates,
                        improving UI consistency and reducing design duplication by 30%...
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white  hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextScholtest}
                    >
                      Read More
                    </button>
                  </>
                )}
              </p>
            </div>
            <div className="px-6 pb-2 pt-1">
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                React.js
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                Tailwind CSS
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                Redux Toolkit
              </span>
            </div>
          </div>

          {/* Farmer Shop Experience */}
          <div className="flex max-w-md cursor-pointer flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg ">
            <img
              src={farmershop}
              className="h-[180px] rounded-b-xl rounded-t-lg object-cover"
              alt="Farmer Shop"
            />

            <div className="p-5">
              <div className="text-xl font-bold text-white ">Farmer Shop</div>
              <div className=" mb-2 text-sm text-gray-300">
                Full Stack Developer Intern - 3 months
              </div>

              <p className="text-base text-white">
                {showFullTextFarmer ? (
                  <>
                    <h2 className="font-bold">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developed full-stack e-commerce platform for agricultural products
                        using React.js and Node.js.
                      </li>
                      <li>
                        Implemented user authentication, product catalog, and shopping cart
                        functionality with secure payment integration.
                      </li>
                      <li>
                        Built RESTful APIs for seamless communication between frontend
                        and backend services.
                      </li>
                      <li>
                        Designed and optimized database schemas for efficient data
                        management and retrieval.
                      </li>
                      <li>
                        Collaborated with cross-functional team to deliver features
                        on time using Agile methodology.
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextFarmer}
                    >
                      Hide
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="font-bold ">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developed full-stack e-commerce platform for agricultural products
                        using React.js and Node.js...
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white  hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextFarmer}
                    >
                      Read More
                    </button>
                  </>
                )}
              </p>
            </div>
            <div className="px-6 pb-2 pt-1">
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                React.js
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                Node.js
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                MongoDB
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                Express.js
              </span>
            </div>
          </div>

          {/* SUH Tech Experience */}
          <div className="flex max-w-md cursor-pointer flex-col rounded-xl bg-articleBg text-textColor delay-0 duration-1000 animate-in fade-in zoom-in hover:shadow-lg ">
            <img
              src={suhtech}
              className="h-[180px] rounded-b-xl rounded-t-lg object-cover"
              alt="SUH Tech"
            />

            <div className="p-5">
              <div className="text-xl font-bold text-white ">SUH Tech Pvt Ltd</div>
              <div className=" mb-2 text-sm text-gray-300">
                Frontend Developer - Nov 2024 - Present
              </div>

              <p className="text-base text-white">
                {showFullTextSuh ? (
                  <>
                    <h2 className="font-bold">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developing and maintaining responsive web applications using
                        modern frontend technologies and frameworks.
                      </li>
                      <li>
                        Building and customizing Shopify e-commerce stores with custom
                        themes and functionality.
                      </li>
                      <li>
                        Implementing pixel-perfect UI designs and ensuring cross-browser
                        compatibility and responsive behavior.
                      </li>
                      <li>
                        Collaborating with backend developers to integrate APIs and
                        optimize application performance.
                      </li>
                      <li>
                        Working with Shopify Liquid, JavaScript, and modern CSS frameworks
                        to deliver high-quality e-commerce solutions.
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextSuh}
                    >
                      Hide
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="font-bold ">Responsibility</h2>
                    <ul className="list-disc pl-5 text-gray-300">
                      <li>
                        Developing and maintaining responsive web applications using
                        modern frontend technologies and frameworks...
                      </li>
                    </ul>
                    <button
                      className="font-small mt-2 inline-flex items-center rounded-lg bg-blue-700 px-1 text-center text-sm text-white  hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                      onClick={toggleTextSuh}
                    >
                      Read More
                    </button>
                  </>
                )}
              </p>
            </div>
            <div className="px-6 pb-2 pt-1">
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                React.js
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                Shopify
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                JavaScript
              </span>
              <span className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700">
                CSS/HTML
              </span>
            </div>
          </div>

        </div>
      </div>
    </HelmetProvider>
  );
}

export default Experience;
