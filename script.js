
// ======================================
// MEDMICRO STUDY HUB
// Main application and study content
// ======================================

const subjects = {
    virology: {
        name: "Virology",
        icon: "🦠",
        description: "Study of viruses and viral diseases.",
        topics: [
            {
                id: "virus-intro",
                title: "Introduction to Viruses",
                detail: `
                    <p>Virology is the branch of microbiology concerned with
                    the study of viruses, their structure, classification,
                    replication, pathogenesis and interaction with hosts.</p>

                    <h2>1. Definition of Viruses</h2>
                    <p>Viruses are acellular infectious agents that contain
                    either DNA or RNA as their genetic material, enclosed
                    within a protein coat called a capsid. Some viruses
                    possess an additional lipid envelope.</p>

                    <h2>2. General Characteristics</h2>
                    <ul>
                        <li>They are acellular and lack cytoplasm and organelles.</li>
                        <li>They contain either DNA or RNA, not both as their genome.</li>
                        <li>They are obligate intracellular parasites.</li>
                        <li>They lack independent energy-generating systems.</li>
                        <li>They replicate using host-cell machinery.</li>
                        <li>They are generally much smaller than bacteria.</li>
                    </ul>

                    <h2>3. Structure of a Virus</h2>
                    <h3>A. Genetic material</h3>
                    <p>The viral genome may consist of DNA or RNA. It can
                    be single-stranded or double-stranded, depending on
                    the virus family.</p>

                    <h3>B. Capsid</h3>
                    <p>The capsid is the protein covering surrounding the
                    viral genome. It is made of smaller protein units
                    called capsomeres.</p>

                    <h3>C. Envelope</h3>
                    <p>Some viruses have a lipid envelope derived mainly
                    from host-cell membranes. Viral glycoproteins on the
                    envelope assist attachment and entry into host cells.</p>

                    <h2>4. Viral Shapes</h2>
                    <ul>
                        <li>Helical symmetry: nucleocapsid arranged in a helix.</li>
                        <li>Icosahedral symmetry: approximately spherical
                        appearance with 20 triangular faces.</li>
                        <li>Complex symmetry: structures that do not fit
                        simply into the other two categories.</li>
                    </ul>

                    <h2>5. Classification of Viruses</h2>
                    <p>Viruses are classified using their genome type,
                    replication strategy, capsid symmetry, envelope and
                    other biological characteristics.</p>

                    <p>The Baltimore classification groups viruses into
                    seven classes according to their genome and the way
                    they produce messenger RNA.</p>

                    <h2>6. Clinical Importance</h2>
                    <p>Viruses cause a wide range of human diseases,
                    including influenza, measles, hepatitis, HIV infection,
                    rabies and COVID-19.</p>

                    <div class="info-box">
                        <strong>Clinical connection:</strong>
                        Understanding viral structure helps explain
                        transmission, immune responses, diagnostic methods
                        and antiviral drug targets.
                    </div>
                `,
                revision: `
                    <ul>
                        <li>Viruses are acellular infectious agents.</li>
                        <li>They contain DNA or RNA as their genome.</li>
                        <li>The capsid is the protein coat.</li>
                        <li>The envelope is a lipid membrane present in some viruses.</li>
                        <li>Viruses are obligate intracellular parasites.</li>
                        <li>Baltimore classification has seven groups.</li>
                    </ul>
                `
            },

            {
                id: "viral-replication",
                title: "Viral Replication",
                detail: `
                    <p>Viral replication is the process through which
                    viruses produce new infectious particles inside
                    susceptible host cells.</p>

                    <h2>1. Stages of Viral Replication</h2>

                    <h3>Attachment</h3>
                    <p>The virus binds to specific receptors on the
                    surface of a susceptible host cell.</p>

                    <h3>Penetration</h3>
                    <p>The virus or its genome enters the host cell
                    through mechanisms such as membrane fusion,
                    endocytosis or genome injection.</p>

                    <h3>Uncoating</h3>
                    <p>The viral capsid is removed or disrupted,
                    releasing the viral genome.</p>

                    <h3>Biosynthesis</h3>
                    <p>The viral genome is replicated and viral proteins
                    are synthesized using host-cell machinery and,
                    where necessary, viral enzymes.</p>

                    <h3>Assembly</h3>
                    <p>New viral genomes and structural proteins
                    come together to form new virions.</p>

                    <h3>Release</h3>
                    <p>New virus particles leave the host cell through
                    budding, exocytosis or cell lysis, depending
                    on the virus.</p>

                    <div class="info-box">
                        <strong>Important:</strong>
                        The exact replication mechanism varies between
                        virus families. RNA viruses, DNA viruses and
                        retroviruses do not all replicate identically.
                    </div>
                `,
                revision: `
                    <strong>Six major stages:</strong>
                    <ol>
                        <li>Attachment</li>
                        <li>Penetration</li>
                        <li>Uncoating</li>
                        <li>Biosynthesis</li>
                        <li>Assembly</li>
                        <li>Release</li>
                    </ol>
                `
            },

            {
                id: "hiv",
                title: "HIV and AIDS",
                detail: `
                    <p>Human immunodeficiency virus (HIV) is an enveloped
                    RNA retrovirus belonging to the genus Lentivirus
                    within the family Retroviridae.</p>

                    <h2>1. Types of HIV</h2>
                    <ul>
                        <li>HIV-1 is responsible for the majority of
                        infections worldwide.</li>
                        <li>HIV-2 is found particularly in West Africa
                        and some other regions.</li>
                    </ul>

                    <h2>2. Target Cells</h2>
                    <p>HIV primarily infects CD4-positive T lymphocytes.
                    It can also infect macrophages and other susceptible
                    cells expressing appropriate receptors.</p>

                    <h2>3. Pathogenesis</h2>
                    <p>HIV binds to CD4 and a co-receptor, usually CCR5
                    or CXCR4. Following entry, reverse transcriptase
                    converts viral RNA into DNA. Integrase then helps
                    insert viral DNA into the host genome.</p>

                    <p>Progressive immune dysfunction results mainly
                    from depletion and impaired function of CD4 T cells.</p>

                    <h2>4. Clinical Stages</h2>
                    <ul>
                        <li>Acute HIV infection.</li>
                        <li>Chronic HIV infection or clinical latency.</li>
                        <li>Advanced HIV disease, which may include AIDS.</li>
                    </ul>

                    <h2>5. Laboratory Diagnosis</h2>
                    <ul>
                        <li>HIV antigen/antibody combination testing.</li>
                        <li>HIV antibody differentiation testing where indicated.</li>
                        <li>Nucleic acid testing in selected situations.</li>
                        <li>CD4 count for immune assessment.</li>
                        <li>HIV viral load for monitoring treatment response.</li>
                    </ul>

                    <h2>6. Management</h2>
                    <p>HIV is treated using combination antiretroviral
                    therapy (ART). Treatment suppresses viral replication,
                    improves immune function and reduces transmission risk.</p>

                    <div class="info-box">
                        <strong>Clinical point:</strong>
                        A person with HIV who maintains an undetectable
                        viral load on effective ART does not sexually
                        transmit HIV (Undetectable = Untransmittable).
                    </div>
                `,
                revision: `
                    <ul>
                        <li>HIV is a retrovirus in the Lentivirus genus.</li>
                        <li>Its main target is the CD4 T lymphocyte.</li>
                        <li>Reverse transcriptase produces DNA from RNA.</li>
                        <li>Integrase inserts viral DNA into host DNA.</li>
                        <li>ART is the foundation of treatment.</li>
                        <li>Viral load monitors treatment response.</li>
                    </ul>
                `
            },

            {
                id: "hepatitis",
                title: "Hepatitis Viruses",
                detail: `
                    <p>Viral hepatitis is inflammation of the liver
                    caused by hepatotropic viruses.</p>

                    <h2>1. Major Hepatitis Viruses</h2>
                    <ul>
                        <li>HAV: Hepatitis A virus.</li>
                        <li>HBV: Hepatitis B virus.</li>
                        <li>HCV: Hepatitis C virus.</li>
                        <li>HDV: Hepatitis D virus.</li>
                        <li>HEV: Hepatitis E virus.</li>
                    </ul>

                    <h2>2. Transmission</h2>
                    <ul>
                        <li>HAV and HEV: mainly faecal-oral transmission.</li>
                        <li>HBV, HCV and HDV: principally blood and
                        other relevant body-fluid exposure.</li>
                    </ul>

                    <h2>3. Important Clinical Differences</h2>
                    <p>HAV and HEV commonly cause acute hepatitis.
                    HBV, HCV and HDV can cause chronic infection,
                    with important differences between them.</p>

                    <h2>4. Complications</h2>
                    <ul>
                        <li>Chronic hepatitis.</li>
                        <li>Liver fibrosis and cirrhosis.</li>
                        <li>Hepatocellular carcinoma.</li>
                        <li>Acute liver failure in some cases.</li>
                    </ul>

                    <h2>5. Prevention</h2>
                    <p>Prevention includes vaccination against hepatitis
                    A and B, safe blood screening, infection prevention,
                    safe injection practices and improved sanitation.</p>

                    <div class="info-box">
                        <strong>Important examination point:</strong>
                        HDV requires hepatitis B surface antigen for
                        its life cycle and therefore occurs in association
                        with HBV infection.
                    </div>
                `,
                revision: `
                    <ul>
                        <li>HAV and HEV: mainly faecal-oral.</li>
                        <li>HBV, HCV and HDV: mainly blood/body-fluid routes.</li>
                        <li>HBV has an effective vaccine.</li>
                        <li>HDV depends on HBV.</li>
                        <li>Chronic hepatitis can lead to cirrhosis
                        and liver cancer.</li>
                    </ul>
                `
            }
        ]
    },

    bacteriology: {
        name: "Bacteriology",
        icon: "🔬",
        description: "Study of bacteria and bacterial infections.",
        topics: [
            {
                id: "bacteria-intro",
                title: "Introduction to Bacteria",
                detail: `
                    <p>Bacteriology is the branch of microbiology
                    concerned with bacteria, their structure,
                    physiology, classification and diseases.</p>

                    <h2>1. General Characteristics</h2>
                    <ul>
                        <li>Bacteria are prokaryotic organisms.</li>
                        <li>They lack a membrane-bound nucleus.</li>
                        <li>They generally contain circular DNA.</li>
                        <li>They possess 70S ribosomes.</li>
                        <li>Most reproduce by binary fission.</li>
                    </ul>

                    <h2>2. Bacterial Structure</h2>
                    <ul>
                        <li>Cell wall: provides shape and structural support.</li>
                        <li>Cell membrane: controls movement of substances.</li>
                        <li>Cytoplasm: contains cellular components.</li>
                        <li>Nucleoid: contains bacterial DNA.</li>
                        <li>Ribosomes: synthesize proteins.</li>
                        <li>Capsule: may protect against phagocytosis.</li>
                        <li>Flagella: assist motility in many species.</li>
                    </ul>

                    <h2>3. Classification by Shape</h2>
                    <ul>
                        <li>Cocci: spherical bacteria.</li>
                        <li>Bacilli: rod-shaped bacteria.</li>
                        <li>Spiral forms: curved or helical bacteria.</li>
                    </ul>

                    <h2>4. Gram Staining</h2>
                    <p>Gram staining differentiates bacteria according
                    to differences in cell-wall structure.</p>

                    <ul>
                        <li>Gram-positive bacteria retain crystal violet
                        and appear purple.</li>
                        <li>Gram-negative bacteria are decolorized and
                        take up the counterstain, appearing pink/red.</li>
                    </ul>

                    <div class="info-box">
                        <strong>Clinical importance:</strong>
                        Bacterial identification supports selection of
                        appropriate antimicrobial therapy.
                    </div>
                `,
                revision: `
                    <ul>
                        <li>Bacteria are prokaryotes.</li>
                        <li>They contain 70S ribosomes.</li>
                        <li>Binary fission is the common reproductive method.</li>
                        <li>Gram-positive: thick peptidoglycan layer.</li>
                        <li>Gram-negative: thin peptidoglycan and outer membrane.</li>
                    </ul>
                `
            }
        ]
    },

    mycology: {
        name: "Mycology",
        icon: "🍄",
        description: "Study of fungi and fungal infections.",
        topics: [
            {
                id: "fungi-intro",
                title: "Introduction to Fungi",
                detail: `
                    <p>Mycology is the branch of microbiology concerned
                    with the study of fungi.</p>

                    <h2>1. General Characteristics</h2>
                    <ul>
                        <li>Fungi are eukaryotic organisms.</li>
                        <li>They possess a nucleus and membrane-bound organelles.</li>
                        <li>Their cell walls contain chitin and glucans.</li>
                        <li>Their cell membranes contain ergosterol.</li>
                        <li>They may reproduce sexually or asexually.</li>
                    </ul>

                    <h2>2. Classification by Form</h2>
                    <ul>
                        <li>Yeasts: usually unicellular fungi.</li>
                        <li>Moulds: multicellular fungi made of hyphae.</li>
                        <li>Dimorphic fungi: can exist in different forms
                        depending on environmental conditions.</li>
                    </ul>

                    <h2>3. Fungal Diseases</h2>
                    <p>Examples include candidiasis, aspergillosis,
                    cryptococcosis and dermatophytosis.</p>

                    <h2>4. Laboratory Diagnosis</h2>
                    <ul>
                        <li>Direct microscopy, including KOH preparations.</li>
                        <li>Fungal culture.</li>
                        <li>Histopathological examination.</li>
                        <li>Antigen and molecular tests where indicated.</li>
                    </ul>
                `,
                revision: `
                    <ul>
                        <li>Fungi are eukaryotic.</li>
                        <li>Cell wall: chitin and glucans.</li>
                        <li>Cell membrane: ergosterol.</li>
                        <li>Forms: yeasts, moulds and dimorphic fungi.</li>
                        <li>KOH microscopy can assist fungal diagnosis.</li>
                    </ul>
                `
            }
        ]
    },

    parasitology: {
        name: "Parasitology",
        icon: "🧬",
        description: "Study of parasites and parasitic infections.",
        topics: [
            {
                id: "parasites-intro",
                title: "Introduction to Parasitology",
                detail: `
                    <p>Parasitology is the study of organisms that live
                    in or on another organism, known as the host,
                    and obtain benefits at the host's expense.</p>

                    <h2>1. Major Groups</h2>
                    <ul>
                        <li>Protozoa: single-celled eukaryotic organisms.</li>
                        <li>Helminths: parasitic worms.</li>
                        <li>Ectoparasites: organisms living on the
                        external surface of the host.</li>
                    </ul>

                    <h2>2. Important Terminology</h2>
                    <ul>
                        <li>Definitive host: harbours the adult or
                        sexually reproducing stage.</li>
                        <li>Intermediate host: harbours larval or
                        asexual developmental stages.</li>
                        <li>Vector: transmits an infectious agent.</li>
                    </ul>

                    <h2>3. Transmission</h2>
                    <ul>
                        <li>Ingestion of contaminated food or water.</li>
                        <li>Vector bites.</li>
                        <li>Skin penetration.</li>
                        <li>Direct contact or other specific routes.</li>
                    </ul>

                    <h2>4. Laboratory Diagnosis</h2>
                    <ul>
                        <li>Stool microscopy.</li>
                        <li>Blood films.</li>
                        <li>Urine examination.</li>
                        <li>Antigen and molecular testing.</li>
                    </ul>
                `,
                revision: `
                    <ul>
                        <li>Major groups: protozoa, helminths and ectoparasites.</li>
                        <li>Definitive host: adult or sexual stage.</li>
                        <li>Intermediate host: larval or asexual stage.</li>
                        <li>Vectors transmit infectious agents.</li>
                        <li>Diagnosis depends on the parasite and specimen.</li>
                    </ul>
                `
            }
        ]
    }
};
// Load the expanded MBBS Virology library
subjects.virology.topics = virologyTopics;

