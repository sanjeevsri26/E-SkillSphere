export const signUpFormControls =[
    {
        name : 'userName',
        label : 'User Name',
        placeholder : 'Enter your user name',
        type : 'text',
        componentType : 'input',
    },
     {
        name : 'userEmail',
        label : 'User Email',
        placeholder : 'Enter your user email',
        type : 'email',
        componentType : 'input'
    },
     {
        name : 'password',
        label : 'User Password',
        placeholder : 'Enter your user password',
        type : 'password',
        componentType : 'input'
    }
];


export const signInFormControls =[
     {
        name : 'userEmail',
        label : 'User Email',
        placeholder : 'Enter your user email',
        type : 'email',
        componentType : 'input'
    },
     {
        name : 'password',
        label : 'User Password',
        placeholder : 'Enter your user password',
        type : 'password',
        componentType : 'input'
    }
];

export const initialSignInFormData = {
    userEmail: "",
    password: "",
}

export const initialSignUpFormData = {
    userName: "",
    userEmail: "",
    password: "",
}

export const languageOptions = [
  { id: "english", label: "English" },
 
];

export const courseLevelOptions = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
];

export const courseCategories = [
  { id: "web-development", label: "Web Development" },
  { id: "backend-development", label: "Backend Development" },
  { id: "data-science", label: "Data Science" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "artificial-intelligence", label: "Artificial Intelligence" },
  { id: "cloud-computing", label: "Cloud Computing" },
  { id: "cyber-security", label: "Cyber Security" },
  { id: "mobile-development", label: "Mobile Development" },
  { id: "game-development", label: "Game Development" },
  { id: "software-engineering", label: "Software Engineering" },
];

export const courseLandingPageFormControls = [
  {
    name: "title",
    label: "Title",
    componentType: "input",
    type: "text",
    placeholder: "Enter course title",
  },
  {
    name: "category",
    label: "Category",
    componentType: "select",
    placeholder: "Select Category",
    options: courseCategories,
  },
  {
    name: "level",
    label: "Level",
    componentType: "select",
    placeholder: "Select Level",
    options: courseLevelOptions,
  },
  {
    name: "primaryLanguage",
    label: "Primary Language",
    componentType: "select",
    placeholder: "Select Language",
    options: languageOptions,
  },
  {
    name: "subtitle",
    label: "Subtitle",
    componentType: "input",
    type: "text",
    placeholder: "Enter course subtitle",
  },
  {
    name: "description",
    label: "Description",
    componentType: "textarea",
    type: "text",
    placeholder: "Enter course description",
  },
  {
    name: "pricing",
    label: "Pricing",
    componentType: "input",
    type: "number",
    placeholder: "Enter course pricing",
  },
  {
    name: "objectives",
    label: "Objectives",
    componentType: "textarea",
    type: "text",
    placeholder: "Enter course objectives",
  },
  {
    name: "welcomeMessage",
    label: "Welcome Message",
    componentType: "textarea",
    placeholder: "Welcome message for students",
  },
];


export const courseLandingInitialFormData = {
  title: "",
  category: "",
  level: "",
  primaryLanguage: "",
  subtitle: "",
  description: "",
  pricing: "",
  objectives: "",
  welcomeMessage: "",
  image: "",
};




export const courseCurriculumInitialFormData = [
  {
    title: "",
    videoUrl: "",
    freePreview: false,
    public_id: "",
  },

];

export const sortOptions = [
  { id: "price-lowtohigh", label: "Price: Low to High" },
  { id: "price-hightolow", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const filterOptions = {
  category: courseCategories,
  level: courseLevelOptions,
  primaryLanguage: languageOptions,
};








export const notesCategories = [
  { id: "programming", label: "Programming" },
  { id: "frontend", label: "Frontend Development" },
  { id: "backend", label: "Backend Development" },
  { id: "database", label: "Database" },
  { id: "devops", label: "DevOps" },
  { id: "data-structures", label: "Data Structures" },
  { id: "algorithms", label: "Algorithms" },
  { id: "system-design", label: "System Design" },
  { id: "interview-prep", label: "Interview Preparation" },
  { id: "general", label: "General Notes" },
];



export const notesFormControls = [
  {
    name: "title",
    label: "Title",
    placeholder: "Enter note title",
    type: "text",
    componentType: "input",
  },
  {
    name: "category",
    label: "Category",
    placeholder: "Select note category",
    componentType: "select",
    options: notesCategories,
  },
  {
    name: "description",
    label: "Description",
    placeholder: "Enter note description",
    type: "text",
    componentType: "textarea",
  },

];





export const quizCategories = [
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "javascript", label: "JavaScript" },
  { id: "react", label: "React JS" },
  { id: "node", label: "Node.js" },
  { id: "express", label: "Express.js" },

  { id: "java", label: "Java" },
  { id: "python", label: "Python" },
  { id: "c", label: "C" },
  { id: "cpp", label: "C++" },

  { id: "mongodb", label: "MongoDB" },
  { id: "mysql", label: "MySQL" },

  { id: "aptitude", label: "Aptitude" },
  { id: "reasoning", label: "Reasoning" },
  { id: "general", label: "General Knowledge" },
];






export const quizFormControls = [
  {
    name: "question",
    label: "Question",
    placeholder: "Enter question",
    componentType: "textarea",
  },
  {
    name: "title",
    label: "Quiz Title",
    placeholder: "Enter quiz title",
    componentType: "input",
    type: "text",
  },
  {
    name: "category",
    label: "Category",
    componentType: "select",
    placeholder: "select category",
    options: quizCategories,
  },

  {
    name: "option1",
    label: "Option 1",
    placeholder: "Enter option 1",
    type: "text",
    componentType: "input",
  },
  {
    name: "option2",
    label: "Option 2",
    placeholder: "Enter option 2",
    type: "text",
    componentType: "input",
  },
  {
    name: "option3",
    label: "Option 3",
    placeholder: "Enter option 3",
    type: "text",
    componentType: "input",
  },
  {
    name: "option4",
    label: "Option 4",
    placeholder: "Enter option 4",
    type: "text",
    componentType: "input",
  },
  {
    name: "correctAnswer",
    label: "Correct Answer",
    componentType: "select",
    placeholder: "Select correct answer",
    options: [
      { id: "1", label: "Option 1" },
      { id: "2", label: "Option 2" },
      { id: "3", label: "Option 3" },
      { id: "4", label: "Option 4" },
    ],
  },
];
