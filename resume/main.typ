#import "@preview/basic-resume:0.2.9": *

#let name = "P. Dinesh"
#let location = "Tiruppur, Tamil Nadu, India"
#let email = "dinesh9384@gmail.com"
#let github = "github.com/dinadinesh9384-alt"
#let phone = "9384752893"

#show: resume.with(
  author: name,
  location: location,
  email: email,
  github: github,
  phone: phone,
  accent-color: "#234C78",
  font: "New Computer Modern",
  paper: "us-letter",
  author-position: left,
  personal-info-position: left,
)

== Professional Summary

Python developer with hands-on experience in Django backend development, ERP customization, database-driven applications, reporting, and business workflow automation. Building practical software projects while exploring Generative AI, RAG, LangChain, MCP, and Agentic AI.

== Technical Skills

- *Programming:* Python, JavaScript, Java, SQL
- *Backend and web:* Django, Flask, REST APIs, AJAX, HTML, CSS, Bootstrap, Tailwind CSS
- *Databases:* MS SQL Server, MySQL, MongoDB
- *AI and integrations:* Generative AI, LLMs, RAG, LangChain, Prompt Engineering, MCP, Agentic AI, LangGraph
- *Tools and reporting:* Git, GitHub, Jasper Reports, Tkinter, ERP customization

== Professional Experience

#work(
  title: "Junior Python / Django Developer",
  dates: dates-helper(start-date: "Dec 2025", end-date: "Jun 2026"),
)
- Worked directly with two client companies during on-site visits twice a week, gathering business requirements and translating workflows into ERP functionality.
- Developed Lead Management workflows and core Master modules; customized quotations and reporting; automated the Lead to Quotation to Sales process.
- Reduced a recurring manual Excel-based task from approximately 30 seconds to under 10 seconds.
- Trained approximately 15–20 staff members at each client and developed operational Jasper Reports.
- Selected to lead a new ERP project within the first month; coordinated development tasks.

== Selected Projects

#project(name: "ELECTRONS — Django E-Commerce & Technical Support", url: "github.com/dinadinesh9384-alt/final_project")
- Django and MS SQL Server system with authentication, role-based authorization, product/catalog, cart, orders, payment workflow, support tickets, and AJAX interactions.

#project(name: "BOOKMINDAI — AI Book Discovery & Conversational AI", url: "github.com/dinadinesh9384-alt/BookMindAI")
- Python and Flask project integrating Google Gemini API, LangChain, and Open Library API for book discovery and conversational AI.

#project(name: "DOCUMENT RAG SYSTEM")
- PDF/text question answering with chunking, Sentence Transformers embeddings, FAISS indexing, semantic retrieval, Gemini response generation, and source filename/page references.

#project(name: "SKETCHAI — Experimental AI Drawing Canvas")
- Interactive drawing-canvas concept for AI-based drawing analysis and identification.

== Education & Certification

#edu(
  institution: "",
  dates: dates-helper(start-date: "Jun 2022", end-date: "May 2025"),
  degree: "Bachelor of Arts (BA) in English Literature",
  consistent: true,
)

#certificates(
  name: "Python Full Stack Development — Grade A+",
  issuer: "Kongu Institute of Computer Education (KICE Infosystems), Tiruppur",
  date: dates-helper(start-date: "May 2025", end-date: "Nov 2025"),
)
- Coursework: Python, HTML, CSS, JavaScript, AJAX, Git/GitHub, Tkinter, Flask, Django, REST API, MySQL, MongoDB.
