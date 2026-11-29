/* =========================================
   PAGE CONFIGURATION
   ========================================= */

const pageConfig = {

    home: {
        title: "Home",
        path: "jack.london / portfolio / home"
    },

    skills: {
        title: "Skills",
        path: "jack.london / portfolio / skills"
    },

    experience: {
        title: "Experience",
        path: "jack.london / portfolio / experience"
    },

    projects: {
        title: "Projects",
        path: "jack.london / portfolio / projects"
    },

    education: {
        title: "Education",
        path: "jack.london / portfolio / education"
    },

    activities: {
        title: "Activities",
        path: "jack.london / portfolio / activities"
    }

};


/* =========================================
   ELEMENT REFERENCES
   ========================================= */

const pageNavigation =
    document.querySelectorAll(".page-nav");

const sidebarNavigation =
    document.querySelector(".sidebar-nav");

const internalPageLinks =
    document.querySelectorAll(".internal-page-link");

const pages =
    document.querySelectorAll(".page-view");

const workspaceTabs =
    document.getElementById("workspaceTabs");

const workspaceHeader =
    document.querySelector(".workspace-header");

const workspaceTitle =
    document.getElementById("workspaceTitle");

const workspacePath =
    document.getElementById("workspacePath");

const workspaceContent =
    document.querySelector(".workspace-content");


let activePageName = null;
let sectionObserver = null;

let sectionScrollHandler = null;
let sectionScrollFrame = null;

let pageTransitionId = 0;

let workspaceScrollAnimation = null;

let isProgrammaticScroll = false;


/* =========================================
   SETUP SIDEBAR INDICATOR
   ========================================= */

function setupSidebarIndicator() {

    if (!sidebarNavigation) {
        return;
    }


    let indicator =
        sidebarNavigation.querySelector(
            ".sidebar-nav-indicator"
        );


    if (!indicator) {

        indicator =
            document.createElement(
                "div"
            );


        indicator.classList.add(
            "sidebar-nav-indicator"
        );


        sidebarNavigation.prepend(
            indicator
        );

    }


    requestAnimationFrame(
        () => {

            const activeButton =
                sidebarNavigation.querySelector(
                    ".page-nav.active"
                );


            if (activeButton) {

                moveSidebarIndicator(
                    activeButton,
                    false
                );

            }

        }
    );

}


/* =========================================
   MOVE SIDEBAR INDICATOR
   ========================================= */

function moveSidebarIndicator(
    button,
    animate = true
) {

    if (
        !sidebarNavigation ||
        !button
    ) {
        return;
    }


    const indicator =
        sidebarNavigation.querySelector(
            ".sidebar-nav-indicator"
        );


    if (!indicator) {
        return;
    }


    indicator.style.transition =
        animate
            ? "transform 220ms ease, height 220ms ease"
            : "none";


    indicator.style.height =
        `${button.offsetHeight}px`;


    indicator.style.transform =
        `translateY(${button.offsetTop}px)`;

}


/* =========================================
   OPEN PAGE
   ========================================= */

