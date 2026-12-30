const API_BASE = "http://localhost:3000/api/students";

let loadBtn = document.getElementById("loadBtn");
let activeBtn = document.getElementById("activeBtn");
let inactiveBtn = document.getElementById("inactiveBtn");
let inpt = document.getElementById("inpt");
let tableBody = document.getElementById("tableBody");
let totalText = document.getElementById("total");
let msg = document.getElementById("msg");

let students = [];

function showStudents(list) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='4'>No students found</td></tr>";
        return;
    }

    for (let i = 0; i < list.length; i++) {
        let s = list[i];
        let row = "<tr>" +
            "<td>" + s.id + "</td>" +
            "<td>" + s.name + "</td>" +
            "<td>" + s.course + "</td>" +
            "<td>" + s.status + "</td>" +
            "</tr>";
        tableBody.innerHTML += row;
    }
}

async function fetchTotalCount() {
    try {
        let res = await fetch(API_BASE + "/count");
        if (!res.ok) {
            throw new Error("Failed to fetch student count");
        }
        let data = await res.json();
        totalText.innerText = "Total Students: " + data.total;
    } catch (err) {
        msg.innerText = "Error loading total count: " + err.message;
    }
}

async function fetchStudents(endpoint, storeAll) {
    msg.innerText = "Loading...";
    try {
        let res = await fetch(API_BASE + endpoint);
        if (!res.ok) {
            throw new Error("Request failed with status " + res.status);
        }
        let data = await res.json();
        if (storeAll) {
            students = data;
        }
        showStudents(data);
        msg.innerText = "";
        await fetchTotalCount();
    } catch (err) {
        tableBody.innerHTML = "";
        msg.innerText = "Error: " + err.message;
    }
}

inpt.addEventListener("input", async function () {
    let val = inpt.value.trim().toLowerCase();

    if (val === "") {
        tableBody.innerHTML = "";
        msg.innerText = "";
        return;
    }

    if (students.length === 0) {
        try {
            msg.innerText = "Loading...";
            let res = await fetch(API_BASE);
            if (!res.ok) {
                throw new Error("Request failed with status " + res.status);
            }
            students = await res.json();
            msg.innerText = "";
        } catch (err) {
            msg.innerText = "Error: " + err.message;
            return;
        }
    }

    let result = [];
    for (let i = 0; i < students.length; i++) {
        if (students[i].name.toLowerCase().includes(val)) {
            result.push(students[i]);
        }
    }

    showStudents(result);
});

loadBtn.addEventListener("click", function () {
    fetchStudents("", true);
});

activeBtn.addEventListener("click", function () {
    fetchStudents("/active", false);
});

inactiveBtn.addEventListener("click", function () {
    fetchStudents("/inactive", false);
});

fetchTotalCount();