// ======================================
// LOCAL STORAGE
// ======================================

const getSaved = (key) => {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
};

let bookmarks = getSaved("medmicro_bookmarks");
let completed = getSaved("medmicro_completed");

let currentSubject = "virology";
let currentTopic = 0;
let currentPage = "dashboard";


// ======================================
// PAGE NAVIGATION
// ======================================

const pages = {
    dashboard: document.getElementById("dashboardPage"),
    notes: document.getElementById("notesPage"),
    bookmarks: document.getElementById("bookmarksPage"),
    quiz: document.getElementById("quizPage")
};

function showPage(page) {
    Object.values(pages).forEach(item =>
        item.classList.add("hidden")
    );

    pages[page].classList.remove("hidden");
    currentPage = page;

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `[data-page="${page}"]`
    );

    if (activeButton) activeButton.classList.add("active");

    if (page === "bookmarks") renderBookmarks();
    if (page === "quiz") renderQuiz();
    if (page === "dashboard") renderDashboard();

    document.querySelector(".sidebar").classList.remove("open");
    window.scrollTo(0, 0);
}


// ======================================
// DASHBOARD
// ======================================

function renderDashboard() {
    const grid = document.getElementById("subjectGrid");

    grid.innerHTML = "";

    Object.entries(subjects).forEach(([key, subject]) => {
        const card = document.createElement("div");

        card.className = "subject-card";

        card.innerHTML = `
            <div class="subject-icon">${subject.icon}</div>
            <h3>${subject.name}</h3>
            <p>${subject.description}</p>
            <p>${subject.topics.length} available topics</p>
            <button data-open-subject="${key}">
                Explore subject →
            </button>
        `;

        grid.appendChild(card);
    });

    const totalTopics = Object.values(subjects)
        .reduce((sum, subject) => sum + subject.topics.length, 0);

    document.getElementById("topicCount").textContent = totalTopics;
    document.getElementById("completedCount").textContent = completed.length;
    document.getElementById("bookmarkCount").textContent = bookmarks.length;

   
// Display and restore the last studied topic
const recent = localStorage.getItem("medmicro_recent");
const recentContainer = document.getElementById("recentTopics");

recentContainer.innerHTML = "";

let recentData = null;

try {
    recentData = JSON.parse(recent);
} catch (error) {
    recentData = null;
}

if (recentData && recentData.subjectKey && recentData.topicId) {

    const subject = subjects[recentData.subjectKey];

    const topicIndex = subject
        ? subject.topics.findIndex(
            topic => topic.id === recentData.topicId
        )
        : -1;

    if (subject && topicIndex !== -1) {

        const resumeButton = document.createElement("button");

        resumeButton.className = "recent-topic-button";
        resumeButton.textContent =
            `${subject.name}: ${subject.topics[topicIndex].title} → Resume learning`;

        resumeButton.addEventListener("click", () => {
            currentSubject = recentData.subjectKey;
            currentTopic = topicIndex;

            showPage("notes");

            document.getElementById("subjectTitle").textContent =
                subject.name;

            renderTopicList();
            renderNote();
        });

        recentContainer.appendChild(resumeButton);

    } else {
        recentContainer.textContent =
            "No recently studied topics yet.";
    }

} else {
    recentContainer.textContent =
        "Open a study topic to see it here.";
}

updateProgress();
}


