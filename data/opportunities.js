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
  link      : the booking or information page

  Anything whose date (or endDate) has passed moves to "Past" automatically.
*/

window.OPPORTUNITIES = [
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
