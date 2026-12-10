
import React, { useState } from 'react';
import { invoke } from '@forge/bridge';

const colleges = [
    {
        
        id: 1,

    metrics: {
    'NIRF ranking': '16 (Engineering, 2025)',
    'Average package': 'Not yet verified',
    'Median package': 'Not yet verified',
    'Highest package': 'Not yet verified',
    'Total course fees': 'Varies by branch and category',
    'Scholarships': 'Available — check official eligibility',
    'Campus area': 'Not yet verified',
    'Student enrollment': 'Not yet verified'
    },

        name: 'VIT Vellore',
        fullName: 'Vellore Institute of Technology',
        city: 'Vellore',
        state: 'Tamil Nadu',
        type: 'Private Deemed University',
        description: 'VIT Vellore offers a wide range of BTech programmes, technical clubs, research opportunities and campus facilities.',
        courses: 'BTech: CSE, AI & ML, AI and Data Engineering, Data Science, Cyber Security, IT, ECE, EEE, Mechanical, Civil, Chemical, Biotechnology and more.',
        website: 'https://vit.ac.in',

        branches: [
            'Computer Science and Engineering',
            'CSE - Artificial Intelligence and Machine Learning',
            'CSE - Artificial Intelligence and Data Engineering',
            'CSE - Bioinformatics',
            'CSE - Cyber Security',
            'CSE - Data Science',
            'CSE and Business Systems',
            'Information Technology',
            'Electronics and Communication Engineering',
            'Electronics and Computer Engineering',
            'Electronics and Instrumentation Engineering',
            'Electronics Engineering - VLSI Design and Technology',
            'Electrical and Electronics Engineering',
            'Mechanical Engineering',
            'Civil Engineering',
            'Civil Engineering - L&T collaboration',
            'Chemical Engineering',
            'Biotechnology',
            'Health Sciences and Technology'
        ],

        facilities: [
            'AC and non-AC hostel accommodation',
            'Indoor and outdoor sports facilities',
            'Swimming pool and gymnasium',
            'Central library and academic learning resources',
            'First aid centre and pharmacy',
            'Wi-Fi and mechanised laundry',
            'Technical laboratories and research facilities',
            'Creation Lab for innovation and prototyping'
        ],

        clubs: [
            'CodeChef',
            'Google Developer Groups',
            'AI and ML Club',
            'Robotics Club - RoboVITics',
            'Linux Users Group',
            'Entrepreneurship Cell',
            'Internet of Things Club',
            'Game Development Club',
            'IEEE student chapters',
            'Energy and Environment Protection Club'
        ],

        campusLife: [
            'Gravitas - technical festival',
            'Rivera - cultural festival',
            'Technical workshops and competitions',
            'Student-led projects and innovation activities',
            'Sports and recreational activities',
            'Social service and volunteering clubs'
        ],

        strengths: [
            'Wide choice of BTech branches and specialisations',
            'Large technical club and student chapter ecosystem',
            'Multiple hostel and sports facilities',
            'Opportunities to participate in technical events and projects',
            'Research and innovation facilities'
        ],

        concerns: [
            'Some students report intense competition for placements due to the large student population.',
            'Some reviews mention strict attendance requirements and academic rules.',
            'Experiences with hostel food and room sizes vary.',
            'Some students report inconsistent Wi-Fi and mixed teaching experiences.'
        ],

        reviewNote: 'Concerns are themes from individual student reviews, not verified experiences of every student. Conditions may vary by course, hostel, faculty and academic year.',

        sources: [
            {
                label: 'Official VIT BTech programmes',
                url: 'https://vit.ac.in/engineering-programmes-vellore-campus'
            },
            {
                label: 'Official VIT hostel facilities',
                url: 'https://vit.ac.in/campuslife/hostels'
            },
            {
                label: 'Official VIT technical clubs',
                url: 'https://vit.ac.in/campus/clubs/technical'
            },
            {
                label: 'VIT Vellore student reviews',
                url: 'https://www.shiksha.com/university/vit-vellore-29714/reviews'
            }
        ]
    },

        {
        id: 2,

metrics: {
    'NIRF ranking': '14 (Engineering, 2025)',
    'Average package': 'Not published in this annual report',
'Median package': '₹4.5 LPA (2024–25, university-wide)',
'Highest package': '₹63 LPA (2024–25, university-wide)',
'Total course fees': 'Varies by BTech branch',
'Scholarships': 'Founder’s and SRM merit scholarships available',
'Campus area': '466 acres (reported campus area)',
'Student enrollment': '21,180 engineering students (NIRF 2026 submission)'
},

        name: 'SRM KTR',
        fullName: 'SRM Institute of Science and Technology',
        city: 'Kattankulathur',
        state: 'Tamil Nadu',
        type: 'Private Deemed University',
        description: 'SRM Kattankulathur offers a broad range of engineering programmes, research facilities, student clubs and campus activities.',
        courses: 'BTech: Computer Science, AI and ML, Aerospace, Automobile, Mechanical, Civil, ECE, EEE, Biotechnology, Biomedical and more.',
        website: 'https://www.srmist.edu.in',

        branches: [
            'Computer Science and Engineering',
            'Computer Science and Engineering - Software Engineering',
            'Computer Science and Engineering - Artificial Intelligence and Machine Learning',
            'Computer Science and Engineering - Big Data Analytics',
            'Computer Science and Engineering - Cloud Computing',
            'Mathematics and Computing',
            'Artificial Intelligence',
            'Aerospace Engineering',
            'Automobile Engineering',
            'Automobile Engineering - Automotive Electronics',
            'Automobile Engineering - Vehicle Testing',
            'Automotive Engineering',
            'Automation and Robotics',
            'Civil Engineering',
            'Civil Engineering with Computer Application',
            'Electrical and Electronics Engineering',
            'Electronics and Instrumentation Engineering',
            'Electric Vehicle Technology',
            'Mechanical Engineering',
            'Mechanical Engineering - Artificial Intelligence and Machine Learning',
            'Mechanical Engineering - Automation and Robotics',
            'Mechatronics Engineering',
            'Mechatronics Engineering - Robotics',
            'Mechatronics Engineering - Autonomous Driving Technology',
            'Mechatronics Engineering - Industrial IoT and Systems Engineering',
            'Nanotechnology',
            'Biomedical Engineering',
            'Biotechnology',
            'Chemical Engineering',
            'Electronics and Communication Engineering',
            'Electronics Engineering - VLSI Design and Technology',
            'Electronics and Communication Engineering - Cyber Physical Systems',
            'Electronics and Communication Engineering - Data Science',
            'Electronics and Computer Engineering'
        ],

        facilities: [
            'Residential hostel facilities',
            'Central library and learning resources',
            'Engineering laboratories and research facilities',
            'Sports grounds and recreational facilities',
            'Medical and healthcare support',
            'Student activity and event spaces',
            'Campus dining and food facilities'
        ],

        clubs: [
            'Dance Club',
            'Music Club',
            'Movie and Dramatics Club',
            'Fashion Club',
            'Literary Club',
            'Creative Arts Club',
            'Rotaract Club',
            'Sports Club',
            'Gaming Club',
            'Rubik’s Club'
        ],

        campusLife: [
    'Aaruush - technical festival',
    'Milan - cultural festival',
    'Technical workshops and competitions',
    'Student-led projects and innovation activities',
    'Sports and recreational activities',
    'Social service and volunteering'
],

        strengths: [
            'Wide range of BTech branches and specialisations',
            'Large campus with residential facilities',
            'Technical festival Aaruush and cultural festival Milan',
            'Student clubs and extracurricular activities',
            'Engineering laboratories and research opportunities',
            'Opportunities to participate in projects and competitions'
        ],

        concerns: [
            'Some student reviews mention that hostel food quality can vary.',
            'Some students report inconsistent Wi-Fi connectivity.',
            'Experiences with teaching quality and faculty support vary.',
            'Some reviews mention strict attendance and campus rules.',
            'Some students express concerns about hostel costs and value for money.'
        ],

        reviewNote: 'Student-reported concerns are based on individual reviews and should not be treated as verified facts or experiences shared by every student.',

        sources: [
            'https://www.srmist.edu.in/',
            'https://webstor.srmist.edu.in/web_assets/downloads/2026/exam-five-venues-ktr.pdf',
            'https://webstor.srmist.edu.in/web_assets/downloads/2024/hand-book-2024-25.pdf',
            'https://webstor.srmist.edu.in/web_assets/downloads/2025/aqar-23-24-srmist.pdf',
            'https://www.shiksha.com/university/srm-institute-of-science-and-technology-kattankulathur-chennai-24749/reviews'
        ]
    },    

    {
        id: 3,

metrics: {
    'NIRF ranking': '23 (Engineering, 2025)',
    'Average package': 'Not yet verified',
    'Median package': 'Not yet verified',
    'Highest package': 'Not yet verified',
    'Total course fees': 'Varies by branch and category',
    'Scholarships': 'Available — check official eligibility',
    'Campus area': 'Not yet verified',
    'Student enrollment': 'Not yet verified'
},

        name: 'Amrita Vishwa Vidyapeetham',
        fullName: 'Amrita Vishwa Vidyapeetham',
        city: 'Coimbatore',
        state: 'Tamil Nadu',
        type: 'Private Deemed University',
        description: 'Amrita School of Engineering, Coimbatore offers undergraduate engineering programmes, research opportunities, student clubs and residential campus facilities.',
        courses: 'BTech: Computer Science, AI and Data Science, Electronics, Electrical, Mechanical, Civil, Chemical, Aerospace and Robotics.',
        website: 'https://www.amrita.edu',

        branches: [
            'Computer Science and Engineering',
            'Computer Science and Engineering - Artificial Intelligence',
            'Computer Science and Engineering - Cyber Security',
            'Artificial Intelligence and Data Science',
            'Computer and Communication Engineering',
            'Electronics and Communication Engineering',
            'Electrical and Electronics Engineering',
            'Electrical and Computer Engineering',
            'Mechanical Engineering',
            'Civil Engineering',
            'Chemical Engineering',
            'Aerospace Engineering',
            'Automation and Robotics Engineering'
        ],

        facilities: [
            'Central and digital library resources',
            'Hostel accommodation',
            'Computer laboratories',
            'Engineering and research laboratories',
            'Sports facilities',
            'Medical services',
            'Canteen and campus amenities'
        ],

        clubs: [
            'SAE student activities',
            'Robotics Club',
            'Nature Club',
            'National Service Scheme',
            'Intel IoT activities',
            'Blockchain student activities',
            'CyberReach',
            'WiCyS student chapter',
            'Students Debating Society',
            'Photography and cultural clubs'
        ],

        campusLife: [
            'Technical workshops and engineering competitions',
            'Robotics and innovation activities',
            'Research projects and student presentations',
            'Cultural and arts activities',
            'Sports and recreational activities',
            'Social service and volunteering'
        ],

        strengths: [
            'Multiple engineering disciplines',
            'Research-oriented academic environment',
            'Engineering laboratories and project opportunities',
            'Technical and cultural student clubs',
            'Residential campus facilities',
            'Opportunities for interdisciplinary learning'
        ],

        concerns: [
            'Student-review themes have not yet been independently collected for this campus.'
        ],

        reviewNote: 'Student concerns should be added only after reviewing recent, campus-specific student feedback. Individual reviews are not verified facts.',

        sources: [
            'https://www.amrita.edu/school/engineering/coimbatore/',
            'https://www.amrita.edu/campus/coimbatore/about/',
            'https://www.amrita.edu/school/engineering/'
        ]
    },
    {
        id: 4,

metrics: {
    'NIRF ranking': '59 (Engineering, 2025)',
    'Average package': '₹13.82 LPA (2025–26)',
'Median package': '₹12 LPA (2025–26)',
'Highest package': '₹79.59 LPA (2025–26)',
'Total course fees': 'See official course-wise fee schedule',
'Scholarships': 'MAHE scholarships available; eligibility applies',
'Campus area': 'Not yet verified',
'Student enrollment': 'Not yet verified'
},

        name: 'Manipal Academy',
        fullName: 'Manipal Institute of Technology, Manipal Academy of Higher Education',
        city: 'Manipal',
        state: 'Karnataka',
        type: 'Private Institution',
        description: 'Manipal Institute of Technology offers a wide range of engineering programmes, technical student organisations, research opportunities and campus activities.',
        courses: 'BTech: Computer Science, IT, Data Science, Biotechnology, Chemical, Civil, Electrical, Electronics and Mechanical engineering.',
        website: 'https://www.manipal.edu/mit-manipal',

        branches: [
            'Biotechnology Engineering',
            'Chemical Engineering',
            'Civil Engineering',
            'Computer Science and Engineering',
            'Computer Science and Financial Technology',
            'Mathematics and Computing',
            'Electrical and Electronics Engineering',
            'Electronics and Communication Engineering',
            'Electronics Engineering',
            'Aeronautical Engineering',
            'Automobile Engineering',
            'Industrial Engineering',
            'Mechanical Engineering',
            'Mechatronics Engineering',
            'Electronics Engineering - Biomedical Engineering specialisation',
            'Electronics Engineering - Cyber Physical Systems specialisation',
            'Electronics Engineering - Instrumentation specialisation',
            'Electronics Engineering - VLSI Design and Technology specialisation'
        ],

        facilities: [
            'Engineering laboratories',
            'Academic and library resources',
            'Hostel accommodation',
            'Sports and recreational facilities',
            'Student activity spaces',
            'Research and innovation facilities',
            'Campus healthcare services'
        ],

        clubs: [
            'IEEE Student Branch',
            'Association for Computing Machinery',
            'Manipal Information Security Team',
            'Google Developer Student Club',
            'Manipal Open Source Society',
            'Robotics and automation student groups',
            'SAE student activities',
            'The Astronomy Club',
            'The Data Alchemists',
            'Enactus Manipal'
        ],

        campusLife: [
            'TechTatva - annual technical festival',
            'Revels - cultural and sports festival',
            'Technical workshops and hackathons',
            'Student projects and competitions',
            'Sports and recreational activities',
            'Cultural clubs and student performances'
        ],

        strengths: [
            'Broad selection of engineering programmes',
            'Large technical and non-technical club ecosystem',
            'National-level technical and cultural festivals',
            'Research and innovation opportunities',
            'Electives and specialisation options',
            'Opportunities for student-led projects'
        ],

        concerns: [
            'Student-review themes have not yet been independently collected for this campus.'
        ],

        reviewNote: 'Student concerns should be added only after reviewing recent, campus-specific student feedback. Individual reviews are not verified facts.',

        sources: [
            'https://admissions.manipal.edu/engineering/',
            'https://cia.manipal.edu/mit/program-list/btech.html',
            'https://cia.manipal.edu/mit/mit-experience/student-welfare/ingenuity.html',
            'https://www.manipal.edu/mit-manipal'
        ]
    },
    {
        id: 5,

metrics: {
    'NIRF ranking': 'not in 100 (Engineering, 2025)',
    'Average package': '₹9.81 LPA (Class of 2024, university-wide)',
'Median package': '₹8.26 LPA (Class of 2024, university-wide)',
'Highest package': '₹50.79 LPA (Class of 2024, university-wide)',
'Total course fees': 'Varies by programme and admission year',
'Scholarships': 'Merit-based scholarships available',
'Campus area': 'Not yet verified',
'Student enrollment': 'Not yet verified'
},

        name: 'Shiv Nadar University',
        fullName: 'Shiv Nadar University',
        city: 'Greater Noida',
        state: 'Uttar Pradesh',
        type: 'Private University',
        description: 'Shiv Nadar University offers interdisciplinary engineering education, research opportunities, modern laboratories and a residential student community.',
        courses: 'BTech: Computer Science, Electrical and Computer, Mechanical, Civil and Chemical Engineering.',
        website: 'https://snu.edu.in',

        branches: [
            'Computer Science and Engineering',
            'Electrical and Computer Engineering',
            'Mechanical Engineering',
            'Civil Engineering',
            'Chemical Engineering'
        ],

        facilities: [
            'Well-equipped engineering laboratories',
            'Central library',
            'Smart classrooms',
            'Residential hostel facilities',
            'Indoor sports complex',
            'Gymnasium and fitness facilities',
            'Outdoor sports grounds',
            'Research and computing facilities'
        ],

        clubs: [
            'ACM Student Chapter',
            'ACM-W Student Chapter',
            'Robo Yantriki',
            'ASME Chapter',
            'SNU IEEE Society',
            'SNU SAE',
            'Entrepreneurship Cell',
            'Amateur Radio Club',
            'Adventure Club',
            'CineU Film Society',
            'Design Club',
            'Debating Society'
        ],

        campusLife: [
            'Technical talks and engineering competitions',
            'Student research and innovation projects',
            'Hackathons and club activities',
            'Cultural festivals and performances',
            'Sports leagues and competitions',
            'Student societies and social initiatives'
        ],

        strengths: [
            'Interdisciplinary engineering curriculum',
            'Residential university environment',
            'Research and laboratory opportunities',
            'Technical societies and professional student chapters',
            'Indoor and outdoor sports facilities',
            'Opportunities for student-led projects'
        ],

        concerns: [
            'Student-review themes have not yet been independently collected for this campus.'
        ],

        reviewNote: 'Student concerns should be added only after reviewing recent, campus-specific student feedback. Individual reviews are not verified facts.',

        sources: [
            'https://snu.edu.in/schools/school-of-engineering/admissions/',
            'https://snu.edu.in/student-clubs/',
            'https://snu.edu.in/'
        ]
    },
    {
        id: 6,

metrics: {
    'NIRF ranking': '11 (Engineering, 2025)',
    'Average package': '₹22.28 LPA (2024–25, university-wide)',
'Median package': '₹19.05 LPA (2024–25, university-wide)',
'Highest package': 'Not published in this summary',
'Total course fees': '₹2,91,500 per semester tuition (2026–27)',
'Scholarships': 'Merit and need-based financial assistance available',
'Campus area': 'Not yet verified',
'Student enrollment': '18,000+ across campuses (university-wide)'
},

        name: 'BITS Pilani',
        fullName: 'Birla Institute of Technology and Science, Pilani',
        city: 'Pilani',
        state: 'Rajasthan',
        type: 'Private Deemed University',
        description: 'BITS Pilani is known for its engineering education, flexible academic structure, student-led technical activities and vibrant residential campus.',
        courses: 'B.E.: Computer Science, Electrical and Electronics, Electronics and Communication, Mechanical, Civil, Chemical, Manufacturing and more.',
        website: 'https://www.bits-pilani.ac.in/',

        branches: [
            'B.E. Chemical Engineering',
            'B.E. Civil Engineering',
            'B.E. Computer Science',
            'B.E. Electrical and Electronics Engineering',
            'B.E. Electronics and Computer Engineering',
            'B.E. Electronics and Communication Engineering',
            'B.E. Electronics and Instrumentation Engineering',
            'B.E. Manufacturing Engineering',
            'B.E. Mechanical Engineering',
            'B.E. Environmental and Sustainability Engineering',
            'B.E. Mathematics and Computing',
            'B.E. Pharmaceutical Engineering'
        ],

        facilities: [
            'Residential student hostels',
            'Academic and research laboratories',
            'Library and learning resources',
            'Health and medical centre',
            'Swimming pool',
            'Gym and health club',
            'Indoor and outdoor sports facilities',
            'Student activity and recreation spaces'
        ],

        clubs: [
            'Computer Science and technical student groups',
            'Music Club',
            'Dance Club',
            'Photography Club',
            'Creative Activities Club',
            'Mime Club',
            'Poetry Club',
            'Drama Clubs',
            'English Language Activities Society',
            'Hindi Activities Society',
            'SPIC MACAY student chapter'
        ],

        campusLife: [
            'APOGEE - technical festival',
            'OASIS - cultural festival',
            'BOSM - annual sports festival',
            'Technical projects and academic activities',
            'Student clubs and cultural associations',
            'Sports and recreational events'
        ],

        strengths: [
            'Flexible academic structure',
            'Strong student-led technical and cultural activities',
            'Well-known technical, cultural and sports festivals',
            'Wide range of engineering disciplines',
            'Residential campus environment',
            'Research and project opportunities'
        ],

        concerns: [
            'Student-review themes have not yet been independently collected for this campus.'
        ],

        reviewNote: 'Student concerns should be added only after reviewing recent, campus-specific student feedback. Individual reviews are not verified facts.',

        sources: [
            'https://www.bits-pilani.ac.in/pilani/programmes/',
            'https://www.bits-pilani.ac.in/pilani/student-facilities/',
            'https://www.bits-pilani.ac.in/current-students/'
        ]
    },
];