// ======================================
// OPEN SUBJECT
// ======================================

function openSubject(subjectKey) {
    currentSubject = subjectKey;
    currentTopic = 0;

    showPage("notes");

    document.getElementById("subjectTitle").textContent =
        subjects[subjectKey].name;

    renderTopicList();
    renderNote();
}


// ======================================
// TOPIC LIST
// ======================================

function renderTopicList() {
    const container = document.getElementById("topicList");

    container.innerHTML = "";

    subjects[currentSubject].topics.forEach((topic, index) => {
        const button = document.createElement("button");

        button.className = "topic-button";
        button.textContent = topic.title;

        if (index === currentTopic) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentTopic = index;
            renderTopicList();
            renderNote();
        });

        container.appendChild(button);
    });
}


// ======================================
// DISPLAY NOTES
// ======================================


// ======================================
// DAILY STUDY GOALS AND STREAK TRACKER
// ======================================

let dailyGoal = Number(localStorage.getItem("medmicro_daily_goal")) || 3;

let studyRecords = getSaved("medmicro_study_records");

function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function recordStudyActivity() {
    const today = getTodayDate();

    let todayRecord = studyRecords.find(
        record => record.date === today
    );

    if (!todayRecord) {
        todayRecord = {
            date: today,
            topics: []
        };

        studyRecords.push(todayRecord);
    }

    const topic = subjects[currentSubject].topics[currentTopic];

    if (!todayRecord.topics.includes(topic.id)) {
        todayRecord.topics.push(topic.id);
    }

    localStorage.setItem(
        "medmicro_study_records",
        JSON.stringify(studyRecords)
    );

    updateStudyGoals();
}

