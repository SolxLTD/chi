const STORAGE_KEY = "chisoba-multilinks-members";
const ADMIN_EMAILS = ["admin@chisobel.com", "owner@chisobel.com"];

const seedMembers = [
    {
        id: "M001",
        fullName: "Efe Okoro",
        phone: "0803 200 4411",
        email: "efe@demo.com",
        location: "Asaba, Delta State",
        businessType: "Provision Store",
        joinedDate: "2026-01-12",
        contributionPlan: "Daily Gold",
        monthlyTarget: 150000,
        savingsBalance: 186500,
        interestEarned: 12480,
        loanBalance: 30000,
        contributions: [
            { date: "2026-04-22", amount: 5000, interest: 130, status: "Posted" },
            { date: "2026-04-21", amount: 5000, interest: 120, status: "Posted" },
            { date: "2026-04-20", amount: 3000, interest: 96, status: "Posted" }
        ],
        posRecords: [
            { date: "2026-04-22", amount: 45000, charge: 450, operator: "Desk A" },
            { date: "2026-04-21", amount: 30000, charge: 300, operator: "Desk B" }
        ],
        loans: [
            { date: "2026-03-28", type: "Working Capital", amount: 50000, balance: 30000 }
        ]
    },
    {
        id: "M002",
        fullName: "Ngozi James",
        phone: "0814 553 1290",
        email: "ngozi@demo.com",
        location: "Cable Point, Asaba",
        businessType: "Fashion Retail",
        joinedDate: "2026-02-03",
        contributionPlan: "Daily Silver",
        monthlyTarget: 90000,
        savingsBalance: 94500,
        interestEarned: 6180,
        loanBalance: 0,
        contributions: [
            { date: "2026-04-22", amount: 2500, interest: 64, status: "Posted" },
            { date: "2026-04-21", amount: 2500, interest: 61, status: "Posted" },
            { date: "2026-04-20", amount: 2500, interest: 59, status: "Posted" }
        ],
        posRecords: [
            { date: "2026-04-22", amount: 15000, charge: 150, operator: "Desk A" }
        ],
        loans: []
    }
];

const publicView = document.getElementById("public-view");
const memberView = document.getElementById("member-view");
const adminView = document.getElementById("admin-view");
const signupForm = document.getElementById("signup-form");
const memberLoginForm = document.getElementById("member-login-form");
const adminLoginForm = document.getElementById("admin-login-form");
const signupStatus = document.getElementById("signup-status");
const memberLoginStatus = document.getElementById("member-login-status");
const adminLoginStatus = document.getElementById("admin-login-status");
const backToHomeMember = document.getElementById("back-to-home-member");
const backToHomeAdmin = document.getElementById("back-to-home-admin");

const memberWelcome = document.getElementById("member-welcome");
const memberSavings = document.getElementById("member-savings");
const memberInterest = document.getElementById("member-interest");
const memberLoanBalance = document.getElementById("member-loan-balance");
const memberTarget = document.getElementById("member-target");
const memberAverageContribution = document.getElementById("member-average-contribution");
const memberContributionFrequency = document.getElementById("member-contribution-frequency");
const memberProgressRate = document.getElementById("member-progress-rate");
const memberProgressNote = document.getElementById("member-progress-note");
const memberYearProjection = document.getElementById("member-year-projection");
const memberYearProjectionNote = document.getElementById("member-year-projection-note");
const memberProjection30 = document.getElementById("member-projection-30");
const memberProjection30Note = document.getElementById("member-projection-30-note");
const memberProjection90 = document.getElementById("member-projection-90");
const memberProjection90Note = document.getElementById("member-projection-90-note");
const memberProjection180 = document.getElementById("member-projection-180");
const memberProjection180Note = document.getElementById("member-projection-180-note");
const memberConsistencyScore = document.getElementById("member-consistency-score");
const memberConsistencyNote = document.getElementById("member-consistency-note");
const memberProfile = document.getElementById("member-profile");
const memberContributions = document.getElementById("member-contributions");
const memberPosRecords = document.getElementById("member-pos-records");
const memberLoans = document.getElementById("member-loans");

