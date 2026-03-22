// Global variables
let currentFile = null;
let analysisData = null;

// DOM elements
const resumeFileInput = document.getElementById('resumeFile');
const fileInfo = document.getElementById('fileInfo');
const fileName = document.getElementById('fileName');
const uploadSection = document.getElementById('uploadSection');
const analysisSection = document.getElementById('analysisSection');
const loadingOverlay = document.getElementById('loadingOverlay');

// Event listeners
resumeFileInput.addEventListener('change', handleFileSelect);

// Drag and drop functionality
const uploadCard = document.querySelector('.upload-card');

uploadCard.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadCard.style.borderColor = '#667eea';
    uploadCard.style.backgroundColor = '#f8f9ff';
});

uploadCard.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadCard.style.borderColor = '#e0e0e0';
    uploadCard.style.backgroundColor = 'white';
});

uploadCard.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadCard.style.borderColor = '#e0e0e0';
    uploadCard.style.backgroundColor = 'white';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File handling functions
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please upload a PDF or Word document', 'error');
        return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showNotification('File size must be less than 10MB', 'error');
        return;
    }

    currentFile = file;
    fileName.textContent = file.name;
    fileInfo.style.display = 'flex';
    
    // Auto-analyze after file selection
    setTimeout(() => {
        analyzeResume();
    }, 500);
}

function removeFile() {
    currentFile = null;
    resumeFileInput.value = '';
    fileInfo.style.display = 'none';
    analysisSection.style.display = 'none';
    uploadSection.style.display = 'block';
}

// Analysis functions
function analyzeResume() {
    if (!currentFile) {
        showNotification('Please select a file first', 'error');
        return;
    }

    showLoading();
    
    // Simulate AI analysis with realistic timing
    setTimeout(() => {
        performAnalysis();
    }, 3000);
}

function performAnalysis() {
    // Simulate AI analysis results
    analysisData = generateMockAnalysis();
    
    // Update UI with results
    updateAnalysisUI();
    
    // Hide loading and show results
    hideLoading();
    uploadSection.style.display = 'none';
    analysisSection.style.display = 'block';
    
    // Animate score bars
    animateScoreBars();
    
    showNotification('Analysis completed successfully!', 'success');
}

function generateMockAnalysis() {
    // Generate realistic mock data based on file name or random values
    const scores = {
        overall: Math.floor(Math.random() * 20) + 75, // 75-95
        professional: Math.floor(Math.random() * 25) + 70, // 70-95
        skills: Math.floor(Math.random() * 20) + 80, // 80-100
        experience: Math.floor(Math.random() * 25) + 70, // 70-95
        education: Math.floor(Math.random() * 20) + 75 // 75-95
    };

    const strengths = [
        {
            title: "Strong Technical Skills",
            description: "Your resume showcases relevant programming languages and frameworks"
        },
        {
            title: "Clear Work Experience",
            description: "Well-structured experience section with quantifiable achievements"
        },
        {
            title: "Professional Formatting",
            description: "Clean, readable layout that's ATS-friendly"
        }
    ];

    const improvements = [
        {
            title: "Add More Keywords",
            description: "Include industry-specific keywords to improve ATS compatibility"
        },
        {
            title: "Quantify Achievements",
            description: "Add more numbers and metrics to demonstrate impact"
        },
        {
            title: "Expand Summary Section",
            description: "Create a more compelling professional summary"
        }
    ];

    const foundKeywords = ["JavaScript", "React", "Node.js", "Python", "SQL", "Git"];
    const missingKeywords = ["TypeScript", "AWS", "Docker", "Kubernetes", "MongoDB"];

    return {
        scores,
        strengths: strengths.slice(0, Math.floor(Math.random() * 2) + 2),
        improvements: improvements.slice(0, Math.floor(Math.random() * 2) + 2),
        foundKeywords: foundKeywords.slice(0, Math.floor(Math.random() * 3) + 3),
        missingKeywords: missingKeywords.slice(0, Math.floor(Math.random() * 3) + 2)
    };
}