function calculateStudyStreak() {
    const studiedDates = studyRecords
        .filter(record => record.topics.length > 0)
        .map(record => record.date)
        .sort();

    if (studiedDates.length === 0) {
        return { current: 0, longest: 0 };
    }

    const dateSet = new Set(studiedDates);

    let longest = 0;
    let current = 0;

    studiedDates.forEach(date => {
        const previousDate = new Date(date + "T12:00:00");
        previousDate.setDate(previousDate.getDate() - 1);

        const previousKey = [
            previousDate.getFullYear(),
            String(previousDate.getMonth() + 1).padStart(2, "0"),
            String(previousDate.getDate()).padStart(2, "0")
        ].join("-");

        if (!dateSet.has(previousKey)) {
            let streak = 1;
            const nextDate = new Date(date + "T12:00:00");

            while (true) {
                nextDate.setDate(nextDate.getDate() + 1);

                const nextKey = [
                    nextDate.getFullYear(),
                    String(nextDate.getMonth() + 1).padStart(2, "0"),
                    String(nextDate.getDate()).padStart(2, "0")
                ].join("-");

                if (!dateSet.has(nextKey)) break;

                streak++;
            }

            longest = Math.max(longest, streak);
        }
    });

    const today = getTodayDate();
    const yesterdayDate = new Date(today + "T12:00:00");
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);

    const yesterday = [
        yesterdayDate.getFullYear(),
        String(yesterdayDate.getMonth() + 1).padStart(2, "0"),
        String(yesterdayDate.getDate()).padStart(2, "0")
    ].join("-");

    let currentStart = dateSet.has(today)
        ? today
        : yesterday;

    if (dateSet.has(currentStart)) {
        current = 1;

        const checkDate = new Date(currentStart + "T12:00:00");

        while (true) {
            checkDate.setDate(checkDate.getDate() - 1);

            const checkKey = [
                checkDate.getFullYear(),
                String(checkDate.getMonth() + 1).padStart(2, "0"),
                String(checkDate.getDate()).padStart(2, "0")
            ].join("-");

            if (!dateSet.has(checkKey)) break;

            current++;
        }
    }

    return { current, longest };
}