const adminCustomerCount = document.getElementById("admin-customer-count");
const adminTotalContributions = document.getElementById("admin-total-contributions");
const adminTotalInterest = document.getElementById("admin-total-interest");
const adminTotalLoans = document.getElementById("admin-total-loans");
const adminActiveSavers = document.getElementById("admin-active-savers");
const adminActiveSaversNote = document.getElementById("admin-active-savers-note");
const adminAveragePace = document.getElementById("admin-average-pace");
const adminAveragePaceNote = document.getElementById("admin-average-pace-note");
const adminAttentionCount = document.getElementById("admin-attention-count");
const adminAttentionNote = document.getElementById("admin-attention-note");
const adminMonitorGrid = document.getElementById("admin-monitor-grid");
const adminMemberCards = document.getElementById("admin-member-cards");
const adminContributionLedger = document.getElementById("admin-contribution-ledger");
const adminPosLedger = document.getElementById("admin-pos-ledger");
const adminLoanLedger = document.getElementById("admin-loan-ledger");

let members = loadMembers();

initializeApp();

function initializeApp() {
    bindEvents();
    showView("public");
}

function bindEvents() {
    if (signupForm) {
        signupForm.addEventListener("submit", handleSignup);
    }

    if (memberLoginForm) {
        memberLoginForm.addEventListener("submit", handleMemberLogin);
    }

    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", handleAdminLogin);
    }

    if (backToHomeMember) {
        backToHomeMember.addEventListener("click", function () {
            showView("public");
        });
    }

    if (backToHomeAdmin) {
        backToHomeAdmin.addEventListener("click", function () {
            showView("public");
        });
    }
}

function handleSignup(event) {
    event.preventDefault();

    const fullName = document.getElementById("signup-name").value.trim();
    const phone = document.getElementById("signup-phone").value.trim();
    const email = document.getElementById("signup-email").value.trim().toLowerCase();
    const location = document.getElementById("signup-location").value.trim();
    const businessType = document.getElementById("signup-business").value.trim();

    if (!fullName || !phone || !email || !location || !businessType) {
        signupStatus.textContent = "Please complete all registration fields.";
        return;
    }

    const exists = members.find((member) => member.email === email);
    if (exists) {
        signupStatus.textContent = "A customer with this email already exists. Please log in instead.";
        return;
    }

    const newMember = {
        id: `M${String(members.length + 1).padStart(3, "0")}`,
        fullName,
        phone,
        email,
        location,
        businessType,
        joinedDate: new Date().toISOString().slice(0, 10),
        contributionPlan: "Starter Daily Plan",
        monthlyTarget: 75000,
        savingsBalance: 0,
        interestEarned: 0,
        loanBalance: 0,
        contributions: [],
        posRecords: [],
        loans: []
    };

    members.unshift(newMember);
    saveMembers();
    signupForm.reset();
    signupStatus.textContent = "Account created. Your customer dashboard is now ready.";
    renderMemberDashboard(newMember);
    showView("member");
}

function handleMemberLogin(event) {
    event.preventDefault();

    const email = document.getElementById("member-login-email").value.trim().toLowerCase();

    if (!email) {
        memberLoginStatus.textContent = "Enter your email address to continue.";
        return;
    }

    const member = members.find((entry) => entry.email === email);
    if (!member) {
        memberLoginStatus.textContent = "Customer email not found. Sign up first to create an account.";
        return;
    }

    memberLoginStatus.textContent = "Customer dashboard opened.";
    renderMemberDashboard(member);
    showView("member");
}