const dataFields = [
    'NIRF ranking',
    'Average package',
    'Median package',
    'Highest package',
    'Total course fees',
    'Scholarships',
    'Campus area',
    'Student enrollment'
];

function App() {
    const [search, setSearch] = useState('');
    const [selectedCollege, setSelectedCollege] = useState(null);
    const [compareIds, setCompareIds] = useState([]);
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('explore');

    const filteredColleges = colleges.filter((college) => {
        const text = (
            college.name + ' ' +
            college.fullName + ' ' +
            college.city + ' ' +
            college.state + ' ' +
            college.courses
        ).toLowerCase();

        return text.includes(search.toLowerCase());
    });

    const comparedColleges = colleges.filter((college) =>
        compareIds.includes(college.id)
    );

    const toggleCompare = (id) => {
        setCompareIds((current) => {
            if (current.includes(id)) {
                return current.filter((item) => item !== id);
            }

            if (current.length >= 3) {
                setAnswer('You can compare a maximum of 3 colleges at a time.');
                return current;
            }

            return [...current, id];
        });
    };

    const askAI = async (event) => {
        event.preventDefault();

        if (!question.trim()) {
            setAnswer('Please enter a question first.');
            return;
        }

        setLoading(true);
        setAnswer('');

        try {
            const response = await invoke('askCampusQuestion', {
                question:
                    'You are CampusConnect AI, an Indian college discovery counselor. ' +
                    'Help students compare Indian private universities and colleges. ' +
                    'Discuss rankings, placements, fees, scholarships, courses, campus facilities ' +
                    'and admissions. Never invent NIRF ranks, placement packages, fees, enrollment ' +
                    'figures or scholarship details. If verified information is unavailable, clearly ' +
                    'say it needs verification from the official college website or latest official report. ' +
                    'Mention the year of any statistics when known. Give balanced advice and explain ' +
                    "that the best college depends on the student's course, budget and goals. " +
                    'Student question: ' + question
            });

            setAnswer(response);
        } catch (error) {
            console.error('AI error:', error);
            setAnswer('Unable to contact the AI counselor right now. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const askAboutCollege = (college) => {
        setQuestion(
            'Give me a detailed overview of ' + college.fullName +
            ' in India. Explain its courses, NIRF ranking, placements, average and median ' +
            'packages, highest package, fees, scholarships, campus area, student enrollment, ' +
            'facilities, strengths and weaknesses. Clearly identify information that needs verification.'
        );
        setSelectedCollege(null);
        setActiveTab('counselor');
        setAnswer('');
    };

    const openCompare = () => {
        setActiveTab('compare');
        setSelectedCollege(null);
    };

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <div style={styles.headerInner}>
                    <div>
                        <div style={styles.brand}>CampusConnect <span>AI</span></div>
                        <div style={styles.tagline}>Discover. Compare. Choose with confidence.</div>
                    </div>
                    <div style={styles.headerTag}>INDIA COLLEGE GUIDE</div>
                </div>
            </header>

            <main style={styles.container}>
                <section style={styles.hero}>
                    <div style={styles.heroLabel}>YOUR COLLEGE JOURNEY STARTS HERE</div>
                    <h1>Find the college that's right for you.</h1>
                    <p>
                        Explore Indian colleges, compare placements and fees,
                        discover scholarships and make informed decisions.
                    </p>

                    <div style={styles.heroActions}>
                        <button
                            style={styles.primaryButton}
                            onClick={() => {
                                setActiveTab('explore');
                                setSelectedCollege(null);
                            }}
                        >
                            Explore colleges
                        </button>
                        <button style={styles.secondaryButton} onClick={openCompare}>
                            Compare colleges ({compareIds.length})
                        </button>
                    </div>
                </section>

                <nav style={styles.nav}>
                    {[
                        ['explore', 'Explore Colleges'],
                        ['compare', 'Compare Colleges'],
                        ['counselor', 'AI Counselor']
                    ].map(([tab, label]) => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab);
                                setSelectedCollege(null);
                            }}
                            style={{
                                ...styles.navButton,
                                ...(activeTab === tab ? styles.activeNav : {})
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </nav>

                {activeTab === 'explore' && !selectedCollege && (
                    <section>
                        <div style={styles.sectionHeading}>
                            <div>
                                <h2>Explore private colleges</h2>
                                <p>Start with these institutions. Search by college, city or state.</p>
                            </div>
                            <span style={styles.count}>{filteredColleges.length} colleges</span>
                        </div>

                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search college, city or state..."
                            style={styles.search}
                        />

                        <div style={styles.grid}>
                            {filteredColleges.map((college) => (
                                <article key={college.id} style={styles.collegeCard}>
                                    <div style={styles.cardTop}>
                                        <span style={styles.collegeTag}>PRIVATE INSTITUTION</span>
                                        <span style={styles.location}>{college.state}</span>
                                    </div>

                                    <h3>{college.name}</h3>
                                    <p style={styles.fullName}>{college.fullName}</p>
                                    <p style={styles.description}>{college.description}</p>

                                    <div style={styles.locationLine}>
                                        {college.city}, {college.state}
                                    </div>

                                    <div style={styles.courseText}>{college.courses}</div>

                                    <div style={styles.cardButtons}>
                                        <button
                                            style={styles.primarySmall}
                                            onClick={() => setSelectedCollege(college)}
                                        >
                                            View profile
                                        </button>
                                        <button
                                            style={{
                                                ...styles.compareButton,
                                                ...(compareIds.includes(college.id)
                                                    ? styles.compareSelected : {})
                                            }}
                                            onClick={() => toggleCompare(college.id)}
                                        >
                                            {compareIds.includes(college.id) ? 'Added' : '+ Compare'}
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {filteredColleges.length === 0 && (
                            <p style={styles.empty}>No colleges found. Try another search.</p>
                        )}
                    </section>
                )}

                {activeTab === 'explore' && selectedCollege && (
                    <section style={styles.profile}>
                        <button
                            style={styles.backButton}
                            onClick={() => setSelectedCollege(null)}
                        >
                            ← Back to colleges
                        </button>

                        <div style={styles.profileHeader}>
                            <span style={styles.collegeTag}>COLLEGE PROFILE</span>
                            <h2>{selectedCollege.fullName}</h2>
                            <p>{selectedCollege.city}, {selectedCollege.state}</p>
                            <p>{selectedCollege.type}</p>
                        </div>

                        <h3>About this institution</h3>
                        <p>{selectedCollege.description}</p>
                        <p><strong>Programs:</strong> {selectedCollege.courses}</p>

                        
                        <h3>BTech branches and specialisations</h3>
<ul>
    {(selectedCollege.branches || []).map((branch) => (
        <li key={branch}>{branch}</li>
    ))}
</ul>

<h3>Campus facilities</h3>
<ul>
    {(selectedCollege.facilities || []).map((item) => (
        <li key={item}>{item}</li>
    ))}
</ul>

<h3>Technical clubs</h3>
<ul>
    {(selectedCollege.clubs || []).map((club) => (
        <li key={club}>{club}</li>
    ))}
</ul>

<h3>Campus life and events</h3>
<ul>

    {Array.isArray(selectedCollege.campusLife)
        ? selectedCollege.campusLife.map((event, index) => (
            <li key={index}>{event}</li>
        ))
        : (selectedCollege.campusLife || 'Information coming soon.')
            .split(';')
            .map((event, index) => (
                <li key={index}>{event.trim()}</li>
            ))
    }
</ul>
<h3>College strengths</h3>
<ul>
    {(selectedCollege.strengths || []).map((item) => (
        <li key={item}>{item}</li>
    ))}
</ul>

<h3>Student-reported concerns</h3>
<ul>
    {(selectedCollege.concerns || []).map((item) => (
        <li key={item}>{item}</li>
    ))}
</ul>

<p style={styles.notice}>
    Student-reported concerns reflect individual experiences and are not
    verified facts or necessarily representative of all students.
</p>

                        <h3>Rankings, placements and fees</h3>

                        <div style={styles.infoGrid}>
                            {dataFields.map((field) => (
                                <div key={field} style={styles.infoItem}>
                                    <span>{field}</span>
                                    <strong>{selectedCollege.metrics?.[field] || 'Not yet verified'}</strong>
                                </div>
                            ))}
                        </div>

                        <div style={styles.profileActions}>
                            <button
                                style={styles.primaryButton}
                                onClick={() => askAboutCollege(selectedCollege)}
                            >
                                Ask AI about this college
                            </button>
                            <button
                                style={styles.secondaryButton}
                                onClick={() => toggleCompare(selectedCollege.id)}
                            >
                                {compareIds.includes(selectedCollege.id)
                                    ? 'Remove from comparison' : 'Add to comparison'}
                            </button>
                            <a
                                href={selectedCollege.website}
                                target="_blank"
                                rel="noreferrer"
                                style={styles.websiteLink}
                            >
                                Official website ↗
                            </a>
                        </div>
                    </section>
                )}

                {activeTab === 'compare' && (
                    <section>
                        <div style={styles.sectionHeading}>
                            <div>
                                <h2>Compare colleges</h2>
                                <p>Select up to three colleges to compare them side by side.</p>
                            </div>
                        </div>

                        <div style={styles.comparePicker}>
                            {colleges.map((college) => (
                                <label key={college.id} style={styles.checkRow}>
                                    <input
                                        type="checkbox"
                                        checked={compareIds.includes(college.id)}
                                        onChange={() => toggleCompare(college.id)}
                                        disabled={!compareIds.includes(college.id) && compareIds.length >= 3}
                                    />
                                    {college.name}
                                </label>
                            ))}
                        </div>

                        {comparedColleges.length > 0 ? (
                            <div style={styles.tableWrap}>
                                <table style={styles.table}>
                                    <thead>
                                        <tr>
                                            <th style={styles.th}>Criteria</th>
                                            {comparedColleges.map((college) => (
                                                <th style={styles.th} key={college.id}>
                                                    {college.name}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            ['Location', (c) => c.city + ', ' + c.state],
                                            ['Institution type', (c) => c.type],
                                            ['Courses', (c) => c.courses],
                                            ...dataFields.map((field) => [
                                            field,
                                            (c) => c.metrics?.[field] || 'Not yet verified'
                                        ])
                                        ].map(([label, getValue]) => (
                                            <tr key={label}>
                                                <td style={styles.td}><strong>{label}</strong></td>
                                                {comparedColleges.map((college) => (
                                                    <td style={styles.td} key={college.id}>
                                                        {getValue(college)}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p style={styles.empty}>Choose colleges above to start comparing.</p>
                        )}

                        <p style={styles.notice}>
                            Comparison figures are placeholders until verified data is added.
                            Always check the reporting year and official source.
                        </p>
                    </section>
                )}

                {activeTab === 'counselor' && (
                    <section style={styles.counselor}>
                        <div style={styles.counselorIntro}>
                            <div style={styles.aiCircle}>AI</div>
                            <div>
                                <h2>Ask your AI College Counselor</h2>
                                <p>Get help exploring colleges, courses, fees, placements and scholarships in India.</p>
                            </div>
                        </div>

                        <div style={styles.suggestions}>
                            {[
                                'Compare VIT Vellore and SRM for CSE.',
                                'Suggest private engineering colleges within a budget of 15 lakh.',
                                'How should I evaluate a college placement report?',
                                'What scholarships are available for engineering students?'
                            ].map((item) => (
                                <button
                                    key={item}
                                    style={styles.suggestion}
                                    onClick={() => setQuestion(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={askAI}>
                            <textarea
                                value={question}
                                onChange={(event) => setQuestion(event.target.value)}
                                placeholder="Ask about any Indian college, placements, fees, scholarships or admissions..."
                                rows={4}
                                style={styles.textarea}
                            />
                            <button type="submit" style={styles.primaryButton} disabled={loading}>
                                {loading ? 'Thinking...' : 'Ask CampusConnect AI →'}
                            </button>
                        </form>

                        {answer && (
                            <div style={styles.answer}>
                                <strong>CampusConnect AI</strong>
                                <p style={{ whiteSpace: 'pre-wrap' }}>{answer}</p>
                            </div>
                        )}
                    </section>
                )}

                <footer style={styles.footer}>
                    <strong>CampusConnect AI</strong>
                    <p>Helping students make informed college decisions across India.</p>
                    <small>Always verify rankings, fees and placement statistics from official sources.</small>
                </footer>
            </main>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        background: '#F4F6FA',
        color: '#172B4D',
        fontFamily: 'Arial, sans-serif'
    },
    header: {
        background: '#102A56',
        color: 'white',
        padding: '22px 24px'
    },
    headerInner: {
        maxWidth: '1100px',
        margin: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
    },
    brand: { fontSize: '25px', fontWeight: 'bold' },
    tagline: { color: '#C7D7F2', marginTop: '6px', fontSize: '13px' },
    headerTag: {
        border: '1px solid #7894BC',
        borderRadius: '20px',
        padding: '8px 13px',
        fontSize: '11px',
        letterSpacing: '1px'
    },
    container: { maxWidth: '1100px', margin: 'auto', padding: '25px 20px' },
    hero: {
        background: 'linear-gradient(120deg, #153D78, #1765A8)',
        color: 'white',
        borderRadius: '16px',
        padding: '36px',
        marginBottom: '22px'
    },
    heroLabel: { fontSize: '11px', letterSpacing: '1.5px', color: '#C9E2FF', fontWeight: 'bold' },
    'hero h1': { fontSize: '34px', margin: '13px 0' },
    'hero p': { maxWidth: '650px', lineHeight: 1.6, color: '#E2EDFC' },
    heroActions: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '22px' },
    primaryButton: {
        background: '#1765CC', color: 'white', border: 'none',
        borderRadius: '8px', padding: '12px 18px', cursor: 'pointer',
        fontWeight: 'bold', fontSize: '14px'
    },
    secondaryButton: {
        background: 'white', color: '#174477', border: '1px solid #D0D9E6',
        borderRadius: '8px', padding: '12px 18px', cursor: 'pointer',
        fontWeight: 'bold', fontSize: '14px'
    },
    nav: { display: 'flex', gap: '8px', borderBottom: '1px solid #DDE3EC', marginBottom: '28px', flexWrap: 'wrap' },
    navButton: { background: 'transparent', border: 'none', padding: '13px 16px', cursor: 'pointer', color: '#52647C', fontWeight: 'bold' },
    activeNav: { color: '#145DB5', borderBottom: '3px solid #1765CC' },
    sectionHeading: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' },
    'sectionHeading h2': { margin: '0 0 7px', fontSize: '23px' },
    'sectionHeading p': { margin: 0, color: '#68788E', fontSize: '14px' },
    count: { color: '#52647C', fontSize: '13px' },
    search: { width: '100%', boxSizing: 'border-box', padding: '14px', border: '1px solid #CBD4E0', borderRadius: '9px', fontSize: '15px', marginBottom: '20px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '17px' },
    collegeCard: { background: 'white', border: '1px solid #E0E5ED', borderRadius: '12px', padding: '20px', boxShadow: '0 3px 12px rgba(20,40,70,0.04)' },
    cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' },
    collegeTag: { background: '#EAF2FF', color: '#205BA2', padding: '6px 9px', borderRadius: '5px', fontSize: '10px', fontWeight: 'bold' },
    location: { color: '#6C7B90', fontSize: '11px' },
    'collegeCard h3': { fontSize: '19px', margin: '17px 0 6px' },
    fullName: { color: '#52647C', fontSize: '12px', minHeight: '30px' },
    description: { color: '#53647B', fontSize: '13px', lineHeight: 1.6, minHeight: '62px' },
    locationLine: { fontSize: '12px', fontWeight: 'bold', marginTop: '12px' },
    courseText: { fontSize: '12px', color: '#68788E', marginTop: '8px', minHeight: '32px' },
    cardButtons: { display: 'flex', gap: '8px', marginTop: '17px', flexWrap: 'wrap' },
    primarySmall: { background: '#1765CC', color: 'white', border: 'none', padding: '10px 13px', borderRadius: '7px', cursor: 'pointer' },
    compareButton: { background: 'white', border: '1px solid #B8C6D8', color: '#28527F', padding: '10px 13px', borderRadius: '7px', cursor: 'pointer' },
    compareSelected: { background: '#E5F3EB', borderColor: '#65A77F', color: '#21633B' },
    empty: { background: 'white', padding: '22px', borderRadius: '10px', color: '#66758A' },
    profile: { background: 'white', borderRadius: '12px', padding: '25px', border: '1px solid #E0E5ED' },
    backButton: { border: 'none', background: 'transparent', color: '#1765CC', cursor: 'pointer', padding: '5px 0', marginBottom: '20px' },
    profileHeader: { background: '#F0F5FC', borderRadius: '10px', padding: '22px', marginBottom: '24px' },
    infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' },
    infoItem: { background: '#F5F7FA', border: '1px solid #E3E8EF', borderRadius: '8px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '9px' },
    notice: { background: '#FFF8E7', color: '#75571B', padding: '13px', borderRadius: '8px', fontSize: '13px', lineHeight: 1.5 },
    profileActions: { display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginTop: '22px' },
    websiteLink: { color: '#1765CC', fontWeight: 'bold', fontSize: '13px' },
    comparePicker: { background: 'white', padding: '17px', borderRadius: '10px', display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' },
    checkRow: { display: 'flex', gap: '7px', alignItems: 'center', fontSize: '13px' },
    tableWrap: { overflowX: 'auto', background: 'white', borderRadius: '10px', border: '1px solid #E0E5ED' },
    table: { borderCollapse: 'collapse', width: '100%', minWidth: '500px', fontSize: '13px' },
    th: { textAlign: 'left', padding: '13px', background: '#EAF1FA', borderBottom: '1px solid #DCE4EF' },
    td: { textAlign: 'left', padding: '13px', borderBottom: '1px solid #E8ECF2', verticalAlign: 'top' },
    counselor: { background: 'white', border: '1px solid #E0E5ED', borderRadius: '12px', padding: '25px' },
    counselorIntro: { display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '22px' },
    aiCircle: { width: '48px', height: '48px', borderRadius: '50%', background: '#E4EEFF', color: '#175DB4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
    suggestions: { display: 'flex', flexWrap: 'wrap', gap: '9px', marginBottom: '18px' },
    suggestion: { background: '#F0F5FC', color: '#28527F', border: '1px solid #DCE6F2', borderRadius: '18px', padding: '9px 12px', cursor: 'pointer', fontSize: '12px' },
    textarea: { width: '100%', boxSizing: 'border-box', border: '1px solid #C9D3E0', borderRadius: '9px', padding: '14px', fontSize: '14px', resize: 'vertical', marginBottom: '12px', fontFamily: 'Arial, sans-serif' },
    answer: { marginTop: '22px', padding: '18px', background: '#F1F6FD', borderRadius: '9px', lineHeight: 1.7, fontSize: '14px' },
    footer: { textAlign: 'center', color: '#66758A', padding: '35px 10px', fontSize: '13px', lineHeight: 1.6 },
};

export default App;