// ======================================
// WEEKLY STUDY CALENDAR
// ======================================

function renderWeeklyCalendar() {

    const calendar = document.getElementById("weeklyCalendar");
    const summary = document.getElementById("weeklyStudySummary");

    const today = new Date();

    // Find Monday of the current week
    const monday = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const dayOffset = (monday.getDay() + 6) % 7;
    monday.setDate(monday.getDate() - dayOffset);

    const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    let totalTopics = 0;
    let activeDays = 0;

    calendar.innerHTML = "";

    for (let i = 0; i < 7; i++) {

        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        const dateKey = `${year}-${month}-${day}`;

        const record = studyRecords.find(
            item => item.date === dateKey
        );

        const topicCount = record ? record.topics.length : 0;

        totalTopics += topicCount;

        if (topicCount > 0) {
            activeDays++;
        }

        const isToday = dateKey === getTodayDate();

        const dayCard = document.createElement("div");
        dayCard.className = "calendar-day";

        if (isToday) {
            dayCard.classList.add("today");
        }

        const barHeight = topicCount > 0
            ? Math.min(topicCount * 12, 55)
            : 5;

        dayCard.innerHTML = `
            <span class="day-name">${dayNames[i]}</span>

            <span class="day-date">${date.getDate()}</span>

            <div class="day-activity">
                <div
                    class="activity-bar ${topicCount > 0 ? "active" : ""}"
                    style="height: ${barHeight}px;"
                ></div>
            </div>

            <span class="day-count">
                ${topicCount} ${topicCount === 1 ? "topic" : "topics"}
            </span>
        `;

        calendar.appendChild(dayCard);
    }

    summary.textContent =
        `${totalTopics} topics studied across ${activeDays} active days this week.`;
}
function updateStudyGoals() {
    const today = getTodayDate();

    const todayRecord = studyRecords.find(
        record => record.date === today
    );

    const studiedToday = todayRecord
        ? todayRecord.topics.length
        : 0;

    const percentage = Math.min(
        Math.round((studiedToday / dailyGoal) * 100),
        100
    );

    document.getElementById("dailyGoalInput").value = dailyGoal;

    document.getElementById("dailyGoalBar").style.width =
        percentage + "%";

    document.getElementById("dailyGoalStatus").textContent =
        `${studiedToday} of ${dailyGoal} topics completed today`;

    const streak = calculateStudyStreak();

    document.getElementById("currentStreak").textContent =
        streak.current;

    document.getElementById("longestStreak").textContent =
        streak.longest;
        // Refresh the weekly study calendar
renderWeeklyCalendar();
}
        

