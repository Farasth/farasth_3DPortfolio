export const navLinks = [
	{
		id: "about",
		title: "About",
	},
	{
		id: "work",
		title: "Work",
	},
	{
		id: "contact",
		title: "Contact",
	},
];

const services = [
	{
		title: "UI/UX Designer",
		icon: "/backend.webp",
	},
	{
		title: "Full Stack Web Developer",
		icon: "/web.webp",
	},
	{
		title: "applications Developer",
		icon: "/mobile.webp",
	},
	{
		title: "Software Engineer",
		icon: "/creator.webp",
	},
];

const technologies = [
	{
		name: "HTML 5",
		icon: "/tech/html.webp",
	},
	{
		name: "CSS 3",
		icon: "/tech/css.webp",
	},
	{
		name: "JavaScript",
		icon: "/tech/javascript.webp",
	},
	{
		name: "TypeScript",
		icon: "/tech/typescript.webp",
	},
	{
		name: "React JS",
		icon: "/tech/reactjs.webp",
	},
	{
		name: "Next.JS",
		icon: "/tech/nextjs.svg",
	},
	{
		name: "Redux Toolkit",
		icon: "/tech/python.webp",	
	},
	{
		name: "Tailwind CSS",
		icon: "/tech/tailwind.webp",
	},
	// {
	// 	name: "Three JS",
	// 	icon: "/tech/threejs.webp",
	// },
	{
		name: "git",
		icon: "/tech/git.webp",
	},
	{
		name: "figma",
		icon: "/tech/figma.webp",
	},
	{
		name: "wordpress",
		icon: "/tech/wordpress.webp",
	},
	{
		name: "bootstrap",
		icon: "/tech/bootstrap.webp",
	},
];

const experiences = [
	{
		title: "Full Stack Web Developer Intern",
		company_name: "Summit Solutions, Kolar",
		icon: "/company/summit.webp",
		iconBg: "#fcfcfc",
		date: "2024 - Present",
		points: [
			"Built responsive, mobile-first UIs with HTML, CSS, and React.",
			"Integrated Python REST APIs and wrote PostgreSQL/MySQL queries for data features.",
			"Performed cross-browser testing, fixed UI issues, and optimized page load times.",
			"Collaborated using Git/GitHub (branching, commits, pull requests) for version control.",
			"Developed multiple client-facing websites with modern web technologies."
		],
	},
	{
		title: "Web Developer | Project Contributor",
		company_name: "Klopterz Technologies (Freelance)",
		icon: "/company/kloptoze.jpg",
		iconBg: "#E6DEDD",
		date: "2023 - 2024",
		points: [
			"Designed and developed marketing websites with reusable UI blocks using HTML/CSS/JavaScript.",
			"Ensured accessibility, responsiveness, and cross-browser compatibility across all projects.",
			"Documented requirements, maintained version-controlled code, and performed basic testing.",
			"Collaborated with clients to deliver tailored web solutions meeting specific business needs."
		],
	},
	{
		title: "Full Stack Trainee | Student Project Developer",
		company_name: "A-Cube Institute, Mysore",
		icon: "/company/ACUBE logo.webp",
		iconBg: "#e1e2e7",
		date: "2023 - 2024",
		points: [
			"Completed 6-month full-stack training covering HTML/CSS/JS, React, Python, and SQL.",
			"Delivered mini-projects including an AI-enabled web app (React + REST) and RAAH client solution.",
			"Practiced API consumption, input validation, error handling, and component design.",
			"Built a strong foundation in modern web development practices and technologies."
		],
	}
];

const testimonials = [
	{
		id: 1,
		name: "Farasth",
		image: "/socialmedia/inst.avif",
		link: "https://www.instagram.com/rahabarfarasth?igsh=ZHlicGhyeGpnYTEz",
	},
	{
		id: 2,
		name: "Farasth",
		image: "/socialmedia/linkedin.svg",
		link: "https://www.linkedin.com/in/farasth-rahabar-680848322/",
	},
	{
		id: 3,
		name: "Farasth",
		image: "/socialmedia/whatsap.jpg",
		link: "https://wa.me/qr/UXSMP5DOCD7SB1",
	},
	{
		id: 4,
		name: "Farasth",
		image: "/socialmedia/portfolio.svg",
		link: "https://www.sjbgsp.com/",
	},
	{
		id: 5,
		name: "Farasth",
		image: "/tech/github.webp",
		link: "https://github.com/omunite215",
	},
];

// Updated Project type without text fields
export type Project = {
	image: string;
	source_code_link?: string;
	deploy_link: string;
	platform: "Netlify" | "Vercel" | "Figma" | "Wordpress" | "Web";
};

// Projects array with ONLY images and links - NO text content
export const projects: Project[] = [
	{
		image: "/projectimg/kloptaz.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "https://raah.nimhans.ac.in/",
	},
	{
		image: "/projectimg/vms.JPG",
		platform: "Wordpress",
		deploy_link: "https://vmsnimhans.in/",
	},
	{
		image: "/projectimg/avm.webp",
		platform: "Wordpress",
		deploy_link: "https://avmauto.in/",
	},
	{
		image: "/projectimg/joylery.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "https://symphonious-biscotti-9aee53.netlify.app/",
	},
	{
		image: "/projectimg/shodh.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "https://shodh-ai.in/",
	},
	{
		image: "/projectimg/raah.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "https://raah.nimhans.ac.in/",
	},
	{
		image: "/projectimg/part.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "",
	},
	{
		image: "/projectimg/psysoft.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "",
	},
	{
		image: "/projectimg/game.JPG",
		// source_code_link: "https://github.com/yourusername/sparkbright",
		platform: "Web",
		deploy_link: "https://glistening-florentine-f0a4b7.netlify.app/#",
	},

	// {
	// 	image: "/projectimg/hoobank.webp",
	// 	source_code_link: "https://github.com/omunite215/hoobank",
	// 	platform: "Vercel",
	// 	deploy_link: "https://hoobankbyom.netlify.app/",
	// },
	// {
	// 	image: "/projectimg/mern.png",
	// 	source_code_link: "https://github.com/omunite215/Project_MERN-Dashboard",
	// 	platform: "Web",
	// 	deploy_link: "https://admin-frontend-r705.onrender.com/",
	// },
	// {
	// 	image: "/projectimg/metaverse.png",
	// 	source_code_link: "https://github.com/omunite215/Project_Metaverse",
	// 	platform: "Vercel",
	// 	deploy_link: "https://project-metaverse-beta.vercel.app/",
	// },
	// {
	// 	image: "/projectimg/issuetracker.png",
	// 	source_code_link: "https://github.com/omunite215/Project_Issue-Tracker",
	// 	platform: "Vercel",
	// 	deploy_link: "https://project-issue-tracker.vercel.app/",
	// },
];


// Export all constants
export { services, technologies, experiences, testimonials };