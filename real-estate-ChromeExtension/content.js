console.log("Real Estate Lead Collector content script loaded!");


// Generic helper function: Try multiple selectors ..... eg. for  price("price","amount","cost")
function getTextFromSelectors(selectors){
    for(let selector of selectors){
        let element = document.querySelector(selector);

        if(element && element.innerText.trim().length >0){
            return element.innerText.trim();
        }
    }
    return "N/A";  // if not find with any of selectors then return N/A
}


// Fallback method: extract using regex from page text 
function extractPriceFromText(){

    // it will scan the whole page of that particular page and if price found anywhere then return price else return N/A....
    let bodyText = document.body.innerText;
    let match = bodyText.match(/₹\s?[\d,.]+\s?(Lakh|Lakhs|Crore|Cr)?/i);
    return match ? match[0]:"N/A";
}

// Fallback method for location collector 
function extractLocationByLabel(){
    const labels = document.querySelectorAll("div,span,p");
    for(let elements of labels){
        if(elements.innerText.trim()==="Address"){
            let next = elements.nextElementSibling;
            if(next){
                return next.innerText.trim();
            }
        }
    }
    return "N/A";
}

// MagicBricks extractor
function extractFromMagicBricks(){
    console.log("Extractiing from MagicBricks");

    // extracting all attributes 
    let title = getTextFromSelectors(["h1",
        "[class*='title']",
        "[class*=heading]",
    ]);
    
    let price = getTextFromSelectors([
        "[class*='price']",
        "[class*='amount']",
        "['cost']"
    ]);

    let location = getTextFromSelectors([
        "[class*= 'location']",
        "[class*= 'address']"
    ]);
    if(location ==="N/A"){
        location = extractLocationByLabel();
    }

    let ownerName = getTextFromSelectors([
        "[class*= 'Owner']",
        "[class*= 'Owner Name']"
    ]);

    let mobNo = getTextFromSelectors([
        "[class*= 'Contact Owner']",
        "[class*= 'Contact Details']",
        "[class*= 'mobile']"
    ]);

    return{
        title,
        price,
        location,
        ownerName,
        mobNo,
        source:"MagicBricks"
    };
}

// NoBroker extractor
function extractFromNoBroker(){
    console.log("Extractiing from MagicBricks");

    // extracting all attributes 
    let title = getTextFromSelectors(["h1",
        "[class*='title']",
        "[class*=heading]",
    ]);
    
    let price = getTextFromSelectors([
        "[class*='price']",
        "[class*='amount']",
        "['cost']"
    ]);

    let location = getTextFromSelectors([
        "[class*= 'location']",
        "[class*= 'address']"
    ]);
    if(location ==="N/A"){
        location = extractLocationByLabel();
    }

    let ownerName = getTextFromSelectors([
        "[class*= 'Owner']",
        "[class*= 'Owner Name']"
    ]);

    let mobNo = getTextFromSelectors([
        "[class*= 'Contact Owner']",
        "[class*= 'Contact Details']",
        "[class*= 'mobile']"
    ]);

    return{
        title,
        price,
        location,
        ownerName,
        mobNo,
        source:"NoBroker"
    };
}

// Housing extractor 
function extractFromHousing(){
    console.log("Extracting from MagicBricks");

    // extracting all attributes 
    let title = getTextFromSelectors(["h1",
        "[class*='title']",
        "[class*=heading]",
    ]);
    
    let price = getTextFromSelectors([
        "[class*='price']",
        "[class*='amount']",
        "['cost']"
    ]);

    let location = getTextFromSelectors([
        "[class*= 'location']",
        "[class*= 'address']"
    ]);
    if(location ==="N/A"){
        location = extractLocationByLabel();
    }

    let ownerName = getTextFromSelectors([
        "[class*= 'Owner']",
        "[class*= 'Owner Name']"
    ]);

    let mobNo = getTextFromSelectors([
        "[class*= 'Contact Owner']",
        "[class*= 'Contact Details']",
        "[class*= 'mobile']"
    ]);

    return{
        title,
        price,
        location,
        ownerName,
        mobNo,
        source:"Housing"
    };
}


// Main extraction controller 
function extractLeadData(){
    const hostname = window.location.hostname;
    console.log("Current hostname:",hostname);

    if(hostname.includes("magicbricks")){
        return extractFromMagicBricks();
    }

    else if(hostname.includes("nobroker")){
        return extractFromNoBroker();
    }

    else if(hostname.includes("housing")){
        return extractFromHousing();
    }

    else{
        console.log("Unsupported site");

        return {
          title: "Unsupported site",
          price: "N/A",
          location: "N/A",
          ownerName: "N/A",
          phone: "N/A",
          source: hostname
        };
    }   
}

// Now apply popup.js request
chrome.runtime.onMessage.addListener((request,sender,sendResponse)=>{
    if(request.action ==="extractLead"){
        let leadData = extractLeadData();
        console.log("Extracted Lead Data:",leadData);
        sendResponse(leadData);
    }
});