function saveDailyGoal() {
    const input = document.getElementById("dailyGoalInput");
    const newGoal = Number(input.value);

    if (!Number.isInteger(newGoal) || newGoal < 1 || newGoal > 20) {
        alert("Please enter a daily goal between 1 and 20 topics.");
        input.value = dailyGoal;
        return;
    }

    dailyGoal = newGoal;

    localStorage.setItem(
        "medmicro_daily_goal",
        dailyGoal
    );

    updateStudyGoals();
}
function renderNote() {
    const topic = subjects[currentSubject].topics[currentTopic];
        // Record today's study activity
    recordStudyActivity();

    const saved = bookmarks.includes(topic.id);
    const isCompleted = completed.includes(topic.id);

    document.getElementById("topicCategory").textContent =
        subjects[currentSubject].name.toUpperCase();

    document.getElementById("noteContent").innerHTML = `
        <h1>${topic.title}</h1>

        <h2>Detailed Study Notes</h2>
        ${topic.detail}

        <div class="revision-box">
            <h3>📌 High-Yield Revision Summary</h3>
            ${topic.revision}
        </div>
    `;

    document.getElementById("bookmarkBtn").textContent =
        saved ? "★ Bookmarked" : "☆ Bookmark";

    document.getElementById("completeBtn").textContent =
        isCompleted ? "✓ Completed" : "Mark as completed";

    const nextButton = document.getElementById("nextTopicBtn");

    nextButton.disabled =
        currentTopic === subjects[currentSubject].topics.length - 1;

    nextButton.style.opacity = nextButton.disabled ? "0.5" : "1";

   // Save the last studied topic
localStorage.setItem(
    "medmicro_recent",
    JSON.stringify({
        subjectKey: currentSubject,
        topicId: topic.id
    })
);
}


