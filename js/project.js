// One shared page, with the exact content from your two original project pages.
// Paths start from the website's main folder, where project.html is located.
const projects = {
    music: {
        title: "YouTube Music Data Analysis",
        description: "Download the source files for my music data analysis app!",
        files: [
            { text: "Open Music Analyzer", path: "projects/music/MusicHistory_JS/index.html", css: "CTA" },
            { text: "Download App.py", path: "projects/music/src/App.py", download: true },
            { text: "Download Operations.py", path: "projects/music/src/operations.py", download: true },
            { text: "Download Sample Data", path: "projects/music/src/Watch-historyFORMATTED11.csv", download: true },
            { text: "Github repo", path: "https://github.com/Charlie-Townsend/youtube-music-analyzer", css: "otherbutton" }
        ],
        images: [
            "projects/music/Images/Screenshot 2026-12-16 230827.png",
            "projects/music/Images/Screenshot 2026-12-16 230842.png",
            "projects/music/Images/Screenshot 2026-12-16 230909.png",
            "projects/music/Images/Screenshot 2026-12-16 230917.png",
            "projects/music/Images/Screenshot 2026-12-16 230932.png",
            "projects/music/Images/Screenshot 2026-12-16 230944.png"
        ]
    },
    database: {
        title: "Dealership Database Systems",
        description: "Download source files for my Car Dealership Database project",
        files: [
            { text: "Download Sql Script", path: "projects/database/src/Dbas Team project_revised (Anzure).sql", download: true },
            { text: "Download Access Database", path: "projects/database/src/DealershipDatabaseProject.accdb", download: true },
            { text: "Github repo", path: "https://github.com/Charlie-Townsend/dealership-database", id: "app" }
        ],
        images: [
            "projects/database/ScreenshotsV1/FinalAssignmentERDVersion1.png",
            "projects/database/ScreenshotsV1/Screenshot 2026-12-03 012156.png",
            "projects/database/ScreenshotsV1/Screenshot 2026-12-03 012212.png",
            "projects/database/ScreenshotsV1/Screenshot 2026-12-03 012216.png",
            "projects/database/ScreenshotsV1/Generated image 1.png"
        ]
    }
};

const projectKey = new URLSearchParams(window.location.search).get("project");
const project = projects[projectKey];

if (!project) {
    document.getElementById("projectTitle").textContent = "Project not found";
    document.getElementById("projectDescription").textContent = "Go back to the portfolio and select a project.";
} else {
    document.title = project.title;
    document.getElementById("projectTitle").textContent = project.title;
    document.getElementById("projectDescription").textContent = project.description;

    const files = document.getElementById("projectFiles");
    project.files.forEach(function(file) {
        const paragraph = document.createElement("p");
        const link = document.createElement("a");
        link.href = file.path;
        link.textContent = file.text;
        if (file.css) link.className = file.css;
        if (file.id) link.id = file.id;
        if (file.download) link.setAttribute("download", "");
        paragraph.appendChild(link);
        files.appendChild(paragraph);
    });

    const gallery = document.getElementById("projectGallery");
    project.images.forEach(function(path) {
        const image = document.createElement("img");
        image.src = path;
        if (projectKey === "music") {
            image.alt = "Music history analysis screenshot";
            image.tabIndex = 0;
        }
        gallery.appendChild(image);
    });
}