function handleAdminLogin(event) {
    event.preventDefault();

    const email = document.getElementById("admin-login-email").value.trim().toLowerCase();

    if (!email) {
        adminLoginStatus.textContent = "Enter the admin email address to continue.";
        return;
    }

    if (!ADMIN_EMAILS.includes(email)) {
        adminLoginStatus.textContent = "Admin access is limited to approved business emails in this demo.";
        return;
    }

    adminLoginStatus.textContent = "Admin monitoring dashboard opened.";
    renderAdminDashboard();
    showView("admin");
}

function renderMemberDashboard(member) {
    const analysis = getMemberAnalysis(member);

    setText(memberWelcome, `Welcome to chisobel Multilink Enterprises, ${member.fullName}`);
    setText(memberSavings, formatCurrency(member.savingsBalance));
    setText(memberInterest, formatCurrency(member.interestEarned));
    setText(memberLoanBalance, formatCurrency(member.loanBalance));
    setText(memberTarget, formatCurrency(member.monthlyTarget));
    setText(memberAverageContribution, formatCurrency(analysis.averageContribution));
    setText(memberContributionFrequency, analysis.frequencyLabel);
    setText(memberProgressRate, `${analysis.progressRate}%`);
    setText(memberProgressNote, analysis.progressNote);
    setText(memberYearProjection, formatCurrency(analysis.projection365));
    setText(memberYearProjectionNote, analysis.yearProjectionNote);
    setText(memberProjection30, formatCurrency(analysis.projection30));
    setText(memberProjection30Note, analysis.projection30Note);
    setText(memberProjection90, formatCurrency(analysis.projection90));
    setText(memberProjection90Note, analysis.projection90Note);
    setText(memberProjection180, formatCurrency(analysis.projection180));
    setText(memberProjection180Note, analysis.projection180Note);
    setText(memberConsistencyScore, `${analysis.consistencyScore}%`);
    setText(memberConsistencyNote, analysis.consistencyNote);

    if (memberProfile) {
        const items = [
            { label: "Member ID", value: member.id },
            { label: "Phone Number", value: member.phone },
            { label: "Email Address", value: member.email },
            { label: "Location", value: member.location },
            { label: "Business Type", value: member.businessType },
            { label: "Contribution Plan", value: member.contributionPlan },
            { label: "Joined Date", value: formatDate(member.joinedDate) }
        ];

        memberProfile.innerHTML = items.map((item) => (
            `<div class="detail-item"><strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.value)}</span></div>`
        )).join("");
    }

    renderContributionRows(member.contributions, memberContributions);
    renderPosRows(member.posRecords, memberPosRecords);
    renderLoanRows(member.loans, memberLoans);
}

