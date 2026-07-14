export const siteConfig = {
  name: "Dhruv Madduri",
  title: "Rising Freshman at Bridgewater Raritan High School",
  description: "Portfolio website of Dhruv Madduri",
  accentColor: "#1d4ed8",
  social: {
    email: "madduri2040@gmail.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://x.com/dhruvmadduri",
    github: "https://github.com/madduri2040-droid",
  },
  socialVisibility: {
    linkedin: false,
    twitter: false,
  },
  aboutMe:
    "My name is Dhruv Madduri and I am a rising freshman going to Bridgewater Raritan High School. I love to code and bring a project that I've only thought about to life. When I am not working on a project, you can find me camping, going on a run, or just relaxing watching my favorite shows. This website is where I will be sharing my latest projects and documenting my journey throughout high school and beyond.",
  skills: ["Python"],
  projects: [
    {
      name: "Stock Market Predictor",
      description:
        "Uses a mix of Monte Carlo, Prophet, and LSTM to make the most accurate prediction possible",
      link: "https://predictify-beta.vercel.app/",
      skills: ["React", "Node.js", "AWS"],
    },
    {
      name: "Snake Game Clone",
      description:
        "A simple snake clone using HTML, CSS, and JS files",
      link: "https://snakegameclone.madduri2040.workers.dev/",
      skills: ["HTML", "CSS", "JavaScript"],
    },
  ],
  experience: [
    {
      company: "5-Day Course",
      title: "Kaggle VibeCoding",
      dateRange: "",
      bullets: [
        "Orchestrated multi-agent architectures utilizing google as its partner",
        "Accelerated software development lifecycles through spec-driven development and prompt engineering.",
        "Optimized prompt templates and context window management, improving task accuracy",
        "Evaluated model traces to implement guardrails against AI hallucination",
      ],
    },
    {
      company: "Summer Program 2026",
      title: "ThinkNeuro Software Engineering",
      dateRange: "",
      bullets: [
        "Learned about git, github, and how they are applied to real world development",
        "Built personal websites/portfolios that will include organized GitHub Projects",
        "A team sprint where students gain hands on experience by collaborating on a single project and demonstrating it",
      ],
    },
  ],
  education: [
    {
      school: "",
      degree: "Bridgewater Raritan High School",
      dateRange: "Starting in September 2026",
      achievements: ["Starting in September 2026"],
    },
  ],
};

export const emailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.social.email)}`;