function openPage(
    pageName,
    animate = false,
    targetSectionId = null,
    skipExitAnimation = false
) {

    const selectedPage =
        document.querySelector(
            `.page-view[data-page="${pageName}"]`
        );


    if (!selectedPage) {
        return;
    }


    if (
        pageName === activePageName &&
        selectedPage.classList.contains(
            "active"
        )
    ) {
        if (targetSectionId) {
            scrollToSection(targetSectionId);
        }
        return;
    }


    let selectedNavigationButton =
        null;


    pageNavigation.forEach(
        button => {

            const isActive =
                button.dataset.page ===
                pageName;


            button.classList.toggle(
                "active",
                isActive
            );


            if (isActive) {

                selectedNavigationButton =
                    button;

            }

        }
    );


    if (selectedNavigationButton) {

        moveSidebarIndicator(
            selectedNavigationButton,
            animate
        );

    }


    const config =
        pageConfig[pageName];


    pageTransitionId++;


    const transitionId =
        pageTransitionId;


    const switchPage = () => {

        if (
            transitionId !==
            pageTransitionId
        ) {
            return;
        }


        pages.forEach(
            page => {

                page.classList.remove(
                    "active"
                );

            }
        );


        selectedPage.classList.add(
            "active"
        );


        activePageName =
            pageName;


        if (config) {

            workspaceTitle.textContent =
                config.title;

            workspacePath.textContent =
                config.path;

        }


        workspaceContent.scrollTop =
            0;


        buildTabs(
            selectedPage
        );


        setupSectionObserver(
            selectedPage
        );

        if (targetSectionId) {
            requestAnimationFrame(() => {
                if (transitionId === pageTransitionId) {
                    scrollToSection(targetSectionId);
                }
            });
        }


        if (!animate) {

            workspaceContent.classList.remove(
                "workspace-switching",
                "workspace-entering",
                "workspace-entering-active"
            );


            workspaceHeader.classList.remove(
                "workspace-meta-switching",
                "workspace-meta-entering",
                "workspace-meta-entering-active"
            );


            workspaceTabs.classList.remove(
                "workspace-meta-switching",
                "workspace-meta-entering",
                "workspace-meta-entering-active"
            );


            return;

        }


        workspaceContent.classList.remove(
            "workspace-switching"
        );


        workspaceContent.classList.add(
            "workspace-entering"
        );


        workspaceHeader.classList.remove(
            "workspace-meta-switching"
        );


        workspaceTabs.classList.remove(
            "workspace-meta-switching"
        );


        workspaceHeader.classList.add(
            "workspace-meta-entering"
        );


        workspaceTabs.classList.add(
            "workspace-meta-entering"
        );


        void workspaceContent.offsetWidth;
        void workspaceHeader.offsetWidth;
        void workspaceTabs.offsetWidth;


        requestAnimationFrame(
            () => {

                if (
                    transitionId !==
                    pageTransitionId
                ) {
                    return;
                }


                workspaceContent.classList.add(
                    "workspace-entering-active"
                );


                workspaceHeader.classList.add(
                    "workspace-meta-entering-active"
                );


                workspaceTabs.classList.add(
                    "workspace-meta-entering-active"
                );


                setTimeout(
                    () => {

                        if (
                            transitionId !==
                            pageTransitionId
                        ) {
                            return;
                        }


                        workspaceContent.classList.remove(
                            "workspace-entering",
                            "workspace-entering-active"
                        );


                        workspaceHeader.classList.remove(
                            "workspace-meta-entering",
                            "workspace-meta-entering-active"
                        );


                        workspaceTabs.classList.remove(
                            "workspace-meta-entering",
                            "workspace-meta-entering-active"
                        );

                    },
                    400
                );

            }
        );

    };


    // First load uses the existing entrance animation without an exit transition.
    if (!animate || skipExitAnimation) {

        switchPage();

        return;

    }


    workspaceContent.classList.remove(
        "workspace-entering",
        "workspace-entering-active"
    );


    workspaceHeader.classList.remove(
        "workspace-meta-entering",
        "workspace-meta-entering-active"
    );


    workspaceTabs.classList.remove(
        "workspace-meta-entering",
        "workspace-meta-entering-active"
    );


    workspaceContent.classList.add(
        "workspace-switching"
    );


    workspaceHeader.classList.add(
        "workspace-meta-switching"
    );


    workspaceTabs.classList.add(
        "workspace-meta-switching"
    );


    setTimeout(
        switchPage,
        275
    );

}


/* =========================================
   BUILD TOP TABS
   ========================================= */

function buildTabs(page) {

    workspaceTabs.innerHTML = "";


    const indicator =
        document.createElement(
            "div"
        );


    indicator.classList.add(
        "workspace-tab-indicator"
    );


    workspaceTabs.appendChild(
        indicator
    );


    const sections =
        page.querySelectorAll(
            ".page-section[data-tab]"
        );


    sections.forEach(
        (section, index) => {

            const button =
                document.createElement(
                    "button"
                );


            button.classList.add(
                "workspace-tab"
            );


            button.dataset.sectionId =
                section.id;


            button.textContent =
                section.dataset.tab;


            if (index === 0) {

                button.classList.add(
                    "active"
                );

            }


            button.addEventListener(
                "click",
                () => {

                    scrollToSection(
                        section.id
                    );

                }
            );


            workspaceTabs.appendChild(
                button
            );

        }
    );


    requestAnimationFrame(
        () => {

            const activeTab =
                workspaceTabs.querySelector(
                    ".workspace-tab.active"
                );


            if (activeTab) {

                moveTabIndicator(
                    activeTab,
                    false
                );

            }

        }
    );

}