function renderAdminDashboard() {
    const allContributions = members.flatMap((member) => member.contributions.map((entry) => ({ member: member.fullName, ...entry })));
    const allPos = members.flatMap((member) => member.posRecords.map((entry) => ({ member: member.fullName, ...entry })));
    const allLoans = members.flatMap((member) => member.loans.map((entry) => ({ member: member.fullName, ...entry })));
    const memberAnalyses = members.map((member) => ({ member, analysis: getMemberAnalysis(member) }));
    const activeSavers = memberAnalyses.filter((entry) => entry.member.contributions.length > 0);
    const attentionMembers = memberAnalyses.filter((entry) => needsAdminAttention(entry.member, entry.analysis));
    const averagePace = activeSavers.length
        ? Math.round(activeSavers.reduce((sum, entry) => sum + entry.analysis.averageContribution, 0) / activeSavers.length)
        : 0;

    setText(adminCustomerCount, String(members.length));
    setText(adminTotalContributions, formatCurrency(allContributions.reduce((sum, row) => sum + row.amount, 0)));
    setText(adminTotalInterest, formatCurrency(allContributions.reduce((sum, row) => sum + row.interest, 0)));
    setText(adminTotalLoans, formatCurrency(members.reduce((sum, member) => sum + member.loanBalance, 0)));
    setText(adminActiveSavers, String(activeSavers.length));
    setText(adminActiveSaversNote, activeSavers.length ? `${activeSavers.length} customers have active contribution records.` : "No active savers yet.");
    setText(adminAveragePace, formatCurrency(averagePace));
    setText(adminAveragePaceNote, averagePace ? "Average based on all customers with posted contributions." : "Contribution pace will appear once customers begin posting savings.");
    setText(adminAttentionCount, String(attentionMembers.length));
    setText(adminAttentionNote, attentionMembers.length ? "These customers need follow-up because of weak pace or higher exposure." : "No customer currently falls below the attention threshold.");

    if (adminMonitorGrid) {
        adminMonitorGrid.innerHTML = memberAnalyses.length
            ? memberAnalyses.map(({ member, analysis }) => createMonitorCard(member, analysis)).join("")
            : `<p class="empty-copy">No customer monitoring records yet.</p>`;
    }

    if (adminMemberCards) {
        adminMemberCards.innerHTML = members.map((member) => {
            const analysis = getMemberAnalysis(member);

            return `<article class="member-card">
                <h4>${escapeHtml(member.fullName)}</h4>
                <p><strong>ID:</strong> ${escapeHtml(member.id)}</p>
                <p><strong>Email:</strong> ${escapeHtml(member.email)}</p>
                <p><strong>Phone:</strong> ${escapeHtml(member.phone)}</p>
                <p><strong>Location:</strong> ${escapeHtml(member.location)}</p>
                <p><strong>Savings:</strong> ${escapeHtml(formatCurrency(member.savingsBalance))}</p>
                <p><strong>Loan Balance:</strong> ${escapeHtml(formatCurrency(member.loanBalance))}</p>
                <p><strong>Target Progress:</strong> ${escapeHtml(`${analysis.progressRate}%`)}</p>
                <span class="status-pill">${escapeHtml(member.contributionPlan)}</span>
            </article>`;
        }).join("");
    }

    renderAdminTable(
        allContributions,
        adminContributionLedger,
        (entry) => `
            <tr>
                <td>${escapeHtml(entry.member)}</td>
                <td>${escapeHtml(formatDate(entry.date))}</td>
                <td>${escapeHtml(formatCurrency(entry.amount))}</td>
                <td>${escapeHtml(formatCurrency(entry.interest))}</td>
                <td>${createStatusPill(entry.status)}</td>
            </tr>
        `,
        5,
        "No contribution records yet."
    );

    renderAdminTable(
        allPos,
        adminPosLedger,
        (entry) => `
            <tr>
                <td>${escapeHtml(entry.member)}</td>
                <td>${escapeHtml(formatDate(entry.date))}</td>
                <td>${escapeHtml(formatCurrency(entry.amount))}</td>
                <td>${escapeHtml(formatCurrency(entry.charge))}</td>
            </tr>
        `,
        4,
        "No POS records yet."
    );

    renderAdminTable(
        allLoans,
        adminLoanLedger,
        (entry) => `
            <tr>
                <td>${escapeHtml(entry.member)}</td>
                <td>${escapeHtml(entry.type)}</td>
                <td>${escapeHtml(formatCurrency(entry.amount))}</td>
                <td>${escapeHtml(formatCurrency(entry.balance))}</td>
            </tr>
        `,
        4,
        "No loan records yet."
    );
}