function updateAnalysisUI() {
    // Update overall score
    document.getElementById('overallScore').textContent = analysisData.scores.overall;
    
    // Update score circle
    const scoreCircle = document.querySelector('.score-circle');
    const percentage = (analysisData.scores.overall / 100) * 360;
    scoreCircle.style.background = `conic-gradient(#4ecdc4 0deg, #4ecdc4 ${percentage}deg, #e0e0e0 ${percentage}deg)`;
    
    // Update metric scores
    const metrics = document.querySelectorAll('.metric-card');
    const scoreValues = [
        analysisData.scores.professional,
        analysisData.scores.skills,
        analysisData.scores.experience,
        analysisData.scores.education
    ];
    
    metrics.forEach((metric, index) => {
        const scoreFill = metric.querySelector('.score-fill');
        const scoreText = metric.querySelector('.score-text');
        scoreFill.style.width = `${scoreValues[index]}%`;
        scoreText.textContent = `${scoreValues[index]}%`;
    });
    
    // Update strengths
    updateInsightsList('strengths', analysisData.strengths, 'positive');
    
    // Update improvements
    updateInsightsList('improvements', analysisData.improvements, 'warning');
    
    // Update keywords
    updateKeywords();
}

function updateInsightsList(tabId, insights, type) {
    const tabContent = document.getElementById(tabId);
    const insightList = tabContent.querySelector('.insight-list');
    
    insightList.innerHTML = insights.map(insight => `
        <div class="insight-item ${type}">
            <i class="fas ${type === 'positive' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <div>
                <h4>${insight.title}</h4>
                <p>${insight.description}</p>
            </div>
        </div>
    `).join('');
}

function updateKeywords() {
    const keywordsTab = document.getElementById('keywords');
    
    const foundKeywordsHtml = analysisData.foundKeywords.map(keyword => 
        `<span class="keyword-tag found">${keyword}</span>`
    ).join('');
    
    const missingKeywordsHtml = analysisData.missingKeywords.map(keyword => 
        `<span class="keyword-tag missing">${keyword}</span>`
    ).join('');
    
    keywordsTab.innerHTML = `
        <div class="keywords-section">
            <div class="keyword-category">
                <h4>Found Keywords</h4>
                <div class="keyword-tags">
                    ${foundKeywordsHtml}
                </div>
            </div>
            <div class="keyword-category">
                <h4>Missing Keywords</h4>
                <div class="keyword-tags">
                    ${missingKeywordsHtml}
                </div>
            </div>
        </div>
    `;
}

function animateScoreBars() {
    const scoreFills = document.querySelectorAll('.score-fill');
    scoreFills.forEach((fill, index) => {
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.transition = 'width 1.5s ease';
            fill.style.width = fill.getAttribute('style').match(/width:\s*(\d+)%/)[1] + '%';
        }, index * 200);
    });
}

// Tab functionality
function showTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Utility functions
function showLoading() {
    loadingOverlay.style.display = 'flex';
}

function hideLoading() {
    loadingOverlay.style.display = 'none';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        padding: 15px 20px;
        border-radius: 10px;
        border-left: 4px solid ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Action button functions
function downloadReport() {
    if (!analysisData) {
        showNotification('No analysis data available', 'error');
        return;
    }
    
    // Generate and download PDF report
    generatePDFReport();
    showNotification('Report downloaded successfully!', 'success');
}

function generatePDFReport() {
    // Create a simple text report (in a real app, you'd use a PDF library)
    const reportContent = `
AI Resume Analysis Report
========================

Overall Score: ${analysisData.scores.overall}%

Detailed Scores:
- Professional Summary: ${analysisData.scores.professional}%
- Skills Match: ${analysisData.scores.skills}%
- Experience: ${analysisData.scores.experience}%
- Education: ${analysisData.scores.education}%

Strengths:
${analysisData.strengths.map(s => `- ${s.title}: ${s.description}`).join('\n')}

Areas for Improvement:
${analysisData.improvements.map(i => `- ${i.title}: ${i.description}`).join('\n')}

Found Keywords: ${analysisData.foundKeywords.join(', ')}
Missing Keywords: ${analysisData.missingKeywords.join(', ')}

Generated by AI Resume Analyzer
    `;
    
    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-analysis-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function analyzeAnother() {
    // Reset the application state
    removeFile();
    analysisData = null;
    
    // Reset tab to first one
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.querySelector('.tab-btn').classList.add('active');
    document.getElementById('strengths').classList.add('active');
    
    showNotification('Ready for new analysis!', 'info');
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Add some initial animations
    const uploadCard = document.querySelector('.upload-card');
    uploadCard.style.opacity = '0';
    uploadCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        uploadCard.style.transition = 'all 0.6s ease';
        uploadCard.style.opacity = '1';
        uploadCard.style.transform = 'translateY(0)';
    }, 300);
    
    // Add floating animation to the logo
    const logo = document.querySelector('.logo i');
    setInterval(() => {
        logo.style.transform = 'translateY(-5px)';
        setTimeout(() => {
            logo.style.transform = 'translateY(0)';
        }, 1000);
    }, 2000);
});

// Add some interactive effects
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.metric-card, .insight-item');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        }
    });
});