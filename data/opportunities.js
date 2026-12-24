/*
  HAYBRIDGE CAREERS — OPPORTUNITIES LIST
  ======================================
  This is the only file you need to edit to add, change or remove opportunities.
  Copy one of the { ... } blocks below, paste it at the top of the list, and change the details.
  Keep the commas between blocks. Dates are written YYYY-MM-DD.

  section   : "jobs", "apprenticeships", "college" or "university"
              (jobs and apprenticeships share one tab; open days go under "college" or "university"
               with a type such as "Open day", "Open evening" or "Campus tour")
  type      : a short label, e.g. "Taster day", "Campus tour", "Webinar", "Vacancy", "Open evening"
  audience  : any of "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13", "Parents", "Staff"
  date      : the event date, or for a vacancy the closing date (leave "" if there isn't one)
  endDate   : optional, for things that run over several dates
  closes    : optional booking / application deadline
  dateIs    : optional; write "closes" when "date" is an application deadline rather than an event day
  link      : the booking or information page

  Anything whose date (or endDate) has passed moves to "Past" automatically.
*/

window.OPPORTUNITIES = [
  {
    section: "apprenticeships",
    title: "Mazak Apprenticeship Open Evening",
    provider: "Yamazaki Mazak UK",
    type: "Open evening",
    audience: ["Year 11", "Year 12", "Year 13", "Parents"],
    date: "2027-01-28",
    time: "17:00–20:00 (starts promptly at 17:00)",
    location: "Yamazaki Mazak, Badgeworth Drive, Worcester WR4 9NF",
    summary: "Find out about engineering and manufacturing apprenticeships at Mazak's machine tool factory in Worcester. The evening includes a presentation and a factory tour, and you can bring a parent, guardian or friend. Register your attendance using the online form, or email applyforapprenticeship@mazak.co.uk.",
    link: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=ZJClJ_PIeky7sgDBXSk-EnU9a5b8VNVFrDybHcnMSTxUQlo1WVZXNzdNMDZJSU4zSFFRWFdJNENDMS4u",
    added: "2026-12-24"
  },
  {
    section: "apprenticeships",
    title: "QinetiQ degree apprenticeships, starting September 2027",
    provider: "QinetiQ",
    type: "Degree apprenticeship",
    audience: ["Year 13"],
    date: "2027-01-29",
    dateIs: "closes",
    time: "Apply by 29 January 2027",
    location: "Malvern (three degree-level roles) and other QinetiQ sites across the UK",
    summary: "Degree-level apprenticeships in technology, including software engineering and cyber security, with some level 3 roles at other sites too. A great alternative to university for students interested in tech. On the QinetiQ careers site, choose Job Categories > Early Careers, then filter by Apprentices under Job Classification.",
    link: "https://careers.qinetiq.com/",
    added: "2026-12-21"
  },
  {
    section: "university",
    title: "UniFest 2027: free university summer schools",
    provider: "Aimhigher West Midlands",
    type: "Summer school",
    audience: ["Year 10", "Parents"],
    date: "2027-03-12",
    dateIs: "closes",
    time: "Apply by 12 March 2027 · summer schools run in June and July 2027",
    location: "Aston, Birmingham City, Worcester, University College Birmingham or Birmingham",
    summary: "Free summer schools for eligible Year 10 students, aimed at those less likely to consider university. Choose from STEM and Healthcare (Aston), Computing, Coding and Cybersecurity (Birmingham City), Crime Scene to Courtroom (Worcester), Apprenticeships and Vocational Pathways (University College Birmingham) or Your Future, Your Choice (University of Birmingham). Apply online with a parent or carer, and let the careers lead know you've applied. Places are limited, and there's an assembly about it in February.",
    link: "https://aimhigherwm.ac.uk/unifest/",
    added: "2026-12-19"
  },
  {
    section: "apprenticeships",
    title: "BBC apprenticeships, starting September 2027",
    provider: "BBC",
    type: "Apprenticeship",
    audience: ["Year 13"],
    date: "2026-11-24",
    dateIs: "closes",
    time: "Applications opened 3 November and closed 24 November 2026",
    location: "Locations across the UK, including Wood Norton near Evesham",
    summary: "Paid apprenticeships from level 2 to degree level in journalism, production, business, digital, data and technology, and engineering and operations. You must be 18 by the September start. Applications were open for only three weeks, so for next year sign up for the BBC's early careers alerts in the summer and apply as soon as schemes open.",
    link: "https://careers.bbc.co.uk",
    added: "2026-12-19"
  },
  {
    section: "university",
    title: "Campus tours at Aston University",
    provider: "Aston University",
    type: "Campus tour",
    audience: ["Year 12", "Year 13", "Parents"],
    date: "2027-01-07",
    time: "11:00–15:00",
    location: "Aston University, Birmingham B4 7ET",
    summary: "In-person tours led by current student ambassadors, ahead of the UCAS deadline. See the accommodation, lecture spaces and social areas, and ask questions about studying at Aston and living in Birmingham.",
    link: "https://www.aston.ac.uk/open-days/campus-tours",
    added: "2026-12-19"
  },
  {
    section: "university",
    title: "Admissions and HE Guidance Conference (32nd annual)",
    provider: "Aston University",
    type: "Staff CPD",
    audience: ["Staff"],
    date: "2027-01-22",
    time: "09:30–15:00",
    location: "Aston University, Birmingham",
    summary: "Free conference for staff who support post-16 students with their next steps. Speakers include UCAS, the Student Loans Company, the University of Oxford, HSBC UK and The Careers & Enterprise Company.",
    link: "https://app.geckoform.com/public/#/modern/21FO00qztjljr7004p2m6fxs7f",
    added: "2026-12-19"
  },
  {
    section: "university",
    title: "Student Finance Made Easy! (webinar)",
    provider: "Aston University",
    type: "Webinar",
    audience: ["Year 12", "Year 13", "Parents"],
    date: "2027-02-10",
    endDate: "2027-03-10",
    time: "17:00–18:00 on Wed 10 Feb or Wed 10 Mar",
    location: "Online",
    summary: "How to apply for student finance, what support is available, and practical tips on budgeting and managing money at university, with time for questions.",
    link: "https://app.geckoform.com/public/#/modern/21FO00qztor90f00aako2hi4zu?field448=Website%20form&field447=Enquirer&level_of_study=Undergraduate",
    added: "2026-12-19"
  },
  {
    section: "university",
    title: "Civil and Chemical Engineering taster event",
    provider: "Aston University",
    type: "Taster day",
    audience: ["Year 12", "Year 13"],
    date: "2027-03-17",
    time: "12:45–15:40",
    location: "Aston University, Birmingham",
    summary: "For students interested in sustainability and engineering. Hands-on civil and chemical engineering workshops tackling real-world problems, plus a tour of Aston's specialist engineering labs.",
    link: "https://app.geckoform.com/public/#/modern/21FO00qztk9sc80093wq0q6cy5?field447=Enquirer&field448=Website%20form&level_of_study=Undergraduate",
    added: "2026-12-19"
  },
  {
    section: "university",
    title: "Bioscience in Action, with Thermo Fisher Scientific",
    provider: "Aston University",
    type: "Industry insight day",
    audience: ["Year 12"],
    date: "2027-03-23",
    time: "10:30–15:10",
    location: "Aston University, Birmingham",
    summary: "Run an ELISA experiment (a technique used in research and medical diagnostics) in a university lab, and meet scientists from Thermo Fisher Scientific to hear about their careers and the routes into science.",
    link: "https://app.geckoform.com/public/#/modern/21FO00qztp3s2d00dwir5p3jmf?field448=Website%20form&level_of_study=Undergraduate",
    added: "2026-12-19"
  }
];
