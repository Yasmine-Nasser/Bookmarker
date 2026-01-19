let submitBtn = document.getElementById("submitBtn");
let siteName = document.getElementById("SiteName");
let siteUrl = document.getElementById("basicUrl");

let pushData = [];

function addData() {
    let url = siteUrl.value.trim();
    let errorMsg = document.getElementById("urlError");

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        errorMsg.style.display = "block";
        siteUrl.classList.add("is-invalid");
        return;
    }
    errorMsg.style.display = "none";
    siteUrl.classList.remove("is-invalid");

    let addSiteData = {
        name: siteName.value,
        url: url,
    };
    pushData.push(addSiteData);
    clearInputs();
    displayData(pushData);
    console.log(pushData);
}
function clearInputs() {
    siteName.value = "";
    siteUrl.value = "";
}
function displayData(displayUserData) {
    let tableData = "";
    for (let i = 0; i < displayUserData.length; i++) {
        tableData += ` <tr>
                        <td class="ps-5">${i + 1}</td>
                        <td>${displayUserData[i].name}</td>
                        <td>${displayUserData[i].url}</td>
                        <td>
                            <button onclick="visitSite(${i})" class="btn visit"><i class="fa-solid fs-6 fa-eye"></i> Visit</button>
                        </td>
                        <td>
                            <button onclick="deleteData(${i})" class="btn delete"><i class="fa-solid fs-6 fa-trash"></i> Delete</button>
                        </td>
                    </tr>`;
    }
    document.getElementById("table-body").innerHTML = tableData;
}
function deleteData(i) {
    pushData.splice(i, 1);
    displayData(pushData);
    console.log(pushData);
}

function visitSite(i) {
    let url = pushData[i].url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}
