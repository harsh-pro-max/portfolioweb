export const personalData = {
  name: "Harsh Kushwaha",
  role: "Full Stack Developer (MERN)",
  roles: ["MERN Stack Developer", "Frontend Engineer", "UI/UX & Logic Enthusiast", "Problem Solver"],
  shortBio: "Aspiring MERN Stack Developer focused on building modern web applications with strong frontend skills and growing backend expertise.",
  aboutParagraphs: [
    "I am an aspiring MERN Stack Developer with a strong foundation in frontend development and a growing focus on JavaScript logic and backend systems.",
    "I enjoy building clean, user-friendly web interfaces and have developed multiple projects using HTML, CSS, and JavaScript, including API-based applications and logic-driven tools.",
    "My goal is to become a job-ready developer by combining strong UI development with solid backend understanding and real-world project experience."
  ],
  avatarImage: "/assets/image5.jpeg",
  aboutImage: "/assets/image2.jpeg",
  resumeLink: "/assets/Harsh_Kushwaha_Resume.pdf",
  email: "Harsh90064@gmail.com",
  github: "https://github.com/harsh-pro-max",
  linkedin: "https://www.linkedin.com/in/harshkushwah-mern"
};

export const skillsData = [
  { id: 1, name: "HTML5", icon: "code", category: "frontend", level: "95%", color: "#E34F26" },
  { id: 2, name: "CSS3", icon: "layout", category: "frontend", level: "90%", color: "#1572B6" },
  { id: 3, name: "JavaScript", icon: "file-code", category: "frontend", level: "88%", color: "#F7DF1E" },
  { id: 4, name: "React", icon: "atom", category: "frontend", level: "85%", color: "#61DAFB" },
  { id: 5, name: "Node.js", icon: "server", category: "backend", level: "80%", color: "#339933" },
  { id: 6, name: "Express.js", icon: "cpu", category: "backend", level: "78%", color: "#000000" },
  { id: 7, name: "MongoDB", icon: "database", category: "database", level: "75%", color: "#47A248" },
  { id: 8, name: "Git & GitHub", icon: "git-branch", category: "tools", level: "85%", color: "#F05032" },
  { id: 9, name: "Problem Solving", icon: "brain", category: "core", level: "90%", color: "#7B61FF" },
  { id: 10, name: "C Programming", icon: "terminal", category: "core", level: "82%", color: "#A8B9CC" },
  { id: 11, name: "Python", icon: "terminal", category: "core", level: "80%", color: "#3776AB" }
];

const baseURL = "https://github.com/harsh-pro-max/nexus_projects/blob/main/js_daily-projects/";
const rawBaseURL = "https://raw.githubusercontent.com/harsh-pro-max/nexus_projects/main/js_daily-projects/";

export const projectsData = [
  {
    id: 1,
    title: "Astrology Website",
    category: "Web Application",
    description: "Astrology prediction app based on user inputs such as name and date of birth.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: baseURL + "AstrologyWebsite/README.md",
    image: rawBaseURL + "AstrologyWebsite/assets/demoVideo.gif",
    fallbackImage: "/assets/image.png",
    dimensions: "1280 × 720",
    layers: "4 layers"
  },
  {
    id: 2,
    title: "Zomato Clone UI",
    category: "Frontend UI",
    description: "Restaurant UI clone featuring dynamic filtering, search bar, and responsive card grid.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: baseURL + "zomatoClone/README.md",
    image: rawBaseURL + "zomatoClone/assets/demoVideo.gif",
    fallbackImage: "/assets/image1.jpeg",
    dimensions: "1440 × 900",
    layers: "6 layers"
  },
  {
    id: 3,
    title: "Live News App",
    category: "API Integration",
    description: "Fetches real-time news data using external REST APIs with instant search and category filters.",
    techStack: ["HTML", "CSS", "JavaScript", "REST API"],
    githubLink: baseURL + "newsApp/README.md",
    image: rawBaseURL + "newsApp/assets/demoVideo.gif",
    fallbackImage: "/assets/image3.jpeg",
    dimensions: "1200 × 800",
    layers: "5 layers"
  },
  {
    id: 4,
    title: "GitHub Fetch API",
    category: "API Tool",
    description: "Fetches and dynamically displays user profiles, repository metrics, and stats via GitHub REST API.",
    techStack: ["HTML", "CSS", "JavaScript", "API"],
    githubLink: baseURL + "githubFetchApi/README.md",
    image: rawBaseURL + "githubFetchApi/assets/demoVideo.gif",
    fallbackImage: "/assets/image4.jpeg",
    dimensions: "1280 × 720",
    layers: "3 layers"
  },
  {
    id: 5,
    title: "Interactive Quiz App",
    category: "Logic & Game",
    description: "Dynamic quiz generator with score tracking, timer logic, and interactive feedback.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: baseURL + "randomCricketQuiz/README.md",
    image: rawBaseURL + "randomCricketQuiz/assets/demoVideo.gif",
    fallbackImage: "/assets/image6.jpeg",
    dimensions: "1024 × 768",
    layers: "5 layers"
  },
  {
    id: 6,
    title: "Quotes Generator",
    category: "Utility Tool",
    description: "Generates inspirational quotes on demand with one-click copy and social sharing capabilities.",
    techStack: ["HTML", "CSS", "JavaScript", "API"],
    githubLink: baseURL + "quotesGenerator/README.md",
    image: rawBaseURL + "quotesGenerator/assets/demoVideo.gif",
    fallbackImage: "/assets/image.png",
    dimensions: "1000 × 600",
    layers: "3 layers"
  },
  {
    id: 7,
    title: "Tic Tac Toe Game",
    category: "JavaScript Logic",
    description: "Classic Tic-Tac-Toe game featuring win-condition detection, turn indicator, and score reset.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubLink: baseURL + "TicTacToe/README.md",
    image: rawBaseURL + "TicTacToe/assets/demoVideo.gif",
    fallbackImage: "/assets/image2.jpeg",
    dimensions: "800 × 800",
    layers: "4 layers"
  }
];
