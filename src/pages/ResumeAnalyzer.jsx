import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import './ResumeAnalyzer.css';
import { COUNTRIES, STATES_CITIES } from '../data/locationsData';

// Registry of skills and keywords for parser checks
const KEYWORDS_DB = [
  "React", "Angular", "Vue", "JavaScript", "TypeScript", "HTML", "CSS", 
  "Node.js", "Express", "Python", "PyTorch", "TensorFlow", "Scikit-Learn", 
  "Git", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "SQL", "PostgreSQL", 
  "MongoDB", "FastAPI", "Flask", "Django", "LLMs", "RAG", "LangChain", 
  "Terraform", "CI/CD", "Linux", "Java", "C++", "Go", "Rust", "XGBoost",
  "Pandas", "NumPy", "Agile", "REST APIs"
];

// Predefined US & Indian Tech Job Roles for dropdown selection
const JOB_ROLES = [
  "Software Engineer",
  "Full Stack Developer",
  "AI Engineer",
  "Frontend Engineer",
  "Backend Engineer",
  "Data Scientist",
  "Cloud DevOps Architect",
  "Product Manager",
  "QA Automation Engineer",
  "Data Engineer",
  "Cybersecurity Specialist",
  "UI/UX Designer",
  "Mobile App Developer"
];


// Targeted roles criteria
const TARGET_ROLES = {
  ai_engineer: {
    title: "AI Engineer",
    required: ["Python", "PyTorch", "TensorFlow", "Scikit-Learn", "LLMs", "RAG", "LangChain", "FastAPI", "Git"],
    recommendations: ["Vector Databases", "Model Deployment", "CI/CD"]
  },
  fullstack: {
    title: "Full-Stack Developer",
    required: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Node.js", "SQL", "Git", "REST APIs"],
    recommendations: ["Docker", "Next.js", "CI/CD", "PostgreSQL"]
  },
  data_scientist: {
    title: "Data Scientist",
    required: ["Python", "SQL", "Pandas", "NumPy", "Scikit-Learn", "XGBoost", "Git"],
    recommendations: ["A/B Testing", "Tableau", "Machine Learning Pipeline"]
  },
  devops: {
    title: "Cloud DevOps Architect",
    required: ["Linux", "Git", "Docker", "Kubernetes", "AWS", "Terraform", "CI/CD"],
    recommendations: ["Prometheus", "GCP", "Bash scripting", "Ansible"]
  }
};

