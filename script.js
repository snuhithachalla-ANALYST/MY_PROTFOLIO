
document.addEventListener("DOMContentLoaded", function () {

    const projects = [
        {
            id: 1,
            icon: "🤖",
            art: "art-ai",
            title: "AI Content Generation Bot",
            category: "Generative AI",
            tagline: "An intelligent content creator powered by Python, FastAPI and Groq AI.",
            description: "A web-based AI content generation application that creates written content based on a user's topic, technology, content type and preferred writing tone.",
            purpose: "I created this project to explore Generative AI and build a practical tool that helps users create different types of written content.",
            technologies: ["Python", "FastAPI", "Groq AI", "Streamlit", "Pydantic"],
            steps: [
                "Planned the project idea and requirements.",
                "Organised the project into backend and frontend folders.",
                "Developed the backend API using Python and FastAPI.",
                "Integrated Groq AI for content generation.",
                "Created the frontend using Streamlit.",
                "Connected frontend and backend using HTTP requests.",
                "Tested the application and generated responses."
            ],
            features: [
                "Topic-based content generation.",
                "Technology selection.",
                "Multiple content formats.",
                "Different writing tones.",
                "AI-generated responses.",
                "Separate frontend and backend architecture."
            ],
            workflow: "The user enters a topic, selects technology, content type and tone. Streamlit sends the details to FastAPI. The backend communicates with Groq AI and returns the generated content.",
            uses: "It can help users create first drafts of blogs, social media posts, captions and emails. Generated content should be reviewed before publishing.",
            learning: "I gained practical experience in Python backend development, REST APIs, Pydantic validation, frontend-backend integration and Generative AI."
        },
        {
            id: 2,
            icon: "🌦️",
            art: "art-weather",
            title: "Weather Report Bot",
            category: "Agentic AI",
            tagline: "An AI-assisted weather information project.",
            description: "A weather report bot project designed around weather information and AI-assisted interaction.",
            purpose: "I explored this project to understand how AI applications can combine backend services, data storage and user-friendly interfaces.",
            technologies: ["Python", "FastAPI", "Supabase", "SQL", "Streamlit", "Agentic AI"],
            steps: [
                "Identified the project purpose and requirements.",
                "Planned the application structure.",
                "Worked with Python and FastAPI for backend development.",
                "Planned the database layer using Supabase and SQL.",
                "Designed the Streamlit frontend.",
                "Worked on connecting application components.",
                "Tested the project workflow."
            ],
            features: [
                "Weather report application concept.",
                "Python backend architecture.",
                "Supabase and SQL technology stack.",
                "Streamlit interface.",
                "AI-assisted interaction concept."
            ],
            workflow: "The planned workflow combines user interaction, backend processing and weather-related information. The exact weather provider and implemented automation will be documented after reviewing the project.",
            uses: "A weather information assistant can help users access and understand relevant weather information.",
            learning: "I explored Agentic AI concepts, backend development, database technologies and frontend-backend integration."
        },
        {
            id: 3,
            icon: "🌱",
            art: "art-agriculture",
            title: "Agriculture Crop Sales Dashboard",
            category: "Business Intelligence",
            tagline: "Exploring agricultural sales data through Power BI.",
            description: "An agriculture sales dashboard project focused on organising agricultural sales information and presenting it through data visualisation.",
            purpose: "I worked on this project to understand how agricultural sales data can be prepared and presented visually.",
            technologies: ["Microsoft Excel", "Power BI", "Data Cleaning", "Data Visualisation"],
            steps: [
                "Identified the agricultural sales reporting objective.",
                "Collected and examined the source data.",
                "Planned data preparation and cleaning.",
                "Organised the data for reporting.",
                "Planned the dashboard layout.",
                "Created visual reporting concepts.",
                "Reviewed the report for clarity."
            ],
            features: [
                "Agricultural sales reporting.",
                "Data preparation and organisation.",
                "Visual dashboard presentation.",
                "Sales information exploration.",
                "Interactive reporting concept."
            ],
            workflow: "The intended workflow begins with raw agricultural sales data, followed by cleaning and preparation, and then visual reporting in Power BI. Specific KPIs will be documented when the dashboard is rebuilt.",
            uses: "An agricultural sales dashboard can help users explore sales records, compare business information and understand patterns in available data.",
            learning: "I explored spreadsheet-based data preparation, reporting structure and Power BI visualisation."
        },
        {
            id: 4,
            icon: "👗",
            art: "art-fashion",
            title: "Snusathya Fashion Website",
            category: "Web Development",
            tagline: "A fashion website with customer and admin experiences.",
            description: "A fashion website project designed around collections, customer browsing, custom stitching and administration.",
            purpose: "I created this website to develop a practical fashion shopping experience and understand customer-facing and administrative interfaces.",
            technologies: ["HTML", "CSS", "JavaScript", "Python", "FastAPI", "Supabase"],
            steps: [
                "Planned the fashion website structure.",
                "Created frontend pages and styling.",
                "Developed interactions using JavaScript.",
                "Designed the customer login experience.",
                "Worked on administrator authentication.",
                "Developed custom stitching and dashboard pages.",
                "Connected frontend and backend services."
            ],
            features: [
                "Fashion collection browsing.",
                "Customer login experience.",
                "Separate administrator login.",
                "Private admin area.",
                "Custom stitching section.",
                "Frontend and backend architecture."
            ],
            workflow: "Visitors browse the fashion website and its features. The login workflow is designed to distinguish administrator access from customer access. Administrative pages provide a separate private interface.",
            uses: "The website supports fashion browsing, customer interaction and administration of website-related activities.",
            learning: "I gained experience in frontend development, authentication workflows, backend integration and multi-page website organisation."
        },
        {
            id: 5,
            icon: "💜",
            art: "art-portfolio",
            title: "Personal Portfolio Website",
            category: "Personal Website",
            tagline: "A digital space to present my skills, projects and journey.",
            description: "An interactive personal portfolio bringing my introduction, skills, services and project stories together.",
            purpose: "I wanted to create a professional online space where visitors can learn about my work and explore my project development journey.",
            technologies: ["HTML", "CSS", "JavaScript", "Responsive Web Design"],
            steps: [
                "Planned the portfolio structure.",
                "Designed the welcome page and theme selection.",
                "Developed two visual themes.",
                "Created home, about, skills and contact sections.",
                "Designed interactive project cards.",
                "Created individual project detail views.",
                "Worked on responsive layouts."
            ],
            features: [
                "Welcome screen with two experience modes.",
                "Colorful Creative and Developer Mode.",
                "Five featured project cards.",
                "Individual project detail pages.",
                "Project development stories.",
                "Responsive layouts."
            ],
            workflow: "Visitors choose a portfolio experience, explore the home page, open individual project stories and navigate to the about, skills and contact sections.",
            uses: "The portfolio presents my skills, project experience and development journey in one place.",
            learning: "I am developing my skills in website structure, responsive design, JavaScript interactions and user experience."
        }
    ];

    const welcomeScreen = document.getElementById("welcomeScreen");
    const portfolioApp = document.getElementById("portfolioApp");
    const homePage = document.getElementById("homePage");
    const projectDetailPage = document.getElementById("projectDetailPage");
    const projectGrid = document.getElementById("projectGrid");

    let currentProject = 0;

    // Theme selection buttons
    document.getElementById("colorfulBtn").addEventListener("click", function () {
        enterPortfolio("colorful");
    });

    document.getElementById("developerBtn").addEventListener("click", function () {
        enterPortfolio("developer");
    });

    function enterPortfolio(mode) {
        document.body.classList.toggle("developer", mode === "developer");

        welcomeScreen.classList.add("hidden");
        portfolioApp.classList.remove("hidden");

        showHome();
        window.scrollTo(0, 0);
    }

    // Switch between themes
    document.getElementById("themeToggle").addEventListener("click", function () {
        document.body.classList.toggle("developer");
    });

    // Return to welcome screen
    document.getElementById("welcomeBtn").addEventListener("click", function () {
        portfolioApp.classList.add("hidden");
        welcomeScreen.classList.remove("hidden");
        window.scrollTo(0, 0);
    });

    document.getElementById("brandHome").addEventListener("click", function (event) {
        event.preventDefault();
        showHome();
    });

    // Project preview designs
    function makeProjectPreview(project) {

        const previews = {
            1: `
                <div class="mock-window">
                    <div class="mock-top">AI CONTENT GENERATOR</div>
                    <div class="mock-body">
                        <h3>✨ Generate Content</h3>
                        <div class="mock-input">Enter your topic...</div>
                        <div class="mock-input">Technology: Python</div>
                        <div class="mock-input">Content: LinkedIn Post</div>
                        <div class="mock-action">Generate Content →</div>
                        <div class="mock-output">✓ Content generation preview</div>
                    </div>
                </div>`,
            2: `
                <div class="mock-window weather-window">
                    <div class="mock-top">WEATHER REPORT</div>
                    <div class="mock-body">
                        <div class="weather-icon">🌤️</div>
                        <h3>Weather Assistant</h3>
                        <p>Weather information interface concept</p>
                        <div class="weather-stats">
                            <span>☁️ Conditions</span>
                            <span>🌡️ Temperature</span>
                        </div>
                    </div>
                </div>`,
            3: `
                <div class="mock-window dashboard-window">
                    <div class="mock-top">AGRICULTURE SALES ANALYTICS</div>
                    <div class="mock-body">
                        <div class="mock-kpis">
                            <span>Sales<strong>Sample</strong></span>
                            <span>Products<strong>Sample</strong></span>
                        </div>
                        <div class="mock-chart">
                            <i style="height:35%"></i>
                            <i style="height:70%"></i>
                            <i style="height:48%"></i>
                            <i style="height:90%"></i>
                            <i style="height:62%"></i>
                            <i style="height:80%"></i>
                        </div>
                        <p>Illustrative dashboard design</p>
                    </div>
                </div>`,
            4: `
                <div class="mock-window fashion-window">
                    <div class="mock-top">SNUSATHYA FASHION</div>
                    <div class="mock-body">
                        <div class="fashion-banner">Elegance in Every Stitch</div>
                        <div class="fashion-items">
                            <span>👗<small>Collections</small></span>
                            <span>🧵<small>Custom Stitching</small></span>
                            <span>🛍️<small>Shopping</small></span>
                        </div>
                    </div>
                </div>`,
            5: `
                <div class="mock-window portfolio-window">
                    <div class="mock-top">SNUHITHA CHALLA · PORTFOLIO</div>
                    <div class="mock-body">
                        <h2>Turning Ideas Into<br>Digital Reality.</h2>
                        <p>Developer · AI Enthusiast · Creator</p>
                        <div class="portfolio-preview-tags">
                            <span>Python</span><span>AI</span><span>Web</span>
                        </div>
                        <div class="mock-action">Explore My Projects →</div>
                    </div>
                </div>`
        };

        return previews[project.id];
    }

    // Display project cards
    function renderProjects() {
        projectGrid.innerHTML = projects.map((project, index) => `
            <article class="project-card">
                <div class="project-art ${project.art}">
                    ${makeProjectPreview(project)}
                </div>

                <div class="project-info">
                    <span class="project-number">
                        PROJECT ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>${project.title}</h3>
                    <p>${project.tagline}</p>

                    <div class="project-tech">
                        ${project.technologies.slice(0, 3)
                            .map(tech => `<span>${tech}</span>`).join("")}
                    </div>

                    <button type="button" class="view-details" data-project="${index}">
                        Explore Project →
                    </button>
                </div>
            </article>
        `).join("");
    }

    // Open project detail
    function openProject(index) {
        if (index < 0 || index >= projects.length) return;

        currentProject = index;
        const p = projects[index];

        homePage.classList.add("hidden");
        projectDetailPage.classList.remove("hidden");

        document.getElementById("detailNumber").textContent =
            `PROJECT ${String(p.id).padStart(2, "0")} / 05`;

        document.getElementById("detailIcon").textContent = p.icon;
        document.getElementById("detailTitle").textContent = p.title;
        document.getElementById("detailTagline").textContent = p.tagline;
        document.getElementById("detailIntroduction").textContent = p.description;
        document.getElementById("detailPurpose").textContent = p.purpose;
        document.getElementById("detailWorkflow").textContent = p.workflow;
        document.getElementById("detailUses").textContent = p.uses;
        document.getElementById("detailLearning").textContent = p.learning;
        document.getElementById("detailCategory").textContent = p.category;
        document.getElementById("detailTechShort").textContent =
            p.technologies.join(" • ");

        document.getElementById("detailTech").innerHTML =
            p.technologies.map(t => `<span class="tech-pill">${t}</span>`).join("");

        document.getElementById("detailSteps").innerHTML =
            p.steps.map((step, i) => `
                <div class="step-item">
                    <span class="step-number">${i + 1}</span>
                    <p>${step}</p>
                </div>
            `).join("");

        document.getElementById("detailFeatures").innerHTML =
            p.features.map(feature => `<li>${feature}</li>`).join("");

        document.getElementById("detailVisual").className =
            `detail-visual ${p.art}`;

        document.getElementById("detailVisual").textContent = p.icon;
        document.getElementById("detailSnapshot").textContent = p.icon;

        window.scrollTo(0, 0);
    }

    function showHome() {
        projectDetailPage.classList.add("hidden");
        homePage.classList.remove("hidden");
        window.scrollTo(0, 0);
    }

    // Project card click
    projectGrid.addEventListener("click", function (event) {
        const button = event.target.closest("[data-project]");

        if (button) {
            openProject(Number(button.dataset.project));
        }
    });

    // Project navigation
    document.getElementById("backProjects").addEventListener("click", showHome);

    document.getElementById("nextProject").addEventListener("click", function () {
        openProject((currentProject + 1) % projects.length);
    });

    document.getElementById("previousProject").addEventListener("click", function () {
        openProject((currentProject - 1 + projects.length) % projects.length);
    });

    // Navigation links return to home if project detail is open
    document.querySelectorAll("[data-home]").forEach(link => {
        link.addEventListener("click", function () {
            showHome();
        });
    });

    renderProjects();

});
