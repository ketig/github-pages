function showSection(sectionId) {
  // ყველა სექციის დამალვა
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    section.classList.remove("active");
  });

  // აქტიური სექციის ჩვენება
  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.classList.add("active");
  }

  // ნავიგაციის აქტიური მდგომარეობა
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });
  event.target.classList.add("active");
}

function generateDemo() {
  const demoHTML = `
  <!DOCTYPE html>
<html lang="ka">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>დემო საიტი</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(45deg, #ff9a9e, #fecfef);
            min-height: 100vh;
        }
        .demo-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 1rem;
        }
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin: 2rem 0;
        }
        .feature-card {
            background: #f8f9fa;
            padding: 1rem;
            border-radius: 8px;
            text-align: center;
            border-left: 4px solid #007bff;
        }
        .btn {
            background: #007bff;
            color: white;
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin: 0.25rem;
        }
        .btn:hover {
            background: #0056b3;
        }
        .footer {
            text-align: center;
            margin-top: 2rem;
            padding: 1rem;
            background: #f8f9fa;
            border-radius: 8px;
        }
    </style>
</head>
<body>
    <div class="demo-container">
        <h1>🚀 GitHub Pages დემო საიტი</h1>
        <p>ეს არის მარტივი მაგალითი იმისა, რისი განთავსებაც შეიძლება GitHub Pages-ზე.</p>
        
        <div class="feature-grid">
            <div class="feature-card">
                <h3>📱 რესპონსიული</h3>
                <p>ყველა მოწყობილობაზე მუშაობს</p>
            </div>
            <div class="feature-card">
                <h3>⚡ სწრაფი</h3>
                <p>CDN-ით სწრაფი ჩატვირთვა</p>
            </div>
            <div class="feature-card">
                <h3>🔒 უსაფრთხო</h3>
                <p>HTTPS სერტიფიკატით</p>
            </div>
        </div>
        
        <div style="text-align: center;">
            <button class="btn" onclick="changeColor()">ფერის შეცვლა</button>
            <button class="btn" onclick="showTime()">დროის ჩვენება</button>
        </div>
        
        <div id="dynamic-content" style="margin-top: 1rem; text-align: center;"></div>
        
        <div class="footer">
            <p>📅 შექმნილია: ${new Date().toLocaleDateString("ka-GE")}</p>
            <p>💻 GitHub Pages-ით განთავსებული</p>
        </div>
    </div>
    
    <script>
        function changeColor() {
            const colors = ['#ff9a9e', '#a8edea', '#fed6e3', '#d299c2', '#ffeaa7'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.background = 'linear-gradient(45deg, ' + randomColor + ', #fecfef)';
            document.getElementById('dynamic-content').innerHTML = '🎨 ფერი შეიცვალა!';
        }
        
        function showTime() {
            const now = new Date();
            const timeString = now.toLocaleString('ka-GE');
            document.getElementById('dynamic-content').innerHTML = '🕐 მიმდინარე დრო: ' + timeString;
        }
    </script>
</body>

</html>`;

  const demoContainer = document.getElementById("demo-container");
  const demoFrame = document.getElementById("demo-frame");

  demoFrame.srcdoc = demoHTML;
  demoContainer.style.display = "block";

  // Scroll to demo
  demoContainer.scrollIntoView({ behavior: "smooth" });
}

// Timer functionality for session
let sessionStartTime = Date.now();

function updateTimer() {
  const elapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  if (minutes < 15) {
    const remaining = 15 * 60 - elapsed;
    const remMinutes = Math.floor(remaining / 60);
    const remSeconds = remaining % 60;
    document.title = `⏰ ${remMinutes}:${remSeconds
      .toString()
      .padStart(2, "0")} - GitHub Pages სესია`;
  }
} // Update timer every second setInterval(updateTimer, 1000); // Keyboard shortcuts
document.addEventListener("keydown", function (e) {
  if (e.altKey) {
    switch (e.key) {
      case "1":
        showSection("plan");
        break;
      case "2":
        showSection("theory1");
        break;
      case "3":
        showSection("theory2");
        break;
      case "4":
        showSection("theory3");
        break;
      case "5":
        showSection("examples");
        break;
    }
  }
}); // Add interactive elements
document.addEventListener("DOMContentLoaded", function () {
  // Add smooth scrolling
  const style = document.createElement("style");
  style.textContent = ` html { scroll-behavior: smooth; } .code-block { position:
    relative; } .copy-btn { position: absolute; top: 0.5rem; right: 4rem; background: #4a5568; color: white; border:
    none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.75rem; } .copy-btn:hover {
    background: #2d3748; } `;
  document.head.appendChild(style); // Add copy buttons to code blocks
  const codeBlocks = document.querySelectorAll(".code-block");
  codeBlocks.forEach((block) => {
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "Copy";
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(block.textContent);
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    };
    block.appendChild(copyBtn);
  });
});
