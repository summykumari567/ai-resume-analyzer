function analyzeResume() {
    const file = document.getElementById("resumeFile").files[0];

    if (!file) {
        alert("Please upload a resume");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        const text = e.target.result.toLowerCase();

        const skills = [
            "javascript",
            "python",
            "java",
            "react",
            "node",
            "html",
            "css",
            "sql",
            "ai",
            "machine learning"
        ];

        let foundSkills = [];

        skills.forEach(skill => {
            if(text.includes(skill)){
                foundSkills.push(skill);
            }
        });

        let score = foundSkills.length * 10;

        document.getElementById("result").innerHTML = `
            <h3>Resume Score: ${score}/100</h3>
            <p><strong>Skills Found:</strong> ${foundSkills.join(", ") || "None"}</p>
            <p><strong>Suggestions:</strong> Add more relevant skills to improve your resume.</p>
        `;
    };

    reader.readAsText(file);
}