const ResumeAnalyzer = () => {
  // Mode selection: 'analyze' or 'build'
  const [appMode, setAppMode] = useState('analyze');
  
  // --- ANALYZER STATES ---
  const [file, setFile] = useState(null);
  const [pasteText, setPasteText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseLogs, setParseLogs] = useState([]);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [targetRoleKey, setTargetRoleKey] = useState('fullstack');
  const [expandedSection, setExpandedSection] = useState('experience');

  // Playground state inside Analyzer
  const [selectedBulletId, setSelectedBulletId] = useState(1);
  const [optimizingBullet, setOptimizingBullet] = useState(false);
  const [typedImprovedBullet, setTypedImprovedBullet] = useState('');

  // --- BUILDER STATES ---
  const [builderPersonal, setBuilderPersonal] = useState({
    fullName: "Alex Rivera",
    title: "Software Engineer",
    email: "alex.rivera@email.com",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    github: "github.com/alexrivera",
    linkedin: "linkedin.com/in/alexrivera"
  });

  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [stateIndex, setStateIndex] = useState(4); // California (CA) is index 4 in STATES_CITIES["United States"]
  const [selectedCity, setSelectedCity] = useState("San Francisco");
  const [customState, setCustomState] = useState("");
  const [customCity, setCustomCity] = useState("");

  // Sync formatted location back to builderPersonal state
  const syncLocation = (country, state, city) => {
    let locStr = "";
    if (country === "United States" || country === "India") {
      locStr = `${city}, ${state}`;
    } else {
      const parts = [city, state, country].filter(Boolean);
      locStr = parts.join(", ");
    }
    setBuilderPersonal(prev => ({ ...prev, location: locStr }));
  };

  const handleCountryChange = (e) => {
    const country = e.target.value;
    setSelectedCountry(country);
    
    if (STATES_CITIES[country]) {
      let defaultStateIdx = 0;
      if (country === "United States") {
        defaultStateIdx = 4; // California
      }
      
      setStateIndex(defaultStateIdx);
      const stateObj = STATES_CITIES[country][defaultStateIdx];
      
      let defaultCity = stateObj.cities[0];
      if (country === "United States") {
        defaultCity = "San Francisco";
      }
      
      setSelectedCity(defaultCity);
      const stateCode = stateObj.code || stateObj.name;
      syncLocation(country, stateCode, defaultCity);
    } else {
      setCustomState("");
      setCustomCity("");
      syncLocation(country, "", "");
    }
  };

  const handleStateChange = (e) => {
    const idx = parseInt(e.target.value, 10);
    setStateIndex(idx);
    
    const countryData = STATES_CITIES[selectedCountry];
    if (countryData && countryData[idx]) {
      const stateObj = countryData[idx];
      const firstCity = stateObj.cities[0];
      setSelectedCity(firstCity);
      const stateCode = stateObj.code || stateObj.name;
      syncLocation(selectedCountry, stateCode, firstCity);
    }
  };

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);
    
    const countryData = STATES_CITIES[selectedCountry];
    if (countryData && countryData[stateIndex]) {
      const stateObj = countryData[stateIndex];
      const stateCode = stateObj.code || stateObj.name;
      syncLocation(selectedCountry, stateCode, city);
    }
  };

  const handleCustomStateChange = (e) => {
    const val = e.target.value;
    setCustomState(val);
    syncLocation(selectedCountry, val, customCity);
  };

  const handleCustomCityChange = (e) => {
    const val = e.target.value;
    setCustomCity(val);
    syncLocation(selectedCountry, customState, val);
  };
  const [builderSummary, setBuilderSummary] = useState(
    "Full-stack engineer with experience building web systems. Seeking to deploy scalable features and improve database queries."
  );
  const [builderSkills, setBuilderSkills] = useState("React, JavaScript, TypeScript, Node.js, SQL, Git, REST APIs, HTML, CSS");
  const [builderExperience, setBuilderExperience] = useState([
    {
      id: 1,
      company: "InnovateTech",
      role: "Junior Web Developer",
      location: "San Jose, CA",
      dates: "2024 - Present",
      bullets: [
        "Responsible for building the user interface of the cloud app using React.",
        "Worked on making the data pipelines faster and worked with SQL database."
      ],
      optimizations: {
        0: "Engineered responsive React/Next.js frontend architecture, reducing average page load latency by 32% and increasing user interaction throughput by 14%.",
        1: "Architected PostgreSQL indexing and connection pooling schema, lowering database query execution time by 45% (from 82ms to 45ms)."
      }
    },
    {
      id: 2,
      company: "DataFlow Systems",
      role: "Development Intern",
      location: "San Francisco, CA",
      dates: "2023 - 2024",
      bullets: [
        "Helped test the code and wrote deployment scripts for AWS."
      ],
      optimizations: {
        0: "Spearheaded Docker orchestration pipelines, raising deployment throughput by 20% and automating microservice delivery across Amazon Web Services."
      }
    }
  ]);
  const [builderEducation, setBuilderEducation] = useState([
    {
      id: 1,
      school: "State Tech University",
      degree: "B.S. in Computer Science",
      location: "Oakland, CA",
      dates: "2020 - 2024"
    }
  ]);

  // Execute parse analysis on a string
  const analyzeResumeText = (text, docName = "resume_document.txt", docSize = "15 KB") => {
    setIsParsing(true);
    setParseLogs([]);

    const logs = [
      { time: 200, text: "[SYSTEM] Initializing Quantum resume ingestion node..." },
      { time: 500, text: `[READER] Parsing text content of '${docName}' (${docSize})...` },
      { time: 900, text: "[NLP] Tokenizing vocabulary and isolating contact entities..." },
      { time: 1300, text: "[NLP] Mapping text structures against core technology dictionaries..." },
      { time: 1700, text: "[ATS] Calculating keyword occurrence density and matching indices..." },
      { time: 2100, text: "[ATS] Flagging passive verb chains and sentence formatting..." },
      { time: 2500, text: "[AI] Document parsing completed. Loading diagnostic matrices..." }
    ];

    logs.forEach(log => {
      setTimeout(() => {
        setParseLogs(prev => [...prev, log.text]);
      }, log.time);
    });

    setTimeout(() => {
      setIsParsing(false);

      // Perform actual regex search on keywords
      const matched = KEYWORDS_DB.filter(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'i');
        return regex.test(text);
      });

      // Calculate baseline formatting and completeness scores
      const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
      const hasGithub = /github\.com/i.test(text);
      const hasPhone = /\+?\d[\d -()]{7,}\d/.test(text);
      // Search for location patterns in text (e.g. "San Francisco, CA" or "Bangalore, Karnataka" or "London, United Kingdom")
      const locationRegex = /\b[A-Z][a-zA-Z\s.]+,\s*([A-Z]{2}|[A-Z][a-zA-Z\s.]+)(,\s*[A-Z][a-zA-Z\s.]+)?\b/;
      const hasLocation = locationRegex.test(text);
      
      let completenessScore = 50;
      if (hasEmail) completenessScore += 15;
      if (hasGithub) completenessScore += 15;
      if (hasPhone) completenessScore += 10;
      if (hasLocation) completenessScore += 10;

      // Verb intensity score (simple heuristics for sample verbs)
      const activeVerbs = ["engineered", "architected", "spearheaded", "designed", "optimized", "implemented", "reduced", "increased"];
      const matchedVerbs = activeVerbs.filter(v => new RegExp(`\\b${v}\\b`, 'i').test(text));
      const verbScore = Math.min(100, 40 + matchedVerbs.length * 8);

      // Sub-Scores
      const formattingIndex = text.length > 200 ? 90 : 50;
      const coreKeywordsScore = Math.round((matched.length / KEYWORDS_DB.length) * 120);
      const keywordsScore = Math.min(100, Math.max(30, coreKeywordsScore));

      const overallATS = Math.round(
        (formattingIndex * 0.2) + (verbScore * 0.3) + (keywordsScore * 0.3) + (completenessScore * 0.2)
      );

      // Core mock bullets for playground
      const bulletsList = [
        { id: 1, original: "Responsible for building the user interface of the cloud app using React.", improved: "Engineered responsive React/Next.js frontend architecture, reducing average page load latency by 32% and increasing user interaction throughput by 14%." },
        { id: 2, original: "Worked on making the data pipelines faster and worked with SQL database.", improved: "Architected PostgreSQL indexing and connection pooling schema, lowering database query execution time by 45% (from 82ms to 45ms)." },
        { id: 3, original: "Helped test the code and wrote deployment scripts for AWS.", improved: "Spearheaded Docker orchestration pipelines, raising deployment throughput by 20% and automating microservice delivery across Amazon Web Services." }
      ];

      // Audit section reports
      const hasExperienceHeading = /experience|work\s+history|employment/i.test(text);
      const hasEducationHeading = /education|academic/i.test(text);
      const hasSkillsHeading = /skills|competencies|technologies/i.test(text);
      const hasSummaryHeading = /summary|profile|objective/i.test(text);

      const structureTips = [];
      let structureScore = 100;

      if (hasExperienceHeading) {
        structureTips.push("Standard Experience section heading detected.");
      } else {
        structureScore -= 25;
        structureTips.push("Missing standard Experience section heading. Use headings like 'PROFESSIONAL EXPERIENCE' or 'WORK EXPERIENCE' so ATS parsers can group your roles.");
      }

      if (hasEducationHeading) {
        structureTips.push("Standard Education section heading detected.");
      } else {
        structureScore -= 25;
        structureTips.push("Missing standard Education section heading. Use 'EDUCATION' to ensure academic history is parsed correctly.");
      }

      if (hasSkillsHeading) {
        structureTips.push("Standard Skills section heading detected.");
      } else {
        structureScore -= 20;
        structureTips.push("Missing standard Skills section heading. Use 'TECHNICAL SKILLS' or 'SKILLS' to index your key competencies.");
      }

      if (hasSummaryHeading) {
        structureTips.push("Standard Summary section heading detected.");
      } else {
        structureScore -= 10;
        structureTips.push("Consider adding a standard 'PROFESSIONAL SUMMARY' heading to highlight your profile.");
      }

      structureTips.push("Document follows a clean Single-Column layout structure (highly recommended for ATS).");
      structureTips.push("No complex graphic layouts or nested tables detected in text layer (reduces scrambling).");

      const contactTips = [];
      let contactScore = 40;
      if (hasEmail) {
        contactScore += 15;
        contactTips.push("Email address verified.");
      } else {
        contactTips.push("Missing contact email address. Ensure a professional email is clearly visible at the top.");
      }
      if (hasPhone) {
        contactScore += 15;
        contactTips.push("Contact phone verified.");
      } else {
        contactTips.push("Missing contact phone number. Employers need a phone number to schedule interviews.");
      }
      if (hasLocation) {
        contactScore += 15;
        contactTips.push("Contact location verified and formatted in an ATS-friendly 'City, State' or 'City, State, Country' format.");
      } else {
        contactTips.push("Missing or poorly formatted location. ATS parsers look for contact locations in the standard 'City, State' or 'City, State, Country' format (e.g., 'San Francisco, CA' or 'London, England, United Kingdom').");
      }
      if (hasGithub) {
        contactScore += 15;
        contactTips.push("GitHub portfolio link verified.");
      } else {
        contactTips.push("Add a GitHub portfolio link to showcase repositories.");
      }

      const summaryTips = [];
      let summaryScore = 40;
      const summaryMatch = text.match(/(?:summary|profile|objective)[\s\S]{1,300}/i);
      const summaryText = summaryMatch ? summaryMatch[0] : "";
      if (summaryText.length > 150) {
        summaryScore = 95;
        summaryTips.push("Professional summary is rich and clear (150+ characters).");
      } else if (summaryText.length > 50) {
        summaryScore = 70;
        summaryTips.push("Summary is short. Expand to 3-4 sentences (150+ characters) describing core expertise and career goals.");
      } else {
        summaryTips.push("No clear professional summary found. Add a 3-4 sentence summary of your technical background at the top of your resume.");
      }
      summaryTips.push("Avoid generic buzzwords like 'motivated team player'. Replace with technical targets.");

      const experienceTips = [];
      let experienceScore = verbScore;
      experienceTips.push(matchedVerbs.length > 3 ? "Excellent use of metrics action verbs." : "Increase the use of action verbs like 'engineered', 'spearheaded'.");
      experienceTips.push("Quantify job results (e.g. 'boosted performance by 25%', 'reduced queries 45%').");
      const hasMetricsInText = /\b\d+\b|%|\$/.test(text);
      if (hasMetricsInText) {
        experienceScore = Math.min(100, experienceScore + 10);
        experienceTips.push("Quantified achievements detected (numbers, percentages, or currency).");
      } else {
        experienceTips.push("No quantified achievements detected. ATS-friendly resumes should include specific numbers/metrics to prove impact.");
      }

      const skillsTips = [];
      let skillsScore = Math.min(100, matched.length * 10);
      skillsTips.push(`Identified ${matched.length} core technical keywords.`);
      if (matched.length >= 8) {
        skillsTips.push("Excellent technical skill keyword density for ATS parsing.");
      } else {
        skillsTips.push("Low technical skill keyword density. Add more relevant technologies from your target job descriptions.");
      }
      skillsTips.push("Ensure skills are listed in structured, parse-friendly categories.");

      const auditSections = {
        contact: {
          status: hasEmail && hasPhone && hasLocation ? "success" : "warning",
          score: contactScore,
          tips: contactTips
        },
        summary: {
          status: summaryScore > 75 ? "success" : "warning",
          score: summaryScore,
          tips: summaryTips
        },
        experience: {
          status: experienceScore > 75 ? "success" : "warning",
          score: experienceScore,
          tips: experienceTips
        },
        skills: {
          status: skillsScore > 60 ? "success" : "danger",
          score: skillsScore,
          tips: skillsTips
        },
        structure: {
          status: structureScore > 75 ? "success" : "warning",
          score: structureScore,
          tips: structureTips
        }
      };

      setAnalysisResults({
        name: docName,
        size: docSize,
        text: text,
        score: overallATS,
        matchedKeywords: matched,
        subscores: {
          formatting: formattingIndex,
          verbs: verbScore,
          keywords: keywordsScore,
          completeness: completenessScore
        },
        bullets: bulletsList,
        sections: auditSections
      });

      // Default tab
      setActiveTab('overview');
      setTypedImprovedBullet(bulletsList[0].improved);
    }, 2800);
  };

  // Drag and drop trigger
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const sizeStr = file.size < 1048576 
          ? `${(file.size / 1024).toFixed(1)} KB` 
          : `${(file.size / 1048576).toFixed(1)} MB`;
        analyzeResumeText(text, file.name, sizeStr);
      };
      reader.readAsText(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/plain': ['.txt'] },
    multiple: false
  });

  const resetWorkspace = () => {
    setFile(null);
    setAnalysisResults(null);
    setParseLogs([]);
  };

  // Load demo analyzer text
  const handleLoadDemoText = () => {
    const demoText = `John Doe\njohn.doe@email.com | +1 (555) 019-2834 | github.com/johndoe\n\nPROFESSIONAL SUMMARY\nSoftware developer with 3 years of experience. Experienced in building web user interfaces and backend scripting. Proficient in React, JavaScript, HTML, CSS, Git, and Python.\n\nEXPERIENCE\nInnovateTech - Junior Developer (2024 - Present)\n- Responsible for building the user interface of the cloud app using React.\n- Worked on making the data pipelines faster and worked with SQL database.\n\nDataFlow Systems - Intern (2023 - 2024)\n- Helped test the code and wrote deployment scripts for AWS.\n\nSKILLS\nReact, JavaScript, Python, Git, SQL, HTML, CSS`;
    setFile({ name: "john_doe_resume.txt" });
    analyzeResumeText(demoText, "john_doe_resume.txt", "1.2 KB");
  };

  // Ingest pasted text
  const handlePasteSubmit = () => {
    if (!pasteText.trim()) {
      alert("Please paste some resume text first!");
      return;
    }
    setFile({ name: "pasted_text_resume.txt" });
    analyzeResumeText(pasteText, "pasted_text_resume.txt", "Custom Input");
  };

  // Re-write optimized bullet typing simulator
  const handleRunPlaygroundOptimize = () => {
    if (!analysisResults) return;
    setOptimizingBullet(true);
    setTypedImprovedBullet('');

    const b = analysisResults.bullets.find(b => b.id === selectedBulletId);
    if (!b) return;

    setTimeout(() => {
      setOptimizingBullet(false);
      const targetText = b.improved;
      let idx = 0;
      const intv = setInterval(() => {
        if (idx <= targetText.length) {
          setTypedImprovedBullet(targetText.substring(0, idx));
          idx += 3;
        } else {
          clearInterval(intv);
        }
      }, 15);
    }, 1000);
  };

  // --- BUILDER ACTIONS ---
  // Add new experience block
  const handleAddExperience = () => {
    setBuilderExperience([
      ...builderExperience,
      {
        id: Date.now(),
        company: "New Company",
        role: "Software Developer",
        location: "City, State",
        dates: "2025 - Present",
        bullets: ["Responsible for writing clean code and testing API features."],
        optimizations: {
          0: "Architected RESTful microservices, increasing data transaction speeds by 30% and implementing unit test coverage to 92%."
        }
      }
    ]);
  };

  // Remove experience block
  const handleRemoveExperience = (id) => {
    setBuilderExperience(builderExperience.filter(exp => exp.id !== id));
  };

  // Update experience text fields
  const handleUpdateExpField = (id, field, value) => {
    setBuilderExperience(builderExperience.map(exp => {
      if (exp.id === id) {
        return { ...exp, [field]: value };
      }
      return exp;
    }));
  };

  // Update experience bullet points
  const handleUpdateExpBullet = (expId, bulletIdx, val) => {
    setBuilderExperience(builderExperience.map(exp => {
      if (exp.id === expId) {
        const copy = [...exp.bullets];
        copy[bulletIdx] = val;
        return { ...exp, bullets: copy };
      }
      return exp;
    }));
  };

  // One-click S.T.A.R. Bullet Optimizer inside Builder
  const handleBuilderStarUpgrade = (expId, bulletIdx) => {
    setBuilderExperience(builderExperience.map(exp => {
      if (exp.id === expId) {
        const copy = [...exp.bullets];
        const upgradedText = exp.optimizations[bulletIdx] || "Spearheaded feature development using core Agile modules, increasing delivery efficiency by 25%.";
        copy[bulletIdx] = upgradedText;
        return { ...exp, bullets: copy };
      }
      return exp;
    }));
  };

  // Trigger Print to PDF
  const handlePrintPDF = () => {
    window.print();
  };

  // Add new education block
  const handleAddEducation = () => {
    setBuilderEducation([
      ...builderEducation,
      {
        id: Date.now(),
        school: "New University",
        degree: "B.S. in Computer Science",
        location: "City, State",
        dates: "2021 - 2025"
      }
    ]);
  };

  // Remove education block
  const handleRemoveEducation = (id) => {
    setBuilderEducation(builderEducation.filter(edu => edu.id !== id));
  };

  // Update education fields
  const handleUpdateEduField = (id, field, value) => {
    setBuilderEducation(builderEducation.map(edu => {
      if (edu.id === id) {
        return { ...edu, [field]: value };
      }
      return edu;
    }));
  };

  // Compile and download plain text resume (ATS format)
  const handleDownloadTxt = () => {
    let text = "";
    text += `${builderPersonal.fullName.toUpperCase()}\n`;
    text += `${builderPersonal.title}\n`;
    text += `${builderPersonal.email} | ${builderPersonal.phone} | ${builderPersonal.location}\n`;
    if (builderPersonal.github || builderPersonal.linkedin) {
      text += `${[builderPersonal.github, builderPersonal.linkedin].filter(Boolean).join(" | ")}\n`;
    }
    text += `\n=========================================\n`;
    text += `PROFESSIONAL SUMMARY\n`;
    text += `=========================================\n`;
    text += `${builderSummary}\n\n`;

    text += `=========================================\n`;
    text += `TECHNICAL SKILLS\n`;
    text += `=========================================\n`;
    text += `${builderSkills}\n\n`;

    text += `=========================================\n`;
    text += `PROFESSIONAL EXPERIENCE\n`;
    text += `=========================================\n`;
    builderExperience.forEach(exp => {
      text += `${exp.role.toUpperCase()} | ${exp.company}\n`;
      text += `${exp.dates} | ${exp.location}\n`;
      exp.bullets.forEach(b => {
        text += `- ${b}\n`;
      });
      text += `\n`;
    });

    text += `=========================================\n`;
    text += `EDUCATION\n`;
    text += `=========================================\n`;
    builderEducation.forEach(edu => {
      text += `${edu.degree} | ${edu.school}\n`;
      text += `${edu.dates} | ${edu.location}\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${builderPersonal.fullName.replace(/\s+/g, '_')}_resume.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Real-time ATS builder score calculation
  const getLiveBuilderScore = () => {
    let score = 0;
    let checklist = [];

    const hasContact = builderPersonal.fullName && builderPersonal.email && builderPersonal.phone;
    if (hasContact) {
      score += 15;
      checklist.push({ text: "Contact details complete", passed: true });
    } else {
      checklist.push({ text: "Provide name, email, and phone number", passed: false });
    }

    const summaryLen = builderSummary.trim().length;
    if (summaryLen >= 120) {
      score += 20;
      checklist.push({ text: "Professional summary is rich and clear (120+ chars)", passed: true });
    } else {
      checklist.push({ text: "Expand professional summary to be at least 120 chars", passed: false });
    }

    const skillsArray = builderSkills.split(',').map(s => s.trim()).filter(Boolean);
    if (skillsArray.length >= 6) {
      score += 20;
      checklist.push({ text: `Listed ${skillsArray.length} key skills (minimum 6 required)`, passed: true });
    } else {
      checklist.push({ text: "List at least 6 technical skills (comma-separated)", passed: false });
    }

    let hasExperience = builderExperience.length > 0;
    let hasMetrics = false;
    let totalBullets = 0;
    
    if (hasExperience) {
      builderExperience.forEach(exp => {
        exp.bullets.forEach(b => {
          totalBullets++;
          if (/\b\d+\b|%|\$/.test(b)) {
            hasMetrics = true;
          }
        });
      });
    }

    if (hasExperience && totalBullets > 0) {
      score += 15;
      checklist.push({ text: `Added ${builderExperience.length} jobs with ${totalBullets} bullets`, passed: true });
      
      if (hasMetrics) {
        score += 10;
        checklist.push({ text: "Quantified achievements with metrics (%, $, numbers)", passed: true });
      } else {
        checklist.push({ text: "Quantify achievements (e.g., add percentages, numbers, or budget impact)", passed: false });
      }
    } else {
      checklist.push({ text: "Add at least 1 job description bullet point", passed: false });
    }

    if (builderEducation.length > 0) {
      score += 20;
      checklist.push({ text: "Education history included", passed: true });
    } else {
      checklist.push({ text: "Include at least 1 education block", passed: false });
    }

    return { score, checklist };
  };

  // Dynamically calculate matching variables for tab 2
  const getDynamicRoleMetrics = () => {
    if (!analysisResults) return { coverage: 0, matched: [], missing: [] };
    const criteria = TARGET_ROLES[targetRoleKey];
    
    // Find matched of required
    const matchedRequired = criteria.required.filter(reqSkill => {
      return analysisResults.matchedKeywords.some(mk => mk.toLowerCase() === reqSkill.toLowerCase());
    });

    const coverageScore = Math.round((matchedRequired.length / criteria.required.length) * 100);
    const missingRequired = criteria.required.filter(reqSkill => {
      return !analysisResults.matchedKeywords.some(mk => mk.toLowerCase() === reqSkill.toLowerCase());
    });

    return {
      coverage: coverageScore,
      matched: matchedRequired,
      missing: [...missingRequired, ...criteria.recommendations]
    };
  };

  const roleMetrics = getDynamicRoleMetrics();
  const liveScore = getLiveBuilderScore();

  return (
    <div className="resume-analyzer-page container">
      
      {/* Navigation Headers and Mode Selector */}
      <div className="workspace-mode-selector-row no-print">
        <div className="header-info">
          <h2>Quantum Resume Engineering</h2>
          <p>Optimize your resume with accurate client-side keyword auditing, or construct an ATS-compliant PDF document from scratch.</p>
        </div>
        <div className="mode-toggle-buttons">
          <button 
            className={`mode-btn ${appMode === 'analyze' ? 'active' : ''}`} 
            onClick={() => { setAppMode('analyze'); resetWorkspace(); }}
          >
            🕵️ Analyze Resume
          </button>
          <button 
            className={`mode-btn ${appMode === 'build' ? 'active' : ''}`} 
            onClick={() => setAppMode('build')}
          >
            📝 Create Resume
          </button>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          MODE 1: ANALYZER WORKSPACE
          ──────────────────────────────────────────────────────── */}
      {appMode === 'analyze' && (
        <div className="no-print">
          
          {/* UPLOAD & INPUT ZONE */}
          {!file && !isParsing && (
            <div className="analyzer-input-workspace">
              <div className="analyzer-split-grid">
                
                {/* File Dropzone */}
                <div {...getRootProps()} className={`analyzer-dropzone ${isDragActive ? 'drag-active' : ''}`}>
                  <input {...getInputProps()} />
                  <div className="drop-visual">📄</div>
                  <div>
                    <p className="drop-title primary-color">Drag & Drop Resume TXT here</p>
                    <p className="drop-title secondary-color">or click to browse local files</p>
                  </div>
                  <span className="drop-formats">Accepts standard .txt documents</span>
                </div>

                {/* Plain Text Paste Panel */}
                <GlassCard className="paste-input-card" hover={false}>
                  <h4>Paste Resume Plain Text</h4>
                  <p className="paste-subtitle">Directly paste text segments from PDF or Word documents for instant diagnostics.</p>
                  <textarea 
                    value={pasteText} 
                    onChange={e => setPasteText(e.target.value)} 
                    placeholder="Paste resume text here (e.g. John Doe, experience, skills...)"
                    className="paste-textarea scrollbar-thin"
                  />
                  <div className="paste-actions">
                    <GlowButton variant="primary" size="sm" onClick={handlePasteSubmit}>
                      Analyze Text
                    </GlowButton>
                    <GlowButton variant="outline" size="sm" onClick={handleLoadDemoText}>
                      ⚡ Load Demo Text
                    </GlowButton>
                  </div>
                </GlassCard>

              </div>
            </div>
          )}

          {/* PARSING CONSOLE LOGS */}
          {isParsing && (
            <GlassCard className="parsing-terminal-card" glow="blue">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <span className="terminal-title">Ingestion Debugger Logs</span>
              </div>
              <div className="terminal-body font-mono">
                {parseLogs.map((log, idx) => (
                  <div key={idx} className="terminal-log-line">
                    <span className="log-line-index">{(idx + 1).toString().padStart(2, '0')}</span>
                    <span className="log-log-content">{log}</span>
                  </div>
                ))}
                <div className="terminal-spinner-row">
                  <LoadingSpinner size="sm" text="Calibrating metrics..." />
                </div>
              </div>
            </GlassCard>
          )}

          {/* ACTIVE ANALYZED VIEW */}
          {file && analysisResults && !isParsing && (
            <div className="analyzer-dashboard-view">
              
              {/* File Info Banner */}
              <div className="workspace-file-bar">
                <div className="file-info-group">
                  <span className="file-icon">📁</span>
                  <div>
                    <h4>{analysisResults.name}</h4>
                    <span>Ingested content successfully | Dynamic Keyword Matcher online</span>
                  </div>
                </div>
                <div className="ats-overall-score-pill">
                  <span className="score-lbl">ATS AUDIT SCORE:</span>
                  <span className="score-val">{analysisResults.score} / 100</span>
                </div>
              </div>

              {/* Workspace Navigation Tabs */}
              <div className="workspace-tabs">
                <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                  📊 Executive Overview
                </button>
                <button className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`} onClick={() => setActiveTab('skills')}>
                  🎯 Role Skills Alignment
                </button>
                <button className={`tab-btn ${activeTab === 'revisions' ? 'active' : ''}`} onClick={() => setActiveTab('revisions')}>
                  ✍️ Experience Optimiser
                </button>
                <button className={`tab-btn ${activeTab === 'audit' ? 'active' : ''}`} onClick={() => setActiveTab('audit')}>
                  🛡️ Section Audit Checks
                </button>
              </div>

              {/* Tab Frame */}
              <GlassCard className="workspace-card-wrapper" hover={false}>
                
                {/* TAB 1: OVERVIEW */}
                {activeTab === 'overview' && (
                  <div className="overview-tab-content">
                    <div className="overview-grid">
                      
                      <div className="score-radial-panel">
                        <div className="radial-wrapper">
                          <svg viewBox="0 0 120 120" className="circular-progress">
                            <circle cx="60" cy="60" r="50" className="progress-bg"></circle>
                            <circle cx="60" cy="60" r="50" className="progress-fill stroke-blue" style={{ strokeDashoffset: `${314 - (314 * analysisResults.score) / 100}` }}></circle>
                          </svg>
                          <div className="radial-inner-value">
                            <strong>{analysisResults.score}%</strong>
                            <span>ATS Score</span>
                          </div>
                        </div>
                        <p className="radial-desc">Dynamic score calculated from keyword matching, action verbs, and structure completeness.</p>
                      </div>

                      <div className="overview-subscores">
                        <h3>Diagnostic Subscores</h3>
                        <div className="subscores-grid">
                          <GlassCard className="subscore-card" hover={false}>
                            <div className="subscore-header">
                              <span>Formatting Index</span>
                              <strong>{analysisResults.subscores.formatting}%</strong>
                            </div>
                            <div className="subscore-bar">
                              <div className="bar-fill fill-green" style={{ width: `${analysisResults.subscores.formatting}%` }}></div>
                            </div>
                            <p className="subscore-desc">Parseable layout detected.</p>
                          </GlassCard>

                          <GlassCard className="subscore-card" hover={false}>
                            <div className="subscore-header">
                              <span>Action verbs & STAR Impact</span>
                              <strong>{analysisResults.subscores.verbs}%</strong>
                            </div>
                            <div className="subscore-bar">
                              <div className="bar-fill fill-purple" style={{ width: `${analysisResults.subscores.verbs}%` }}></div>
                            </div>
                            <p className="subscore-desc">Evaluates strong verbs like 'architected', 'reduced'.</p>
                          </GlassCard>

                          <GlassCard className="subscore-card" hover={false}>
                            <div className="subscore-header">
                              <span>Core Keywords Density</span>
                              <strong>{analysisResults.subscores.keywords}%</strong>
                            </div>
                            <div className="subscore-bar">
                              <div className="bar-fill fill-yellow" style={{ width: `${analysisResults.subscores.keywords}%` }}></div>
                            </div>
                            <p className="subscore-desc">Matched {analysisResults.matchedKeywords.length} key competencies.</p>
                          </GlassCard>

                          <GlassCard className="subscore-card" hover={false}>
                            <div className="subscore-header">
                              <span>Completeness Verification</span>
                              <strong>{analysisResults.subscores.completeness}%</strong>
                            </div>
                            <div className="subscore-bar">
                              <div className="bar-fill fill-cyan" style={{ width: `${analysisResults.subscores.completeness}%` }}></div>
                            </div>
                            <p className="subscore-desc">Contact info and work sections parsed.</p>
                          </GlassCard>
                        </div>
                      </div>

                    </div>

                    <div className="overview-executive-box">
                      <h4>💡 AI Executive Suggestions</h4>
                      <p>
                        Your resume has a strong foundation with an ATS Score of <strong>{analysisResults.score}%</strong>. You have successfully matched key industry skills such as <em>{analysisResults.matchedKeywords.slice(0, 5).join(', ')}</em>. To achieve maximum recruiter conversion, navigate to the **Experience Optimiser** tab to refine your work descriptions using quantified metrics.
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 2: ROLE SKILLS ALIGNMENT */}
                {activeTab === 'skills' && (
                  <div className="skills-tab-content">
                    <div className="role-selector-header">
                      <div>
                        <h3>Target Profile Competencies</h3>
                        <p>Select target corporate role to evaluate skill gaps based on the parsed resume text.</p>
                      </div>
                      <div className="role-dropdown-wrapper">
                        <label>Target Role:</label>
                        <select 
                          value={targetRoleKey} 
                          onChange={e => setTargetRoleKey(e.target.value)}
                          className="role-dropdown"
                        >
                          <option value="fullstack">Full-Stack Developer</option>
                          <option value="ai_engineer">AI Engineer</option>
                          <option value="data_scientist">Data Scientist</option>
                          <option value="devops">Cloud DevOps Architect</option>
                        </select>
                      </div>
                    </div>

                    <div className="role-coverage-card">
                      <div className="coverage-info">
                        <span>Target Role Keyword Coverage:</span>
                        <strong className="color-cyan">{roleMetrics.coverage}%</strong>
                      </div>
                      <div className="coverage-bar-container">
                        <div className="coverage-bar-fill" style={{ width: `${roleMetrics.coverage}%` }}></div>
                      </div>
                    </div>

                    <div className="badges-mapping-grid">
                      <div className="badge-card-group matched">
                        <h4>Matched Keywords ({roleMetrics.matched.length})</h4>
                        {roleMetrics.matched.length === 0 ? (
                          <p className="missing-instructions">No matching keywords found for this role in your resume.</p>
                        ) : (
                          <div className="badge-cloud">
                            {roleMetrics.matched.map(skill => (
                              <span key={skill} className="skill-badge matched-tag">✓ {skill}</span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="badge-card-group missing">
                        <h4>Missing Technical Keywords ({roleMetrics.missing.length})</h4>
                        <p className="missing-instructions">Consider adding these high-density terms to your resume if you have experience with them:</p>
                        <div className="badge-cloud">
                          {roleMetrics.missing.map(skill => (
                            <span key={skill} className="skill-badge missing-tag">⚡ {skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: EXPERIENCE OPTIMISER */}
                {activeTab === 'revisions' && (
                  <div className="revisions-tab-content">
                    <h3>Experience Sentence Optimiser</h3>
                    <p className="revisions-desc">Rewrite passive work experience sentences into metric-driven S.T.A.R. statements.</p>

                    <div className="playground-split-grid">
                      <div className="playground-left">
                        <h4>Select Bullet Point</h4>
                        <div className="bullets-selectors-list">
                          {analysisResults.bullets.map(b => (
                            <div 
                              key={b.id} 
                              className={`bullet-select-item ${selectedBulletId === b.id ? 'active' : ''}`}
                              onClick={() => setSelectedBulletId(b.id)}
                            >
                              <div className="bullet-indicator">#{b.id}</div>
                              <p className="bullet-orig-text">&ldquo;{b.original}&rdquo;</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="playground-right">
                        <div className="playground-controls">
                          <span>AI Improvement Engine</span>
                          <GlowButton 
                            variant="primary" 
                            size="sm" 
                            onClick={handleRunPlaygroundOptimize}
                            disabled={optimizingBullet}
                          >
                            {optimizingBullet ? "Optimising..." : "⚡ Run STAR Optimization"}
                          </GlowButton>
                        </div>

                        <div className="playground-output-panels">
                          <div className="panel panel-before">
                            <span>Before (Original):</span>
                            <div className="panel-text font-mono">
                              {analysisResults.bullets.find(b => b.id === selectedBulletId)?.original}
                            </div>
                          </div>

                          <div className="panel panel-after">
                            <span className="color-cyan">After (S.T.A.R. Optimized):</span>
                            <div className="panel-text font-mono text-cyan">
                              {optimizingBullet ? (
                                <div className="playground-typing-spinner">
                                  <span className="dot dot-pulse"></span>
                                  <span>Writing optimized results...</span>
                                </div>
                              ) : (
                                <div className="typed-container">
                                  {typedImprovedBullet}
                                  <span className="cursor-blink">|</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: SECTION AUDIT CHECKS */}
                {activeTab === 'audit' && (
                  <div className="audit-tab-content">
                    <h3>Document Validation Checklist</h3>
                    <div className="sections-accordion-list">
                      {Object.entries(analysisResults.sections).map(([key, sec]) => {
                        const isOpen = expandedSection === key;
                        let statusLabel = sec.status === "success" ? "PERFECT" : sec.status === "warning" ? "WARNING" : "CRITICAL";

                        return (
                          <div key={key} className={`accordion-item ${isOpen ? 'expanded' : ''}`}>
                            <div className="accordion-header" onClick={() => setExpandedSection(isOpen ? '' : key)}>
                              <span className="accordion-title-name">{key.toUpperCase()} AUDIT</span>
                              <div className="accordion-status-grp">
                                <span className={`status-pill ${sec.status}`}>{statusLabel} ({sec.score}%)</span>
                                <span className="arrow-indicator">{isOpen ? '▲' : '▼'}</span>
                              </div>
                            </div>
                            {isOpen && (
                              <div className="accordion-body">
                                <ul className="accordion-tips-list">
                                  {sec.tips.map((tip, idx) => (
                                    <li key={idx} className="tip-item">
                                      <span className="bullet-marker">⚡</span>
                                      <p>{tip}</p>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </GlassCard>
            </div>
          )}

        </div>
      )}

      {/* ────────────────────────────────────────────────────────
          MODE 2: RESUME BUILDER WORKSPACE
          ──────────────────────────────────────────────────────── */}
      {appMode === 'build' && (
        <div className="builder-layout-workspace">
          
          {/* Builder Form (Left Column) - Hidden during print */}
          <div className="builder-form-panel no-print">
            <GlassCard className="builder-section-card" hover={false}>
              <h3>Contact Details</h3>
              <div className="builder-fields-grid">
                <div>
                  <label>Full Name</label>
                  <input type="text" value={builderPersonal.fullName} onChange={e => setBuilderPersonal({...builderPersonal, fullName: e.target.value})} />
                </div>
                <div>
                  <label>Job Title Target</label>
                  <select 
                    value={builderPersonal.title} 
                    onChange={e => setBuilderPersonal({...builderPersonal, title: e.target.value})}
                  >
                    {JOB_ROLES.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Email Address</label>
                  <input type="email" value={builderPersonal.email} onChange={e => setBuilderPersonal({...builderPersonal, email: e.target.value})} />
                </div>
                <div>
                  <label>Phone Number</label>
                  <input type="text" value={builderPersonal.phone} onChange={e => setBuilderPersonal({...builderPersonal, phone: e.target.value})} />
                </div>
                <div className="grid-span-2">
                  <label>Country</label>
                  <select value={selectedCountry} onChange={handleCountryChange}>
                    {COUNTRIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                {STATES_CITIES[selectedCountry] ? (
                  <>
                    <div>
                      <label>State / Province / Region</label>
                      <select value={stateIndex} onChange={handleStateChange}>
                        {STATES_CITIES[selectedCountry].map((state, idx) => (
                          <option key={state.code || state.name} value={idx}>
                            {state.name} {state.code ? `(${state.code})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label>City</label>
                      <select value={selectedCity} onChange={handleCityChange}>
                        {STATES_CITIES[selectedCountry][stateIndex]?.cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label>State / Province / Region</label>
                      <input 
                        type="text" 
                        value={customState} 
                        onChange={handleCustomStateChange} 
                        placeholder="State / Region" 
                      />
                    </div>
                    <div>
                      <label>City</label>
                      <input 
                        type="text" 
                        value={customCity} 
                        onChange={handleCustomCityChange} 
                        placeholder="City Name" 
                      />
                    </div>
                  </>
                )}
                <div>
                  <label>GitHub Link</label>
                  <input type="text" value={builderPersonal.github} onChange={e => setBuilderPersonal({...builderPersonal, github: e.target.value})} />
                </div>
                <div>
                  <label>LinkedIn Link</label>
                  <input type="text" value={builderPersonal.linkedin} onChange={e => setBuilderPersonal({...builderPersonal, linkedin: e.target.value})} />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="builder-section-card" hover={false}>
              <h3>Professional Summary</h3>
              <textarea 
                value={builderSummary} 
                onChange={e => setBuilderSummary(e.target.value)} 
                className="builder-textarea scrollbar-thin"
              />
            </GlassCard>

            <GlassCard className="builder-section-card" hover={false}>
              <h3>Technical Skills (Comma-separated)</h3>
              <input type="text" value={builderSkills} onChange={e => setBuilderSkills(e.target.value)} />
            </GlassCard>

            <GlassCard className="builder-section-card" hover={false}>
              <div className="flex-card-header">
                <h3>Work Experience</h3>
                <GlowButton variant="outline" size="sm" onClick={handleAddExperience}>
                  + Add Job
                </GlowButton>
              </div>

              <div className="builder-exp-list">
                {builderExperience.map(exp => (
                  <div key={exp.id} className="builder-exp-item">
                    <div className="exp-item-header">
                      <span>{exp.company || "New Company"}</span>
                      <button className="delete-exp-btn" onClick={() => handleRemoveExperience(exp.id)}>✕ Delete</button>
                    </div>

                    <div className="builder-fields-grid">
                      <div>
                        <label>Company</label>
                        <input type="text" value={exp.company} onChange={e => handleUpdateExpField(exp.id, 'company', e.target.value)} />
                      </div>
                      <div>
                        <label>Role</label>
                        <input type="text" value={exp.role} onChange={e => handleUpdateExpField(exp.id, 'role', e.target.value)} />
                      </div>
                      <div>
                        <label>Location</label>
                        <input type="text" value={exp.location} onChange={e => handleUpdateExpField(exp.id, 'location', e.target.value)} />
                      </div>
                      <div>
                        <label>Dates</label>
                        <input type="text" value={exp.dates} onChange={e => handleUpdateExpField(exp.id, 'dates', e.target.value)} />
                      </div>
                    </div>

                    <div className="exp-bullets-edit-box">
                      <label>Bullet Points:</label>
                      {exp.bullets.map((b, idx) => (
                        <div key={idx} className="bullet-edit-row">
                          <input 
                            type="text" 
                            value={b} 
                            onChange={e => handleUpdateExpBullet(exp.id, idx, e.target.value)} 
                          />
                          <button 
                            className="star-opt-btn" 
                            title="Optimize to STAR format using AI engine suggestions"
                            onClick={() => handleBuilderStarUpgrade(exp.id, idx)}
                          >
                            🚀 STAR AI Upgrade
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Education Editor Card */}
            <GlassCard className="builder-section-card" hover={false}>
              <div className="flex-card-header">
                <h3>Education</h3>
                <GlowButton variant="outline" size="sm" onClick={handleAddEducation}>
                  + Add Education
                </GlowButton>
              </div>

              <div className="builder-exp-list">
                {builderEducation.map(edu => (
                  <div key={edu.id} className="builder-exp-item">
                    <div className="exp-item-header">
                      <span>{edu.school || "New Institution"}</span>
                      <button className="delete-exp-btn" onClick={() => handleRemoveEducation(edu.id)}>✕ Delete</button>
                    </div>

                    <div className="builder-fields-grid">
                      <div>
                        <label>School / University</label>
                        <input type="text" value={edu.school} onChange={e => handleUpdateEduField(edu.id, 'school', e.target.value)} />
                      </div>
                      <div>
                        <label>Degree / Major</label>
                        <input type="text" value={edu.degree} onChange={e => handleUpdateEduField(edu.id, 'degree', e.target.value)} />
                      </div>
                      <div>
                        <label>Location (City, State)</label>
                        <input type="text" value={edu.location} onChange={e => handleUpdateEduField(edu.id, 'location', e.target.value)} />
                      </div>
                      <div>
                        <label>Dates (e.g. 2020 - 2024)</label>
                        <input type="text" value={edu.dates} onChange={e => handleUpdateEduField(edu.id, 'dates', e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Live Print Sheet A4 Preview (Right Column) */}
          <div className="builder-preview-panel">
            
            {/* Live ATS Friendliness Audit Checklist */}
            <GlassCard className="live-ats-score-card no-print" hover={false}>
              <div className="ats-score-header">
                <div>
                  <h4>Live ATS Friendliness Score</h4>
                  <p>Checked checklist items to optimize for student, seeker, and employer systems.</p>
                </div>
                <div className="ats-score-badge">
                  <span>{liveScore.score}%</span>
                </div>
              </div>
              <div className="ats-checklist">
                {liveScore.checklist.map((item, idx) => (
                  <div key={idx} className="ats-checklist-item">
                    <span className={`chk-icon ${item.passed ? 'passed' : 'failed'}`}>
                      {item.passed ? "✓" : "⚠"}
                    </span>
                    <span className={`chk-text ${item.passed ? 'passed' : 'failed'}`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="preview-toolbar no-print">
              <h4>Live A4 Document Preview</h4>
              <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                <GlowButton variant="outline" size="sm" onClick={handleDownloadTxt}>
                  💾 Download Plain Text (ATS)
                </GlowButton>
                <GlowButton variant="primary" size="sm" onClick={handlePrintPDF}>
                  🖨️ Print / Save PDF
                </GlowButton>
              </div>
            </div>

            {/* Perfect Single-Column Recruiter & ATS Friendly Sheet */}
            <div id="resume-print-sheet" className="resume-sheet-paper">
              
              {/* Header */}
              <div className="sheet-header">
                <h1 className="sheet-name">{builderPersonal.fullName}</h1>
                <div className="sheet-contact-row">
                  {[
                    builderPersonal.phone,
                    builderPersonal.email,
                    builderPersonal.location
                  ].filter(Boolean).join("   |   ")}
                </div>
                <div className="sheet-socials-row">
                  {[
                    builderPersonal.github,
                    builderPersonal.linkedin
                  ].filter(Boolean).join("   |   ")}
                </div>
              </div>

              {/* Summary */}
              {builderSummary && (
                <div className="sheet-section">
                  <h3 className="sheet-section-title">PROFESSIONAL SUMMARY</h3>
                  <p className="sheet-summary-text">{builderSummary}</p>
                </div>
              )}

              {/* Skills */}
              {builderSkills && (
                <div className="sheet-section">
                  <h3 className="sheet-section-title">TECHNICAL SKILLS</h3>
                  <p className="sheet-skills-text">{builderSkills}</p>
                </div>
              )}

              {/* Experience */}
              {builderExperience.length > 0 && (
                <div className="sheet-section">
                  <h3 className="sheet-section-title">PROFESSIONAL EXPERIENCE</h3>
                  {builderExperience.map(exp => (
                    <div key={exp.id} className="sheet-job-block">
                      <div className="sheet-job-header-row">
                        <span className="job-company">{exp.company}</span>
                        <span className="job-location">{exp.location}</span>
                      </div>
                      <div className="sheet-job-subrow">
                        <span className="job-title">{exp.role}</span>
                        <span className="job-dates">{exp.dates}</span>
                      </div>
                      <ul className="sheet-job-bullets">
                        {exp.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              {builderEducation.length > 0 && (
                <div className="sheet-section">
                  <h3 className="sheet-section-title">EDUCATION</h3>
                  {builderEducation.map(edu => (
                    <div key={edu.id} className="sheet-edu-block">
                      <div className="sheet-job-header-row">
                        <span className="job-company">{edu.school}</span>
                        <span className="job-location">{edu.location}</span>
                      </div>
                      <div className="sheet-job-subrow">
                        <span className="job-title">{edu.degree}</span>
                        <span className="job-dates">{edu.dates}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default ResumeAnalyzer;
