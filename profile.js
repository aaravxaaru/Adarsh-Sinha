const DEFAULT_PROFILE = {
  name: "Adarsh Sinha",
  email: "adarshsiinha@gmail.com",
  photo: "",
  phone: "+918809497526",
  socials: {LinkedIn:"https://www.linkedin.com/in/adarsh-siinhaa/",Instagram:"https://www.instagram.com/adarsh_siinha/",WhatsApp:"https://wa.me/918809497526",GitHub:"",YouTube:""},
  education: [
    {title:"Master of Arts in English Literature",institution:"Magadh University, Bodh Gaya",status:"Pursuing"},
    {title:"Bachelor of Arts in English Literature",institution:"Magadh University, Bodh Gaya",status:"Completed · 2025"},
    {title:"UGC NET / JRF",institution:"Independent preparation",status:"Preparing"}
  ],
  skills: [
    {category:"Academic",items:[["Literary Analysis","Academic focus"],["Critical Thinking","Academic focus"],["Academic Writing","Developing"],["Research","Developing"],["Interpretation","Academic focus"]]},
    {category:"Technical",items:[["HTML","Learning"],["CSS","Learning"],["Python","Learning"],["Microsoft Office","Basic"]]},
    {category:"Professional",items:[["Communication","Developing"],["Content Creation","Developing"],["Presentation","Basic"],["Teaching","Interest"],["Documentation","Developing"]]},
    {category:"Languages",items:[["Hindi",""],["English",""],["Spanish","Learning"]]}
  ],
  projects:[
    {title:"English Literature Research",status:"Planned / to document",description:"Exploring literary texts, critical traditions and research questions.",link:""},
    {title:"UGC NET Study Resources",status:"Planned / to document",description:"Study resources and revision material for English Literature.",link:""},
    {title:"Educational Content Creation",status:"Planned / to document",description:"Ideas for communicating academic concepts to a wider audience.",link:""},
    {title:"Government Awareness Content",status:"Planned / to document",description:"Clear, accessible information about public services and opportunities.",link:""},
    {title:"Personal Website Development",status:"Live portfolio",description:"This personal and academic portfolio, showcasing my interests and aspirations.",link:"./"},
    {title:"Academic Notes and Documentation",status:"Planned / to document",description:"Organising reading notes, concepts and academic material for future reference.",link:""}
  ]
};
const PROFILE_KEY="adarsh-profile-local-preview-v5";
function getProfile(){if(!new URLSearchParams(location.search).has("preview"))return structuredClone(DEFAULT_PROFILE);try{const local=JSON.parse(localStorage.getItem(PROFILE_KEY));return local||structuredClone(DEFAULT_PROFILE)}catch{return structuredClone(DEFAULT_PROFILE)}}