/* =========================================
   MOVE TOP TAB INDICATOR
   ========================================= */

function moveTabIndicator(
    tab,
    animate = true
) {

    const indicator =
        workspaceTabs.querySelector(
            ".workspace-tab-indicator"
        );


    if (!indicator || !tab) {
        return;
    }


    const containerRect =
        workspaceTabs.getBoundingClientRect();


    const tabRect =
        tab.getBoundingClientRect();


    const left =
        tabRect.left -
        containerRect.left +
        workspaceTabs.scrollLeft;


    const sidePadding =
        12;


    indicator.style.transition =
        animate
            ? "left 180ms ease, width 180ms ease"
            : "none";


    indicator.style.left =
        `${left + sidePadding}px`;


    indicator.style.width =
        `${tabRect.width - (sidePadding * 2)}px`;

}


/* =========================================
   SCROLL TO SECTION
   ========================================= */

function scrollToSection(
    sectionId,
    duration = 500
) {

    const section =
        document.getElementById(
            sectionId
        );


    if (
        !section ||
        !workspaceContent
    ) {
        return;
    }


    const activeSectionId = section.closest(".page-section[data-tab]")?.id || sectionId;

    isProgrammaticScroll =
        true;


    setActiveTabBySection(
        activeSectionId
    );


    const contentRect =
        workspaceContent
            .getBoundingClientRect();


    const sectionRect =
        section
            .getBoundingClientRect();


    const startScroll =
        workspaceContent.scrollTop;


    const targetScroll =
        startScroll +
        sectionRect.top -
        contentRect.top -
        18;


    const maxScroll =
        workspaceContent.scrollHeight -
        workspaceContent.clientHeight;


    const finalTarget =
        Math.max(
            0,
            Math.min(
                targetScroll,
                maxScroll
            )
        );


    animateWorkspaceScroll(
        startScroll,
        finalTarget,
        duration,
        activeSectionId
    );

}


/* =========================================
   ANIMATE WORKSPACE SCROLL
   ========================================= */

function animateWorkspaceScroll(
    start,
    target,
    duration,
    sectionId
) {

    if (
        workspaceScrollAnimation
    ) {

        cancelAnimationFrame(
            workspaceScrollAnimation
        );


        workspaceScrollAnimation =
            null;

    }


    const distance =
        target - start;


    if (
        duration <= 0 || Math.abs(distance) < 1
    ) {

        workspaceContent.scrollTop =
            target;


        setActiveTabBySection(
            sectionId
        );


        isProgrammaticScroll =
            false;


        return;

    }


    const startTime =
        performance.now();


    function animationStep(
        currentTime
    ) {

        const elapsed =
            currentTime -
            startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const easedProgress =
            progress < 0.5

                ? 4 *
                  progress *
                  progress *
                  progress

                : 1 -
                  Math.pow(
                      -2 * progress + 2,
                      3
                  ) / 2;


        workspaceContent.scrollTop =
            start +
            distance *
            easedProgress;


        if (
            progress < 1
        ) {

            workspaceScrollAnimation =
                requestAnimationFrame(
                    animationStep
                );

        }
        else {

            workspaceContent.scrollTop =
                target;


            workspaceScrollAnimation =
                null;


            setActiveTabBySection(
                sectionId
            );


            isProgrammaticScroll =
                false;

        }

    }


    workspaceScrollAnimation =
        requestAnimationFrame(
            animationStep
        );

}


/* =========================================
   SET ACTIVE TOP TAB
   ========================================= */

function setActiveTabBySection(
    sectionId
) {

    const tabs =
        workspaceTabs.querySelectorAll(
            ".workspace-tab"
        );


    let selectedTab =
        null;


    tabs.forEach(
        tab => {

            const isActive =
                tab.dataset.sectionId ===
                sectionId;


            tab.classList.toggle(
                "active",
                isActive
            );


            if (isActive) {

                selectedTab =
                    tab;

            }

        }
    );


    if (selectedTab) {

        moveTabIndicator(
            selectedTab
        );

    }

}


/* =========================================
   WATCH SECTIONS WHILE SCROLLING
   ========================================= */