function getMemberAnalysis(member) {
    const contributions = [...member.contributions].sort((a, b) => new Date(a.date) - new Date(b.date));
    const totalContribution = contributions.reduce((sum, row) => sum + row.amount, 0);
    const totalInterest = contributions.reduce((sum, row) => sum + row.interest, 0);
    const averageContribution = contributions.length ? Math.round(totalContribution / contributions.length) : 0;
    const progressRate = member.monthlyTarget ? Math.min(999, Math.round((member.savingsBalance / member.monthlyTarget) * 100)) : 0;
    const interestRate = totalContribution ? totalInterest / totalContribution : 0.025;
    const contributionDays = contributions.length || 1;
    const joinedDays = Math.max(1, Math.ceil((Date.now() - new Date(member.joinedDate).getTime()) / 86400000));
    const pacePerDay = contributions.length ? totalContribution / contributionDays : member.monthlyTarget / 30;
    const activityRatio = contributions.length ? Math.min(1, contributionDays / Math.min(joinedDays, 30)) : 0;
    const consistencyScore = Math.max(0, Math.min(100, Math.round((activityRatio * 65) + Math.min(progressRate, 100) * 0.35)));

    return {
        averageContribution,
        progressRate,
        frequencyLabel: contributions.length
            ? `${contributions.length} posted contribution${contributions.length > 1 ? "s" : ""} on record.`
            : "No contribution activity yet.",
        progressNote: getProgressNote(progressRate),
        projection30: projectGrowth(member, pacePerDay, interestRate, 30),
        projection90: projectGrowth(member, pacePerDay, interestRate, 90),
        projection180: projectGrowth(member, pacePerDay, interestRate, 180),
        projection365: projectGrowth(member, pacePerDay, interestRate, 365),
        yearProjectionNote: pacePerDay
            ? `If you maintain your current pace, this is your estimated 12-month value.`
            : "Add contributions to generate a yearly projection.",
        projection30Note: pacePerDay
            ? "Short-term projection using current savings pace and earned interest pattern."
            : "Start contributing to unlock a 30-day forecast.",
        projection90Note: pacePerDay
            ? "Quarterly view of what your savings path can become."
            : "Quarterly forecast will appear after contribution activity begins.",
        projection180Note: pacePerDay
            ? "A six-month estimate to help you plan major targets."
            : "Keep contributing to see a half-year estimate.",
        consistencyScore,
        consistencyNote: getConsistencyNote(consistencyScore, progressRate)
    };
}

function projectGrowth(member, pacePerDay, interestRate, days) {
    const contributionProjection = pacePerDay * days;
    const projectedInterest = contributionProjection * interestRate;
    return Math.round(member.savingsBalance + contributionProjection + projectedInterest);
}

function needsAdminAttention(member, analysis) {
    return analysis.progressRate < 60 || member.loanBalance > member.savingsBalance * 0.5;
}

function createMonitorCard(member, analysis) {
    const needsAttention = needsAdminAttention(member, analysis);
    const statusClass = needsAttention ? "monitor-card monitor-card-alert" : "monitor-card";
    const statusText = needsAttention ? "Attention needed" : "Healthy track";

    return `<article class="${statusClass}">
        <div class="monitor-card-head">
            <div>
                <p class="eyebrow">Customer Monitor</p>
                <h4>${escapeHtml(member.fullName)}</h4>
            </div>
            <span class="status-pill ${needsAttention ? "status-pill-alert" : ""}">${escapeHtml(statusText)}</span>
        </div>
        <div class="monitor-metrics">
            <div><strong>${escapeHtml(formatCurrency(member.savingsBalance))}</strong><span>Total savings</span></div>
            <div><strong>${escapeHtml(`${analysis.progressRate}%`)}</strong><span>Target progress</span></div>
            <div><strong>${escapeHtml(formatCurrency(analysis.averageContribution))}</strong><span>Average contribution</span></div>
            <div><strong>${escapeHtml(formatCurrency(member.loanBalance))}</strong><span>Loan exposure</span></div>
        </div>
        <p>${escapeHtml(getAdminAttentionMessage(member, analysis))}</p>
    </article>`;
}

function getAdminAttentionMessage(member, analysis) {
    if (analysis.progressRate < 60 && member.loanBalance > member.savingsBalance * 0.5) {
        return "Contribution pace is behind target and loan exposure is relatively high. Follow up quickly.";
    }

    if (analysis.progressRate < 60) {
        return "Contribution pace is below the expected target path. A reminder or collection follow-up is recommended.";
    }

    if (member.loanBalance > member.savingsBalance * 0.5) {
        return "Loan exposure is elevated relative to savings balance. Review repayment plan and customer status.";
    }

    return "Savings pace and exposure look stable. Continue routine monitoring.";
}

