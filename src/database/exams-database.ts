export const exams = [
    {
        id: "jee-main",
        name: "JEE Main",
        fullName: "Joint Entrance Examination Main",
        category: "Engineering",
        description: "National level engineering entrance exam for admission to NITs, IIITs, and other funded technical institutes.",
        syllabus: "Physics, Chemistry, Mathematics (11th and 12th standard)",
        dates: "Jan/April",
        preparation: "Focus on NCERT, solve previous year papers."
    },
    {
        id: "neet",
        name: "NEET",
        fullName: "National Eligibility cum Entrance Test",
        category: "Medical",
        description: "The sole entrance test for admission to MBBS and BDS courses in India.",
        syllabus: "Physics, Chemistry, Biology (Botany & Zoology)",
        dates: "May",
        preparation: "Thorough understanding of NCERT Biology is crucial."
    },
    {
        id: "gate",
        name: "GATE",
        fullName: "Graduate Aptitude Test in Engineering",
        category: "Postgraduate",
        description: "For M.Tech admissions and PSU recruitment.",
        syllabus: "Technical subjects of your branch + Engineering Mathematics + General Aptitude",
        dates: "February",
        preparation: "Strong conceptual clarity in core subjects."
    },
    {
        id: "cat",
        name: "CAT",
        fullName: "Common Admission Test",
        category: "Management",
        description: "Entrance exam for IIMs and other top business schools.",
        syllabus: "Quantitative Aptitude, Data Interpretation, Verbal Ability",
        dates: "November",
        preparation: "Practice speed and accuracy, mock tests are key."
    },
    {
        id: "upsc",
        name: "UPSC CSE",
        fullName: "Civil Services Examination",
        category: "Government",
        description: "For recruitment to IAS, IPS, IFS etc.",
        syllabus: "General Studies, CSAT, Essay, Optional Subject",
        dates: "Prelims: June, Mains: September",
        preparation: "Newspaper reading (The Hindu/Indian Express) and standard books."
    },
    {
        id: "clat",
        name: "CLAT",
        fullName: "Common Law Admission Test",
        category: "Law",
        description: "Entrance for National Law Universities (NLUs) for LLB and LLM.",
        syllabus: "English, Current Affairs, Legal Reasoning, Logical Reasoning, Quant",
        dates: "December",
        preparation: "Focus on reading speed and legal aptitude."
    }
];

export function getExam(id: string) {
    return exams.find((e) => e.id === id);
}
