require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Job = require("./models/Job");
const Application = require("./models/Application");

const demoEmployer = {
  name: "Demo Employer",
  email: "employer@demo.com",
  password: "demo123",
  role: "employer",
};

const jobs = [
  {
    title: "Frontend Developer",
    company: "Infosys",
    location: "Pune",
    jobType: "Full-time",
    salary: "₹6 - 9 LPA",
    description: "Build responsive web pages with React, HTML and CSS. Work with the design team to turn mockups into working screens.",
  },
  {
    title: "Backend Developer (Node.js)",
    company: "TCS",
    location: "Mumbai",
    jobType: "Full-time",
    salary: "₹7 - 10 LPA",
    description: "Create REST APIs with Node.js, Express and MongoDB. Write clean, tested code and fix production issues.",
  },
  {
    title: "Full Stack Developer",
    company: "Wipro",
    location: "Bengaluru",
    jobType: "Full-time",
    salary: "₹8 - 12 LPA",
    description: "Work on both React frontend and Node.js backend for our client projects. MERN stack experience preferred.",
  },
  {
    title: "Web Development Intern",
    company: "Zoho",
    location: "Chennai",
    jobType: "Internship",
    salary: "₹15,000 / month",
    description: "6-month internship for students. Learn JavaScript, React and APIs while working on real products.",
  },
  {
    title: "Data Analyst",
    company: "Accenture",
    location: "Hyderabad",
    jobType: "Full-time",
    salary: "₹5 - 8 LPA",
    description: "Analyse business data with SQL, Excel and Power BI. Prepare reports and dashboards for managers.",
  },
  {
    title: "UI/UX Designer",
    company: "Swiggy",
    location: "Bengaluru",
    jobType: "Full-time",
    salary: "₹9 - 14 LPA",
    description: "Design user-friendly app screens in Figma. Run user research and improve the ordering experience.",
  },
  {
    title: "Python Developer",
    company: "HCLTech",
    location: "Noida",
    jobType: "Full-time",
    salary: "₹6 - 10 LPA",
    description: "Develop backend services and automation scripts in Python and Django.",
  },
  {
    title: "Content Writer",
    company: "Byju's",
    location: "Delhi",
    jobType: "Part-time",
    salary: "₹20,000 / month",
    description: "Write clear educational articles and blog posts. Flexible working hours, 4 hours per day.",
  },
  {
    title: "Digital Marketing Intern",
    company: "Zomato",
    location: "Gurugram",
    jobType: "Internship",
    salary: "₹12,000 / month",
    description: "Help run social media campaigns, track ad performance and write marketing copy.",
  },
  {
    title: "Java Developer",
    company: "Capgemini",
    location: "Pune",
    jobType: "Full-time",
    salary: "₹7 - 11 LPA",
    description: "Build enterprise applications with Java and Spring Boot. Work in an agile team.",
  },
  {
    title: "Customer Support Executive",
    company: "Flipkart",
    location: "Kolkata",
    jobType: "Part-time",
    salary: "₹18,000 / month",
    description: "Help customers with orders and returns over chat and email. Good communication skills needed.",
  },
  {
    title: "Android Developer",
    company: "Paytm",
    location: "Noida",
    jobType: "Full-time",
    salary: "₹10 - 15 LPA",
    description: "Build and maintain Android apps using Kotlin. Experience with REST APIs is a plus.",
  },
  {
    title: "Software Testing Intern",
    company: "Tech Mahindra",
    location: "Hyderabad",
    jobType: "Internship",
    salary: "₹10,000 / month",
    description: "Write test cases, do manual and automated testing, and report bugs.",
  },
  {
    title: "HR Recruiter",
    company: "Reliance Jio",
    location: "Mumbai",
    jobType: "Full-time",
    salary: "₹4 - 6 LPA",
    description: "Find and hire candidates for tech roles. Schedule interviews and manage the hiring process.",
  },
  {
    title: "Graphic Designer",
    company: "Nykaa",
    location: "Ahmedabad",
    jobType: "Part-time",
    salary: "Not disclosed",
    description: "Create social media posts, banners and product images using Photoshop and Illustrator.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    let employer = await User.findOne({ email: demoEmployer.email });
    if (!employer) {
      const hashedPassword = await bcrypt.hash(demoEmployer.password, 10);
      employer = await User.create({ ...demoEmployer, password: hashedPassword });
      console.log("Created demo employer");
    }

    const oldJobs = await Job.find({ postedBy: employer._id });
    const oldJobIds = oldJobs.map((job) => job._id);
    await Application.deleteMany({ job: { $in: oldJobIds } });
    await Job.deleteMany({ postedBy: employer._id });

    const jobsWithEmployer = jobs.map((job) => ({ ...job, postedBy: employer._id }));
    await Job.insertMany(jobsWithEmployer);

    console.log("Added " + jobs.length + " dummy jobs");
    console.log("Demo employer login: " + demoEmployer.email + " / " + demoEmployer.password);
  } catch (error) {
    console.log("Seeding failed:", error.message);
  }

  await mongoose.disconnect();
}

seed();