// ======================================
// BOOKMARK FUNCTION
// ======================================

function toggleBookmark() {
    const topic = subjects[currentSubject].topics[currentTopic];

    if (bookmarks.includes(topic.id)) {
        bookmarks = bookmarks.filter(id => id !== topic.id);
    } else {
        bookmarks.push(topic.id);
    }

    localStorage.setItem(
        "medmicro_bookmarks",
        JSON.stringify(bookmarks)
    );

    renderNote();
    updateStats();
}


// ======================================
// COMPLETION FUNCTION
// ======================================

function toggleComplete() {
    const topic = subjects[currentSubject].topics[currentTopic];

    if (completed.includes(topic.id)) {
        completed = completed.filter(id => id !== topic.id);
    } else {
        completed.push(topic.id);
    }

    localStorage.setItem(
        "medmicro_completed",
        JSON.stringify(completed)
    );

    renderNote();
    updateStats();
}

function updateStats() {
    document.getElementById("completedCount").textContent =
        completed.length;

    document.getElementById("bookmarkCount").textContent =
        bookmarks.length;
updateProgress();
}
// ======================================
// STUDENT LEARNING PROGRESS
// ======================================

function updateProgress() {

    // Calculate the total number of available topics
    const totalTopics = Object.values(subjects)
        .reduce((sum, subject) => sum + subject.topics.length, 0);

    // Get the number of completed topics
    const completedTopics = completed.length;

    // Calculate the topics remaining
    const remainingTopics = Math.max(
        totalTopics - completedTopics,
        0
    );

    // Calculate the completion percentage
    const percentage = totalTopics > 0
        ? Math.min(
            Math.round((completedTopics / totalTopics) * 100),
            100
        )
        : 0;

    // Display the percentage
    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    // Update the progress bar
    document.getElementById("progressBar").style.width =
        percentage + "%";

    // Display completed and remaining topics
    document.getElementById("progressCompleted").textContent =
        completedTopics;

    document.getElementById("progressRemaining").textContent =
        remainingTopics;
}



// ======================================
// NEXT TOPIC
// ======================================

function nextTopic() {
    if (
        currentTopic <
        subjects[currentSubject].topics.length - 1
    ) {
        currentTopic++;
        renderTopicList();
        renderNote();
    }
}


// ======================================
// BOOKMARK PAGE
// ======================================

function renderBookmarks() {
    const container = document.getElementById("bookmarkList");

    container.innerHTML = "";

    let found = 0;

    Object.entries(subjects).forEach(([subjectKey, subject]) => {
        subject.topics.forEach((topic, index) => {
            if (bookmarks.includes(topic.id)) {
                found++;

                const item = document.createElement("div");
                item.className = "saved-topic";

                const title = document.createElement("strong");
                title.textContent = `${subject.name}: ${topic.title}`;

                const button = document.createElement("button");
                button.textContent = "Open topic →";

                button.addEventListener("click", () => {
                    currentSubject = subjectKey;
                    currentTopic = index;
                    showPage("notes");
                    document.getElementById("subjectTitle").textContent =
                        subject.name;
                    renderTopicList();
                    renderNote();
                });

                item.append(title, button);
                container.appendChild(item);
            }
        });
    });

    if (!found) {
        container.textContent = "You have not bookmarked any topics yet.";
    }
}


// ======================================
// MCQ QUESTION BANK
// ======================================

// Load questions from virology-library.js
const questions = virologyQuestions;
let questionIndex = 0;
let quizScore = 0;
let answered = false;

