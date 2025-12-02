import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "I create responsive, accessible, and visually appealing user interfaces using HTML, CSS, JavaScript, React, Angular, and TypeScript. I focus on clean UI components, smooth interactions, and pixel-perfect layouts.",
  },
  {
    id: 2,
    title: "Backend Development",
    description:
      "I build secure, scalable, and high-performance backend systems and REST APIs using Node.js and Express.js, following modular architecture and industry standard best practices.",
  },
  {
    id: 3,
    title: "Database & API Integration",
    description:
      "I design optimized database structures, write efficient queries, and integrate applications with both SQL and NoSQL databases to ensure smooth data flow and reliable performance.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-2">
            I build modern, scalable, and user-friendly web applications using
            clean code practices and solid engineering principles.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-2">
            From responsive interfaces to robust backend APIs, I work across the
            full web development stack to deliver high-quality digital
            experiences.
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My expertise spans frontend engineering, design-system
            implementation, backend services, database modeling, and
            performance-optimized application development.
          </p>
        </div>
        {/* <a
          href="mailto:shivamkumar.devtech@gmail.com"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          <button className="your-btn">Say Hello!</button>
        </a> */}
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
