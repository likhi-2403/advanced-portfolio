// =========================
// THEME SWITCHER
// =========================

const themeToggle =
    document.getElementById(
        "theme-toggle"
    );

// Load saved theme

const savedTheme =
    localStorage.getItem(
        "theme"
    );

if (savedTheme === "dark") {

    document.body.classList.add(
        "dark-theme"
    );

    themeToggle.innerHTML =
        "☀️";
}

// Toggle Theme

themeToggle.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark-theme"
        );

        if (
            document.body.classList.contains(
                "dark-theme"
            )
        ) {

            localStorage.setItem(
                "theme",
                "dark"
            );

            themeToggle.innerHTML =
                "☀️";

        } else {

            localStorage.setItem(
                "theme",
                "light"
            );

            themeToggle.innerHTML =
                "🌙";
        }
    }
);

// =========================
// ACTIVE NAVIGATION
// =========================

const sections =
    document.querySelectorAll(
        "section"
    );

const navLinks =
    document.querySelectorAll(
        ".navbar__menu a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.clientHeight;

            if (
                pageYOffset >=
                sectionTop
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );
            }
        });

        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute(
                    "href"
                ) ===
                "#" + current
            ) {

                link.classList.add(
                    "active"
                );
            }
        });
    }
);

// =========================
// SMOOTH SCROLL
// =========================

document
    .querySelectorAll(
        '.navbar__menu a'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            'click',
            function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute(
                            'href'
                        )
                    );

                target.scrollIntoView({

                    behavior:
                        'smooth'
                });
            }
        );
    });

// =========================
// CONSOLE MESSAGE
// =========================

console.log(
    "Advanced Portfolio Loaded Successfully!"
);