// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const form = document.querySelector("#applicationForm");

const companyInput = document.querySelector("#company");

const roleInput = document.querySelector("#role");

const statusInput = document.querySelector("#status");

const message = document.querySelector("#message");

const applicationList = document.querySelector("#applicationList");

const filters = document.querySelector("#filters");

const count = document.querySelector("#count");

const searchCompany = document.querySelector("#searchCompany");
// =====================================
// 2. LOAD APPLICATIONS FROM STORAGE
// =====================================

function loadFromStorage() {

    try {
        const saved = JSON.parse(
            localStorage.getItem("applications")
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {
        return [];
    }
}

let applications = loadFromStorage();


// Current selected filter
let currentFilter = "All";


// =====================================
// 3. SAVE APPLICATIONS
// =====================================

function saveToStorage() {

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

}


// =====================================
// 4. RENDER APPLICATIONS
// =====================================

function render() {

    // Clear existing displayed applications
    applicationList.replaceChildren();

    // Start with all applications
    let filteredApplications = applications;

    // Apply filter if needed
    if (currentFilter !== "All") {

        filteredApplications = applications.filter(
            function(application) {

                return application.status === currentFilter;

            }
        );

    }
     // Get search input
    const searchText = searchCompany.value.toLowerCase().trim();

    // Apply company search
    filteredApplications = filteredApplications.filter(
        function(application) {

            return  application.company.toLowerCase().includes(searchText);
        }
    );

    // Display count
    count.textContent =
        `Showing ${filteredApplications.length} of ${applications.length} applications`;

    // Handle empty results
    if (filteredApplications.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No applications found.";

        applicationList.appendChild(emptyMessage);

        return;
    }

    // Display each application
    filteredApplications.forEach(function(application) {

        // Create application card
        const card = document.createElement("div");

        card.classList.add("application");


        // Company name
        const company = document.createElement("h3");

        company.textContent = application.company;


        // Job role
        const role = document.createElement("p");

        role.textContent = "Role: " + application.role;


        // Status label
        const statusLabel = document.createElement("p");

        statusLabel.textContent = "Status: " + application.status;


        // Actions container
        const actions = document.createElement("div");

        actions.classList.add("actions");


        // Status dropdown
        const statusSelect = document.createElement("select");

        const statuses = ["Applied", "Interview", "Rejected"];

        statuses.forEach(function(status) {

            const option = document.createElement("option");

            option.value = status;

            option.textContent = status;

            statusSelect.appendChild(option);

        });

        statusSelect.value = application.status;

        statusSelect.setAttribute(
            "aria-label",
            "Change status for " + application.company
        );


        // Update status event
        statusSelect.addEventListener("change", function(event) {

            updateStatus(application.id, event.target.value);

        });


        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.type = "button";

        deleteBtn.classList.add("delete");


        // Delete event
        deleteBtn.addEventListener("click", function() {

            deleteApplication(application.id);

        });


        // Add elements to card
        actions.appendChild(statusSelect);

        actions.appendChild(deleteBtn);

        card.appendChild(company);

        card.appendChild(role);

        card.appendChild(statusLabel);

        card.appendChild(actions);


        // Display card
        applicationList.appendChild(card);

    });

}


// =====================================
// 5. ADD NEW APPLICATION
// =====================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const company = companyInput.value.trim();

    const role = roleInput.value.trim();

    const status = statusInput.value;


    // Validation
    if (company === "" || role === "") {

        message.textContent =
            "Please enter both company name and role.";

        return;
    }


    // Create application object
    const newApplication = {

        id: Date.now(),

        company: company,

        role: role,

        status: status

    };


    // Step 1: Update state
    applications.push(newApplication);


    // Step 2: Save state
    saveToStorage();


    // Step 3: Render UI
    render();


    // Clear form
    form.reset();


    message.textContent =
        "Application added successfully!";

});


// =====================================
// 6. UPDATE APPLICATION STATUS
// =====================================

function updateStatus(id, newStatus) {

    // Find application using its ID
    const application = applications.find(
        function(item) {

            return item.id === id;

        }
    );


    if (!application) {
        return;
    }


    // Step 1: Update state
    application.status = newStatus;


    // Step 2: Save state
    saveToStorage();


    // Step 3: Render UI
    render();


    message.textContent =
        "Application status updated!";

}


// =====================================
// 7. DELETE APPLICATION
// =====================================

function deleteApplication(id) {

    // Step 1: Update state
    applications = applications.filter(
        function(application) {

            return application.id !== id;

        }
    );


    // Step 2: Save state
    saveToStorage();


    // Step 3: Render UI
    render();


    message.textContent =
        "Application deleted successfully!";

}


// =====================================
// 8. FILTER APPLICATIONS
// =====================================

filters.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-status]");

    if (!button || !filters.contains(button)) {
        return;
    }

    // Update selected filter
    currentFilter = button.dataset.status;

    // Update active button appearance
    filters.querySelectorAll("button").forEach(function(btn) {

        btn.classList.toggle(
            "active",
            btn === button
        );

    });

    // Render filtered applications
    render();

});


// =====================================
// 9. INITIAL RENDER
// =====================================

const allButton = filters.querySelector('[data-status="All"]');

allButton.classList.add("active");

render();

searchCompany.addEventListener("input", function(event) {

        render();


    });
