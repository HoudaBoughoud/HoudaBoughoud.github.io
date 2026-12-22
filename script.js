
(function () {
    var rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Animation du sous-titre
    var R = [
        "Ingénieure Digital & Intelligence Artificielle",
        "IA appliquée à la santé",
        "Data Science & Développement"
    ];

    var i = 0, n = 0, d = false;
    var el = document.getElementById("sub");

    function ty() {
        if (!el) return;

        var t = R[i];

        if (rm) {
            el.textContent = t;
            return;
        }

        n += d ? -1 : 1;
        el.textContent = t.slice(0, n);

        var s = d ? 30 : 65;

        if (!d && n === t.length) {
            d = true;
            s = 1700;
        } else if (d && n === 0) {
            d = false;
            i = (i + 1) % R.length;
            s = 300;
        }

        setTimeout(ty, s);
    }

    if (el) ty();

    // Animation du portrait
    var fr = document.getElementById("fr");

    if (fr) {
        window.addEventListener("pointermove", function (e) {
            if (rm) return;

            fr.style.transform =
                "rotateY(" + ((e.clientX / innerWidth - 0.5) * 6) +
                "deg) rotateX(" + ((e.clientY / innerHeight - 0.5) * -4) +
                "deg)";
        });
    }

    // Animation du nom
    var nm = document.getElementById("nm");
    var li = 0;

    if (nm && nm.dataset.t) {
        nm.setAttribute("aria-label", "Houda Boughoud");

        nm.innerHTML = nm.dataset.t.split("|").map(function (w) {
            return '<span class="w" aria-hidden="true">' +
                w.split("").map(function (c) {
                    return '<span class="l" style="--i:' +
                        (li++) + '">' + c + '</span>';
                }).join("") +
                '</span>';
        }).join("<br>");
    }

    // Formulaire de contact
    var fm = document.getElementById("fm");
    var fs = document.getElementById("fs");

    if (fm && fs) {
        fm.addEventListener("submit", function (e) {
            e.preventDefault();

            var nom = document.getElementById("fn");
            var email = document.getElementById("fe");
            var message = document.getElementById("fmsg");

            if (!nom || !email || !message) return;

            var n = nom.value.trim();
            var m = email.value.trim();
            var t = message.value.trim();

            if (!n || !t || !/^\S+@\S+\.\S+$/.test(m)) {
                fs.textContent =
                    "Complétez les trois champs avec une adresse e-mail valide.";
                return;
            }

            var b = t + "\n\n—\n" + n + "\n" + m;
            var sujet = "Message depuis votre portfolio – " + n;

            var url = "https://mail.google.com/mail/?view=cm&fs=1"
                + "&to=" + encodeURIComponent("boughoudh@gmail.com")
                + "&su=" + encodeURIComponent(sujet)
                + "&body=" + encodeURIComponent(b);

            fs.textContent = "Ouverture de Gmail...";
            window.location.href = url;
        });
    }

    // Apparition progressive des sections
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("on");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.06 });

        document.querySelectorAll(".rv").forEach(function (s) {
            io.observe(s);
        });
    } else {
        document.querySelectorAll(".rv").forEach(function (s) {
            s.classList.add("on");
        });
    }

})();

// Mode sombre
var themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        var dark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = dark
            ? "☀️ Mode clair"
            : "🌙 Mode sombre";
    });
}

// Menu mobile
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        var ouvert = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", ouvert);
        menuToggle.setAttribute("aria-expanded", ouvert);
        menuToggle.setAttribute(
            "aria-label",
            ouvert ? "Fermer le menu" : "Ouvrir le menu"
        );
    });

    // Fermer le menu après avoir choisi une rubrique
    navLinks.querySelectorAll("a").forEach(function (lien) {
        lien.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        });
    });
}