function getProgressNote(progressRate) {
    if (progressRate >= 100) {
        return "Excellent work. You are at or above your current monthly target.";
    }

    if (progressRate >= 75) {
        return "Strong pace. You are closing in on your monthly target.";
    }

    if (progressRate >= 50) {
        return "Steady progress. A few more consistent contributions will strengthen your month.";
    }

    if (progressRate > 0) {
        return "Your target is still within reach, but your contribution pace needs attention.";
    }

    return "Start contributing to begin building measurable progress.";
}

function getConsistencyNote(consistencyScore, progressRate) {
    if (consistencyScore >= 80) {
        return "Very consistent contribution behavior. Keep this pace for stronger long-term growth.";
    }

    if (consistencyScore >= 55) {
        return "Your consistency is fair. More regular contribution timing will improve your projection.";
    }

    if (progressRate > 0) {
        return "Contribution activity exists, but it needs to become more regular to strengthen outcomes.";
    }

    return "No consistency score yet because contribution activity has not started.";
}

function renderContributionRows(rows, root) {
    if (!root) {
        return;
    }

    root.innerHTML = rows.length
        ? rows.map((row) => `
            <tr>
                <td>${escapeHtml(formatDate(row.date))}</td>
                <td>${escapeHtml(formatCurrency(row.amount))}</td>
                <td>${escapeHtml(formatCurrency(row.interest))}</td>
                <td>${createStatusPill(row.status)}</td>
            </tr>
        `).join("")
        : createEmptyTableRow("No contribution records yet.", 4);
}

function renderPosRows(rows, root) {
    if (!root) {
        return;
    }

    root.innerHTML = rows.length
        ? rows.map((row) => `
            <tr>
                <td>${escapeHtml(formatDate(row.date))}</td>
                <td>${escapeHtml(formatCurrency(row.amount))}</td>
                <td>${escapeHtml(formatCurrency(row.charge))}</td>
                <td>${escapeHtml(row.operator)}</td>
            </tr>
        `).join("")
        : createEmptyTableRow("No POS records yet.", 4);
}

function renderLoanRows(rows, root) {
    if (!root) {
        return;
    }

    root.innerHTML = rows.length
        ? rows.map((row) => `
            <tr>
                <td>${escapeHtml(formatDate(row.date))}</td>
                <td>${escapeHtml(row.type)}</td>
                <td>${escapeHtml(formatCurrency(row.amount))}</td>
                <td>${escapeHtml(formatCurrency(row.balance))}</td>
            </tr>
        `).join("")
        : createEmptyTableRow("No loan records yet.", 4);
}

function renderAdminTable(rows, root, rowRenderer, colSpan, emptyMessage) {
    if (!root) {
        return;
    }

    root.innerHTML = rows.length
        ? rows.map(rowRenderer).join("")
        : createEmptyTableRow(emptyMessage, colSpan);
}

function showView(view) {
    toggleVisible(publicView, view === "public");
    toggleVisible(memberView, view === "member");
    toggleVisible(adminView, view === "admin");
}

function toggleVisible(element, isVisible) {
    if (element) {
        element.classList.toggle("is-visible", isVisible);
    }
}

function loadMembers() {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedMembers));
        return [...seedMembers];
    }

    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : [...seedMembers];
    } catch (error) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedMembers));
        return [...seedMembers];
    }
}

function saveMembers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
}

function formatCurrency(value) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(value);
}

function formatDate(value) {
    return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium"
    }).format(new Date(value));
}

function createStatusPill(text) {
    return `<span class="status-pill status-warning">${escapeHtml(text)}</span>`;
}

function createEmptyTableRow(message, colSpan) {
    return `<tr><td colspan="${colSpan}">${escapeHtml(message)}</td></tr>`;
}

function setText(element, value) {
    if (element) {
        element.textContent = value;
    }
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