function setupSectionObserver(
    page
) {

    /* =====================================
       REMOVE PREVIOUS LISTENER
       ===================================== */

    if (
        sectionScrollHandler &&
        workspaceContent
    ) {

        workspaceContent.removeEventListener(
            "scroll",
            sectionScrollHandler
        );

    }


    if (
        sectionScrollFrame
    ) {

        cancelAnimationFrame(
            sectionScrollFrame
        );

        sectionScrollFrame =
            null;

    }


    /* =====================================
       GET PAGE SECTIONS
       ===================================== */

    const sections =
        Array.from(
            page.querySelectorAll(
                ".page-section[data-tab]"
            )
        );


    if (
        sections.length === 0
    ) {

        return;

    }


    /* =====================================
       FIND CURRENT SECTION
       ===================================== */

    const updateActiveSection =
        () => {

            if (
                isProgrammaticScroll
            ) {

                return;

            }


            const contentRect =
                workspaceContent
                    .getBoundingClientRect();


            /*
                Activation line inside the
                scrolling workspace.

                A section becomes active once
                it reaches roughly 20% from
                the top of the viewport.
            */

            const activationPoint =
                contentRect.top +
                Math.min(
                    120,
                    contentRect.height * 0.20
                );


            let activeSection =
                sections[0];


            sections.forEach(
                section => {

                    const rect =
                        section
                            .getBoundingClientRect();


                    /*
                        Use the last section
                        whose top has crossed
                        the activation line.
                    */

                    if (
                        rect.top <=
                        activationPoint
                    ) {

                        activeSection =
                            section;

                    }

                }
            );


            /*
                Handle the very bottom of
                the page.

                This guarantees the final
                tab becomes active even if
                its section cannot scroll
                all the way to the
                activation point.
            */

            const atBottom =
                workspaceContent.scrollTop +
                workspaceContent.clientHeight >=
                workspaceContent.scrollHeight - 2;


            if (
                atBottom
            ) {

                activeSection =
                    sections[
                        sections.length - 1
                    ];

            }


            if (
                activeSection
            ) {

                setActiveTabBySection(
                    activeSection.id
                );

            }

        };


    /* =====================================
       SCROLL HANDLER
       ===================================== */

    sectionScrollHandler =
        () => {

            if (
                sectionScrollFrame
            ) {

                return;

            }


            sectionScrollFrame =
                requestAnimationFrame(
                    () => {

                        sectionScrollFrame =
                            null;


                        updateActiveSection();

                    }
                );

        };


    workspaceContent.addEventListener(
        "scroll",
        sectionScrollHandler,
        {
            passive: true
        }
    );


    /* =====================================
       INITIAL STATE
       ===================================== */

    updateActiveSection();

}

/* =========================================
   SIDEBAR NAVIGATION
   ========================================= */

pageNavigation.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                openPage(
                    button.dataset.page,
                    true
                );

            }
        );

    }
);


/* =========================================
   INTERNAL PAGE LINKS
   ========================================= */

internalPageLinks.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                openPage(
                    button.dataset.page,
                    true,
                    button.dataset.sectionId || null
                );

            }
        );

    }
);


/* =========================================
   SIDEBAR RESIZE POSITION
   ========================================= */

window.addEventListener(
    "resize",
    () => {

        const activeButton =
            sidebarNavigation?.querySelector(
                ".page-nav.active"
            );


        if (activeButton) {

            moveSidebarIndicator(
                activeButton,
                false
            );

        }

    }
);


/* =========================================
   INITIALIZE
   ========================================= */

setupSidebarIndicator();


/* =========================================
   INITIALIZE SKILLS
   ========================================= */

buildAISkillsCards();

buildProgrammingLanguageCards();

buildFrameworkCards();

buildToolsCards();

buildAdditionalSkillsCards();


/* =========================================
   INITIALIZE EXPERIENCE
   ========================================= */

buildExperiences();


/* =========================================
   INITIALIZE PROJECTS
   ========================================= */

buildProjects();


/* =========================================
   INITIALIZE EDUCATION
   ========================================= */

buildEducation();

buildCertifications();


/* =========================================
   OPEN INITIAL PAGE
   ========================================= */

const initialPage = window.location.hash.slice(1).toLowerCase();
openPage(
    Object.prototype.hasOwnProperty.call(pageConfig, initialPage) ? initialPage : "home",
    true,
    null,
    true
);

window.addEventListener("hashchange", () => {
    const page = window.location.hash.slice(1).toLowerCase();
    if (Object.prototype.hasOwnProperty.call(pageConfig, page)) {
        openPage(page, false);
    }
});