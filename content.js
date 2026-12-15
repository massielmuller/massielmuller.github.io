/* ============================================================
   YOUR CONTENT  –  edit only the text between the quotes "..."
   Photos: upload them into the "images" folder with the
   exact file names used below (e.g. images/project1.jpg).
   Until a photo exists, a soft placeholder is shown instead.
   ============================================================ */
window.SITE = {
  name: "Helga Muller",
  school: "Your School",
  degree: "B.S. Industrial Engineering",
  year: "Class of 20XX",
  summary: "I plan and deliver engineering projects and use data to decide what to fix first. My work sits where project management, supply chain and industrial engineering meet.",
  email: "you@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  resume: "",                 // optional: link to a PDF, e.g. "images/resume.pdf"
  photo: "images/me.jpg",     // your photo on the hello card

  projects: [
    {
      id: "project-1",
      title: "Project title one",
      field: "Supply chain",
      blurb: "One line on what you did and the result.",
      image: "images/project1.jpg",
      role: "Analyst and project lead",
      when: "Spring 20XX",
      tools: ["Excel", "Power BI"],
      challenge: "The business problem in two or three sentences: what was slow, costly or unclear, and who it affected.",
      approach: "What you did: the method, the data you used, the people you worked with and the decisions you made.",
      results: [["X%", "lead time cut"], ["$X", "saved per year"], ["X wks", "to deliver"]],
      takeaway: "One thing you learned or would do differently next time."
    },
    {
      id: "project-2",
      title: "Project title two",
      field: "Industrial engineering",
      blurb: "One line on the process you improved.",
      image: "images/project2.jpg",
      role: "Team member",
      when: "Fall 20XX",
      tools: ["Process mapping", "Minitab"],
      challenge: "The process issue you studied, such as a bottleneck, waste or a quality problem.",
      approach: "The tools you applied, for example a time study, value stream map or a Lean event.",
      results: [["X%", "throughput gain"], ["X min", "cycle time saved"], ["X", "people trained"]],
      takeaway: "One thing you learned."
    },
    {
      id: "project-3",
      title: "Project title three",
      field: "Project management",
      blurb: "One line on what you delivered.",
      image: "images/project3.jpg",
      role: "Project manager",
      when: "20XX",
      tools: ["MS Project", "Planner"],
      challenge: "The project goal, its scope and the limits on time, budget or people.",
      approach: "How you planned and controlled it: schedule, risks, stakeholders and status reports.",
      results: [["X", "milestones met"], ["$X", "budget managed"], ["X", "team size"]],
      takeaway: "One thing you learned."
    },
    {
      id: "project-4",
      title: "Project title four",
      field: "Data analytics",
      blurb: "One line on the dashboard or model you built.",
      image: "images/project4.jpg",
      role: "Data analyst",
      when: "20XX",
      tools: ["SQL", "Python", "Power BI"],
      challenge: "The question the data needed to answer, and for whom.",
      approach: "How you cleaned, modelled and presented the data.",
      results: [["X", "KPIs tracked"], ["X%", "forecast accuracy"], ["X hrs", "saved per month"]],
      takeaway: "One thing you learned."
    }
  ],

  certifications: [
    { name: "Certification name", issuer: "Issuing organization", date: "Month 20XX", link: "" },
    { name: "Certification name", issuer: "Issuing organization", date: "Month 20XX", link: "" },
    { name: "Certification name", issuer: "Issuing organization", date: "In progress", link: "" }
  ]
};
