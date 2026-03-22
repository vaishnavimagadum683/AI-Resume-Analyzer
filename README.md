# 🧠 AI Resume Analyzer

An attractive, modern web application that analyzes resumes using AI-powered insights. Features a colorful, responsive design with smooth animations and interactive elements.

## ✨ Features

- **Drag & Drop Upload**: Easy file upload with visual feedback
- **AI-Powered Analysis**: Comprehensive resume evaluation
- **Interactive Dashboard**: Beautiful metrics and scoring system
- **Detailed Insights**: Strengths, improvements, and keyword analysis
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Gradient backgrounds, smooth animations, and hover effects
- **Report Generation**: Download analysis results as a text report

## 🎨 Design Highlights

- **Colorful Gradients**: Eye-catching purple-blue gradient backgrounds
- **Interactive Cards**: 3D hover effects and smooth transitions
- **Animated Elements**: Loading spinners, progress bars, and floating animations
- **Modern Typography**: Clean Inter font family
- **Responsive Layout**: Mobile-first design approach

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open `index.html`** in your web browser
3. **Upload a resume** (PDF, DOC, or DOCX format)
4. **View the analysis** results with detailed insights

## 📁 File Structure

```
ai-resume-analyzer/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with gradients, animations, and flexbox/grid
- **JavaScript**: Interactive functionality and DOM manipulation
- **Font Awesome**: Beautiful icons throughout the interface
- **Google Fonts**: Inter font family for modern typography

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🎯 Key Features Explained

### Upload Section
- Drag and drop functionality
- File type validation (PDF, DOC, DOCX)
- File size validation (max 10MB)
- Visual feedback during upload

### Analysis Dashboard
- Overall score with circular progress indicator
- Individual metric scores with animated progress bars
- Tabbed interface for different analysis categories
- Color-coded insights (green for strengths, yellow for improvements)

### Interactive Elements
- 3D card hover effects
- Smooth page transitions
- Loading animations
- Notification system
- Floating logo animation

### Report Generation
- Download analysis results
- Formatted text report with all insights
- Timestamped filename

## 🎨 Color Scheme

- **Primary Gradient**: `#667eea` to `#764ba2`
- **Success Green**: `#28a745` and `#4ecdc4`
- **Warning Yellow**: `#ffc107`
- **Error Red**: `#dc3545`
- **Neutral Grays**: `#f8f9fa`, `#e9ecef`, `#666`

## 🔧 Customization

### Changing Colors
Edit the CSS custom properties in `styles.css`:
```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --success-color: #4ecdc4;
  --warning-color: #ffc107;
}
```

### Adding New Metrics
Modify the `generateMockAnalysis()` function in `script.js` to include additional scoring categories.

### Customizing Analysis Logic
Update the analysis algorithms in the `performAnalysis()` function to integrate with real AI services.

## 🌟 Future Enhancements

- **Real AI Integration**: Connect to actual resume analysis APIs
- **PDF Generation**: Create professional PDF reports
- **User Accounts**: Save and track multiple analyses
- **Job Matching**: Compare resumes against job descriptions
- **ATS Compatibility**: Advanced applicant tracking system optimization
- **Multi-language Support**: Analyze resumes in different languages

## 📄 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📝 License

This project is open source and available under the MIT License.

---

**Made with ❤️ and lots of CSS gradients!**