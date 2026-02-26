
// for dummy data ......

// document.getElementById("saveLead").addEventListener("click",function(){
    // // as for now adding dummy data just to checking (later will extract from various websites)
    // const leads = {
    //     title: "2BHK Flat in Rohini",
    //     price: "45 Lakh",
    //     location: "Rohini, Delhi",
    //     ownerName: "Rajesh Kumar",
    //     mobNo: "9876543210",
    //     source: "Chrome Extension",
    //     createdAt: new Date().toISOString()
    // };


    // now send real data extracted from various websites
document.getElementById("saveLead").addEventListener("click", function () {

    // Get current active tab
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {

        const activeTab = tabs[0];

        // Send message to content.js to extract data
        chrome.tabs.sendMessage(
            activeTab.id,
            { action: "extractLead" },

            function (leadData) {

                if (!leadData) {
                    alert("No data extracted!");
                    return;
                }

                console.log("Received from content.js:", leadData);

                // Send extracted data to Spring Boot backend
                fetch("http://localhost:8080/api/leads", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(leadData)

                })
                .then(response => {

                    if (response.ok) {
                        alert("Lead saved successfully into backend(database)!");
                    }
                    else {
                        alert("Failed to save lead!");
                    }

                })
                .catch(error => {

                    console.error("Error:", error);
                    alert("Error connecting to backend!");

                });

            }
        );

    });

});