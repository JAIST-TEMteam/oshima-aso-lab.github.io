const { lang } = document.documentElement;
const { roster } = document.body.dataset;
const categoryNav = document.querySelector("#categories");
const directory = document.querySelector("#directory");
const status = document.querySelector("#load-status");
status.hidden = false;
const labels = {
    ja: {
        categories: {
            faculty: "教員",
            researchers: "研究員",
            doctoral: "博士後期課程",
            masters: "博士前期課程",
            other: "その他のメンバー",
        },
        research: "研究テーマ",
        unknown: "未確認",
        unknownFlag: "国・地域未確認",
        unknownPhoto: "写真未掲載",
        period: "在籍期間",
        error: "メンバー情報を読み込めませんでした。ページを再読み込みしてください。",
    },
    en: {
        categories: {
            faculty: "Faculty",
            researchers: "Researchers",
            doctoral: "Doctoral students",
            masters: "Master’s students",
            other: "Other members",
        },
        research: "Research topic",
        unknown: "Unconfirmed",
        unknownFlag: "Country or region unconfirmed",
        unknownPhoto: "Photo unavailable",
        period: "Lab affiliation period",
        error: "The roster could not be loaded. Please reload the page.",
    },
}[lang];

const countryNames = new Intl.DisplayNames(lang, { type: "region" });
const assets = new URL(".", import.meta.url);

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

function flag(country) {
    if (!country) {
        const placeholder = element("span", "flag flag-placeholder", "–");
        placeholder.setAttribute("role", "img");
        placeholder.setAttribute("aria-label", labels.unknownFlag);
        placeholder.title = labels.unknownFlag;
        return placeholder;
    }

    const image = element("img", "flag");
    image.alt = countryNames.of(country);
    image.title = image.alt;
    image.width = 20;
    image.height = 14;
    image.src = new URL(`flags/${country.toLowerCase()}.png`, assets);
    return image;
}

function portrait(path) {
    const container = element("div", "portrait");
    const placeholder = element("span", "", "—");
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", labels.unknownPhoto);
    placeholder.title = labels.unknownPhoto;
    if (path) {
        const image = element("img");
        image.alt = "";
        image.width = 48;
        image.height = 48;
        image.loading = "lazy";
        image.addEventListener("error", () => image.replaceWith(placeholder), { once: true });
        image.src = new URL(path, assets);
        container.append(image);
    } else {
        container.append(placeholder);
    }
    return container;
}

function memberCard(member) {
    const card = element("li", "card");
    const identity = element("div", "identity");
    const details = element("div");
    const name = element("h3", "name");
    const displayName = element("span", "", member.name[lang] || member.name.ja || labels.unknown);
    if (!member.name[lang] && member.name.ja) {
        displayName.lang = "ja";
    }
    name.append(flag(member.country), displayName);
    details.append(name, element("p", "role", member.role[lang] || labels.unknown));
    if (member.period) {
        details.append(element("p", "period", `${labels.period}　${member.period}`));
    }
    identity.append(portrait(member.photo), details);

    const research = element("p", "research");
    research.append(
        element("strong", "", labels.research),
        member.research[lang] || labels.unknown,
    );
    card.append(identity, research);
    return card;
}

async function loadRoster() {
    const response = await fetch(new URL("members.json", assets));
    if (!response.ok) throw new Error(String(response.status));
    const data = await response.json();
    const sections = document.createDocumentFragment();
    const links = document.createDocumentFragment();

    for (const [category, title] of Object.entries(labels.categories)) {
        const members = data[roster].filter(member => member.category === category);
        if (!members.length) continue;

        const link = element("a", "", title);
        link.href = `#${category}`;
        links.append(link);

        const section = element("section", "category");
        section.id = category;
        const heading = element("h2", "", title);
        const cards = element("ul", "cards");
        cards.setAttribute("role", "list");
        cards.append(...members.map(memberCard));
        section.append(heading, cards);
        sections.append(section);
    }

    categoryNav.append(links);
    categoryNav.hidden = false;
    directory.append(sections);
    status.hidden = true;
    if (location.hash) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
}

loadRoster().catch(() => {
    status.textContent = labels.error;
});