function renderQuiz() {
    questionIndex = 0;
    quizScore = 0;
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById("quizContent");
    const question = questions[questionIndex];

    answered = false;

    container.innerHTML = `
        <p>QUESTION ${questionIndex + 1} OF ${questions.length}</p>
        <h2>${question.question}</h2>
        <div id="quizOptions"></div>
        <div id="quizFeedback"></div>
        <p id="quizScore">Score: ${quizScore}</p>
    `;

    const options = document.getElementById("quizOptions");

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        options.appendChild(button);
    });

    document.getElementById("nextQuestion").textContent =
        questionIndex === questions.length - 1
            ? "Finish quiz"
            : "Next question →";
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const question = questions[questionIndex];
    const options = document.querySelectorAll(".quiz-option");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    if (selected === question.answer) {
        quizScore++;
    } else {
        selectedButton.classList.add("incorrect");
    }

    document.getElementById("quizFeedback").innerHTML = `
        <div class="info-box">
            <strong>
                ${selected === question.answer ? "Correct!" : "Incorrect"}
            </strong>
            <p>${question.explanation}</p>
        </div>
    `;

    document.getElementById("quizScore").textContent =
        `Score: ${quizScore}`;
}

function nextQuestion() {

    if (questionIndex === questions.length - 1 && answered) {
        questionIndex = 0;
        quizScore = 0;
        showQuestion();
        return;
    }

    if (!answered) {
        document.getElementById("quizFeedback").textContent =
            "Please select an answer first.";
        return;
    }

    questionIndex++;

    if (questionIndex < questions.length) {
        showQuestion();
    }
}


// ========================================
// TOPIC SEARCH FUNCTION
// ========================================


function searchStudyTopics() {
    const searchInput = document.getElementById("topicSearchInput");
    const resultsContainer = document.getElementById("topicSearchResults");

    const searchTerm = searchInput.value.trim().toLowerCase();

    resultsContainer.innerHTML = "";

    if (searchTerm === "") {
        resultsContainer.innerHTML =
            "<p>Start typing to find a study topic.</p>";
        return;
    }

    let matches = [];

    Object.entries(subjects).forEach(([subjectKey, subject]) => {
        subject.topics.forEach((topic, topicIndex) => {

            // Search topic title, detailed notes and revision notes
            const searchableContent = (
                topic.title + " " +
                topic.detail + " " +
                (topic.revision || "")
            ).replace(/<[^>]*>/g, " ").toLowerCase();

            if (searchableContent.includes(searchTerm)) {
                matches.push({
                    subjectKey,
                    subjectName: subject.name,
                    topicTitle: topic.title,
                    topicIndex
                });
            }
        });
    });

    if (matches.length === 0) {
        resultsContainer.innerHTML =
            '<p class="topic-search-empty">No matching topics found. Try another keyword.</p>';
        return;
    }

    matches.forEach(match => {
        const result = document.createElement("button");
        result.type = "button";
        result.className = "topic-search-result";

        const title = document.createElement("h4");
        title.textContent = match.topicTitle;

        const subject = document.createElement("p");
        subject.textContent = match.subjectName;

        result.appendChild(title);
        result.appendChild(subject);

        result.addEventListener("click", () => {
            currentSubject = match.subjectKey;
            currentTopic = match.topicIndex;

            showPage("notes");

            document.getElementById("subjectTitle").textContent =
                subjects[match.subjectKey].name;

            renderTopicList();
            renderNote();
        });

        resultsContainer.appendChild(result);
    });
}


// ======================================
// EVENT LISTENERS
// ======================================
// DAILY STUDY GOAL BUTTON
document.getElementById("saveGoalBtn").addEventListener("click", saveDailyGoal);
// TOPIC SEARCH
document.getElementById("topicSearchInput").addEventListener("input", searchStudyTopics);
document.querySelectorAll("[data-subject]").forEach(button => {
    button.addEventListener("click", () => {
        openSubject(button.dataset.subject);
    });
});

document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

document.getElementById("subjectGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-open-subject]");

    if (button) {
        openSubject(button.dataset.openSubject);
    }
});

document.getElementById("startLearning").addEventListener("click", () => {
    openSubject("virology");
});

document.getElementById("backHome").addEventListener("click", () => {
    showPage("dashboard");
});

document.getElementById("bookmarkBtn").addEventListener("click", toggleBookmark);

document.getElementById("completeBtn").addEventListener("click", toggleComplete);

document.getElementById("nextTopicBtn").addEventListener("click", nextTopic);

document.getElementById("nextQuestion").addEventListener("click", nextQuestion);

document.getElementById("menuToggle").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("open");
});


// ======================================
// INITIALIZE APPLICATION
// ======================================

renderDashboard();
updateStudyGoals();