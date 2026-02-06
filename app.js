// DEFAULT DEMO DATA (Your Full Dataset)
const DEFAULT_CSV = `Name,Rating,Date,Review,Response
"Tim Ryan","Rated 5.0 out of 5","5 days ago","Wasn't my truck... But the dude was super nice and my buddy seemed happy with the results.ServicesGeneral repairs & maintenance",""
"Nikolai Makedonski","Rated 5.0 out of 5","Edited a week ago","ServicesGeneral repairs & maintenance",""
"James Briggs","Rated 5.0 out of 5","2 months ago","James provided great service.  Truck running much better.ServicesGeneral repairs & maintenance",""
"Miguel Rivera","Rated 4.0 out of 5","2 months ago","Price assessment:",""
"Malcolm Parker","Rated 5.0 out of 5","3 months ago","Felt something wrong with my truck. I took it to my local Ford Dealer Kent Parsons in WV and they told me there was nothing wrong after a few days of holding it. I took it here and they actually went over it and found metal shavings in my transmission and went above and beyond to let me know that I had 5 recalls as well and fixed everything. I highly recommend this place and I will continue to make the hour and 20 minute drive!ServicesTransmission, General repairs & maintenance",""
"raphael peeler","Rated 5.0 out of 5","3 months ago","Best place to send your ford vehiclesThanks you guys for the hard work y’all put into customer trucks.",""
"Mark Osmer","Rated 5.0 out of 5","3 months ago","Was in Centerville, visiting my daughter and grandchildren truck had a sound in it. These guys diagnosed the truck very quickly and arranged for repair at competitive rate very professional very capable highly recommended.Mark Osmer Wilmington, North Carolina",""
"Michael Salman","Rated 5.0 out of 5","3 months ago","",""
"Aaron Wickham","Rated 5.0 out of 5","5 months ago","Great service and quick turnaround. Definitely will be back.",""
"david glennie","Rated 5.0 out of 5","a year ago","Amazing staff.",""
"Toprice Johnson","Rated 5.0 out of 5","a year ago","This Ford truck shop consistently impresses me with its dedication to customer service. Tony is incredibly knowledgeable and always willing to answer any questions I have.  I've always been satisfied with the work he had  done on my bues , and I highly recommend his services to others. Keep up the great work! Tony!!!!",""
"li nich","Rated 4.0 out of 5","a year ago","Nate the young repairman was super",""
"Patric Lundberg","Rated 1.0 out of 5","a year ago","",""
"Billy Stump","Rated 5.0 out of 5","a year ago","Tony and the guys at this shop were great to work with on a few small issues that needed fixed on my F250. I really appreciated the frequent updates throughout the process and time taken to answer my questions.",""
"John Nikzad","Rated 5.0 out of 5","2 years ago","Tony and Ted Britt Truck Center are hands down the best. After $18K + of work with them we had an issue with our truck. Tony and his team worked diligently to get us taken care of. We are grateful for their assistance and will be lifetime customer following their efforts. Great job Ted Britt Truck Center!",""
"Tierney N Tompkins","Rated 5.0 out of 5","2 years ago","Super hot tech who did an excellent job with my servicing",""
"Rick Race","Rated 5.0 out of 5","Edited 2 years ago","Great experience! Per Ford recall, I came to TBTRC to replace my front driveshaft axle & cardan joint (rubber) & address Engine Light on my 2015 Ford Transit350.Tony N. addressed the entire experience exceptionally well, completely and he was great to talk to. Colten is knowledgeable, informative and did a great job; and Ed had all parts in couple of days (including over the weekend)! These guys really take care of their customers. I will return for maint/service.",""
"JS Redd","Rated 5.0 out of 5","2 years ago","Great experience. They replaced my rear axle (2018 Ford Transit) and handled a part recall with efficiency.",""
"Janazah Services","Rated 5.0 out of 5","2 years ago","Best and most professional staff for big trucks and large commercial vehicles.ServicesAir & cabin filter replacement, Battery, Body & Trim, Brakes, Air conditioning, Electrical, Auto engine diagnostic, Exhaust, General repairs & maintenance, Oil change, Steering & suspension repair, Tires, Transmission, Service not listed",""
"Danny Vargas","Rated 5.0 out of 5","2 years ago","I take all my work truck and there always extremely helpful specially Tony..  there a little busy but great work..",""
"Jack G","Rated 5.0 out of 5","3 years ago","I had my Winnebago Ekko serviced at this Ted Britt facility. The RV is built on a Ford Transit chassis. All aspects of the service experience went smoothly, from scheduling to pickup. Stephen was particularly helpful.ServicesBody & Trim, General repairs & maintenance, Oil change",""
"Ronnie Horcica","Rated 5.0 out of 5","3 years ago","On the third day of driving to Springfield VA for a visit from Texas, my new RV vehicle with a Ford chassis had SERVICE ENGINE SOON indicator come on with no detail on what the issue may be.  Became very concern for the travel back to Texas in 6 days.  Difficulty finding a Ford dealer willing to check my RV and find out the reason for the indicator being on.  After a couple of rejections, TED BRITT FORD was contacted at the TRUCK REPAIR CENTER on Flint Lee Rd in Chantilly VA.   Stephen at this location was the encouragement I needed to get the vehicle checked out.  He made no promises but had me bring in the vehicle early the next morning, had the diagnostics performed, the reason for the indicator being on, reset the indicator and had me on my way within 30 minutes!  Outstanding service from Stephen and mechanic Shannon on checking out the vehicle.  I have my elderly parents with me and wanted to ensure we had no major issues on the drive back.   Thanks so much Ted Britt Truck Repair  and thanks so much Stephen for helping these Texans in distress!",""
"tony polk","Rated 5.0 out of 5","3 years ago","Great Service always!!!","Tony, thank you for supporting our Truck Repair Center with your 5-star rating!"
"Carissa","Rated 5.0 out of 5","3 years ago","As you can tell from all their great reviews this place is awesome.  They always perform professional, quality work and it’s always done so quick. Customer service is always on point - really enjoy working with Mike!ServicesAuto engine diagnostic, General repairs & maintenance, Oil change","Carissa, thank you for taking the time to support our Truck Repair Center! We'll be sure to share this with the team!"
"Drew","Rated 5.0 out of 5","Edited 3 years ago","***Update*** Feb 12, 22Michael with Ted Britt called this morning to explain their updated RV policy.  After a simple discussion we were able to determine there was a miscommunication.  Our discussion revolved all concerns.  Otherwise, Michael thank you again for the phone call and follow-up, nice to see that Ted Britt and yourself do care. Have a great day-------------------------------------------------------------------------------------------------------------------Last Summer, Ted Britt Truck Repair Center worked on my (E450) RV without issue. (Warranty work)  Today, I called for simple maintenance work and I was told the Center no longer repairs Ford RVs. What gives?ServicesAuto engine diagnostic, Oil change, Steering & suspension repair, Tires","Andrew, we're happy to hear that all miscommunication has been resolved, and thank you for taking the time to share your experience with us. We'll be sure to share this with Michael and the team."
"Arnold Angel","Rated 5.0 out of 5","3 years ago","They love Ford Trucks. Impressive.","Arnold, thank you for supporting our Truck Repair Center with your 5-star review!"
"Curtis Susa","Rated 5.0 out of 5","4 years ago","","Curtis, thank you for supporting our Truck Center with your 5-star rating!"
"julie benefield","Rated 5.0 out of 5","4 years ago","","Julie, thank you for taking the time to support our team with your 5-star rating!"
"Steven Bracewell","Rated 4.0 out of 5","Edited 4 years ago","Final Update: My truck was picked up from home and a loaner truck provided. Additionally, as part of the service, the truck was taken to the dealership and washed which a nice extra for my troubles after the first service experience. Checking the tires and oil it is clear that service was performed on the 2nd visit. I can't go up to 5 stars for 2 reasons, 1) it took two visits, 2) I feel compelled to check the shops work going forward. I would commend management, the GM and Service manager, for making this right with another service.Update: I'm working with General Manager Gardner Britt to get this sorted out. Moving up to 3 stars for now. Will update further after round 2 of service.Took my F250 here for first 7500 mile service. The paperwork says they did several things including balance and rotate the tires. I can tell by tread depth and the amount of brake dust on the rims before and after the service that the tires were not rotated. I complained to this shop and to Ford corporate. If they didn't rotate the tires, how can I trust they did rest of the service? Answer: I CAN'T. I paid ~$4500 for Ford Premium care when I purchased the truck new. Maybe Ted Britt changed the oil on this service, maybe. It reflects very poorly on Ted Britt and Ford when you don't get what you paid for. This service center also has a gravel lot and if it's a dry day, you'll get your truck back with a coating of dust. My previous  visit to Ted Britt in Chantilly with an F150 also had issues when they did not communicate that I would not be getting my truck back on time. When I made arrangements to pick it up, there I was that evening with no truck and no way to get to work the next day. A phone call to let me know would've been helpful.  My advice, avoid Ted Britt Chantilly.ServicesGeneral repairs & maintenance","Steven, we apologize for the inconvenience you have experienced with our Truck Repair Center. We work hard to earn the trust and confidence in our customers. We're happy to hear that our GM has gotten involved; please update us with any comments or feedback."
"Richard Walker","Rated 5.0 out of 5","4 years ago","Great customer service. Brought truck in for service. Said about two hours, done in 20 minutes.  Excellent!","Richard, thank you for taking the time to support our business!"
"Merrell Amos Watts","Rated 5.0 out of 5","4 years ago","","Merrell, thank you for your rating!"
"Pai Jr","Rated 5.0 out of 5","4 years ago","","Thank you for supporting our Truck Repair Center with your rating Pai Jr!"
"Russell Collins","Rated 5.0 out of 5","4 years ago","","Russell, thank you for supporting our Truck Repair Center with your rating!"
"Scott Schrader","Rated 5.0 out of 5","4 years ago","I have had my Fleet serviced here for years. Mike & Michael are excellent & extremely knowledgeable. They always offer me very good options on our repair work. You will not go wrong at this truck shop.","Scott, thank you for taking the time to support Michael and Mike G. with your review. We're happy to hear that the team has continued to provide a level of service worth coming back for and will be sure to pass this along!"
"Matthew Stough","Rated 5.0 out of 5","4 years ago","","Matthew, thank you for supporting our Truck Repair Center with your review!"
"Erik Portillo","Rated 3.0 out of 5","4 years ago","","Erik, thank you for your rating!"
"Pablo Piovesan Galindo","Rated 5.0 out of 5","4 years ago","","Pablo Piovesan Galindo, thank you for your rating!"
"Juan Carlos Ramirez","Rated 5.0 out of 5","5 years ago","Great service","Juan, thank you for supporting our Truck Center with your review!"
"Michael Anthony","Rated 5.0 out of 5","5 years ago","Great service and staff. Ready to help when needed.","Michael, thank you for supporting our Truck Repair Center with your review!"
"Juan antonio Rivera","Rated 5.0 out of 5","Edited 5 years ago","","Juan Rivera, thank you for supporting our Truck Repair Center team with your rating!"
"Donnie Sine","Rated 5.0 out of 5","Edited 5 years ago","Took great care of our companyPositiveQuality","Donnie Sine, we are concerned with your rating as there is no feedback regarding your experience. Can we please connect through customercarechantilly@tedbritt.com with your information so we may pull up your account and address any concerns you have? Thank you."
"donnie sine","Rated 5.0 out of 5","5 years ago","They took care of all issues and concerns ... rebuilt the entire front end of our f350 .. thanks Ted BrittPositiveQuality, ProfessionalismServicesSteering & suspension repair","Donnie, thank you for taking the time to share your experience with our Truck Repair Center. We're happy to hear we were able to take care of you and your F-350 and will be sure to pass this along!"
"Josh Moore","Rated 5.0 out of 5","5 years ago","I was very satisfied with the level of professionalism and attentiveness that this business provides for its customers. I was able to get the vehicle in a very timely manner considering I had not made an appointment. Michael Darlin is the gentleman who handled my vehicle maintenance, and he displayed a very professional and cooperative attitude every time we spoke.PositivePunctuality, Professionalism","Josh, thank you for taking the time to share your experience with our Truck Repair Center. We're happy to hear that Michael Darlin and our team provided a level of service worthy of your 5-star review and will be sure to pass this along to the team!"
"James Stamps","Rated 5.0 out of 5","5 years ago","These guys are always fast and courteous when doing my trucks maintenance on  Saturday's for me","James, thank you for taking the time to support our Truck Repair Center. We're happy to hear about your 5-star experience and will be sure to pass this along to the team!"
"Christian","Rated 5.0 out of 5","5 years ago","Great place, friendly people, and they know their stuff.","Christian, thank you for taking the time to review our Truck Repair Center. We appreciate your support with your 5-star rating and will be sure to pass this along!"
"Michael","Rated 5.0 out of 5","5 years ago","","Michael, thank you for supporting our Truck Repair Center with your rating!"
"Rick Sephton","Rated 5.0 out of 5","5 years ago","I needed starter replaced on F350, these guys were on it and worked with warranty company to get it covered. Fast, professional, and friendly. This is the 3rd truck I have trusted to these guys, never disappointed.PositivePunctuality, Quality, Professionalism, Value","Rick, thank you for taking the time to share your experience with our Truck Repair Center during these extraordinary times. We appreciate your rating and will be sure to pass this along to the team!"
"Nelson Quinteros","Rated 5.0 out of 5","5 years ago","I am very grateful to Michael Darlin I took my truck for brake service and explained that I needed it soon because I only work with that truck and he understood my need and did a good job on time","Nelson, thank you for trusting your truck to us; we're happy to hear that Michael Darlin and the team worked with you and your truck to get your back on the road in a safe and timely matter. We'll be sure to pass along your review to the team!"
"Emmanuel","Rated 5.0 out of 5","6 years ago","Very good customersservice.","Thank you Emmanuel for supporting our Truck Repair Center with your rating!"
"James Clifford","Rated 4.0 out of 5","6 years ago","","Thank you James for the rating! We appreciate it here at the Truck Center. Let us know what we could have done to earn 5 stars at iizquierdo@tedbritt.com"
"Chris M","Rated 5.0 out of 5","6 years ago","Excellent service! Trey and James are top notch professionals.  They got my Ford F-250 SD in and out in a very short amount of time. Jason the Service Tech did a excellent job servicing my truck. They explained everything in detail about the service and provided recommendations for future service.  By far the best service experience I’ve ever had. High Praise! Well worth the cost.","Chris, thank you for taking the time to share your experience with us! We're very happy to hear we were able to provide a 5 star service experience."
"Tim Tindall","Rated 5.0 out of 5","6 years ago","","Thank you for the rating!"
"Patrick Boyer","Rated 5.0 out of 5","6 years ago","Very friendly and knowledgeable about trucks and large vans.","Thank you Patrick for the rating!"
"Michael Brooks","Rated 5.0 out of 5","6 years ago","Bar none the best place to take your diesel for repairs.  I wouldn't trust it to anyone else!!","Thank you Michael for trusting us with your truck!"
"D Smith","Rated 5.0 out of 5","7 years ago","I have used these guys a couple times for my 6.7 SD and they don't disappoint. My top 3 peeves of any shop are: Don't BS me, let me know when it is ready, let me know if it is going to take longer than expected. TB won me over on all of them. Trey was thorough in explaining repairs, the guys in the shop treated my (probably dumb) questions with respect. My truck has been done on time every time.  The ONLY thing I can fault this location for is parking. There isn't much and it's tight, but nothing worth dropping a star for.My first truck purchase from them was in the 90's; a SRW F-350 RCLB with a 351 Windsor. We have purchased more vehicles from TB than any other single dealer. We keep going back because they deliver!","Smith, thank you for taking the time to share with us your thoughts on our Truck Repair Center. We will be sure to your feedback and put it to good use; thank you for the rating!"
"bryan king","Rated 5.0 out of 5","7 years ago","Best place to get your super duty serviced.  Fair and honest.","Thank you Bryan for trusting us with your Super Duty."
"Vio Fio","Rated 5.0 out of 5","7 years ago","","Thank you for the rating!"
"e morrisette","Rated 5.0 out of 5","7 years ago","F250 Diesel in for the first service and check the steering wheel which is slightly off center.  I have the prepaid service at Ted Britt for this truck so I can;t comment on price/value.  I was surprised that the DEF fluid is included in my service plan.  Service writer said I can swing by anytime to top off the DEF fluid tank.  I am completely happy with this Truck Repair Center.  Both service writers were great and answered all my questions and gave me a quick tour of the service center.  They have a nice clean waiting room with chairs, diesel magazines, a vending machine and a TV.     Dropped off at 7 am and picked up truck at 11 am. My F250 was return in the same condition, clean.","Thank you for sharing your experience and the rating!"
"Brandon McFarr","Rated 5.0 out of 5","7 years ago","","Thank you Brandon for the rating!"
"Tuck GC","Rated 5.0 out of 5","7 years ago","This is the only place I will take my truck.  They mainly deal with commercial vehicles and that's what I need.  They aren't cheap but you get what you pay for.","Thank you James for trusting us with your vehicle."
"Edward H","Rated 5.0 out of 5","7 years ago","","Thank you Edward for the rating!"
"Nicholas Arico","Rated 5.0 out of 5","8 years ago","Always knowledgeable, fair, quick, and personable. Never feel like they’re trying to rip you off.  Only place I take my truck.","Thank you Nicholas for trusting us with your truck!"
"Roberto Rangel","Rated 1.0 out of 5","8 years ago","","Roberto, we apologize for the inconvenience you have experienced with our dealership. We work hard to earn the trust and confidence in our customers. Please email us directly at customercarechantilly@tedbritt.com with any comments or feedback you may have."
"Ms. Callye Christopher","Rated 1.0 out of 5","8 years ago","","Thank you Callye for your 6th negative review at all our locations in the same week. We appreciate the tactic and invite you to contact us at customercare@tedbritt.com to discuss how all of our dealerships have under met you automotive needs all in the same week. We look forward to your response Callye!"
"Melvin Kleinsasser","Rated 5.0 out of 5","8 years ago","","Thank you Melvin for the rating!"
"snowymtnwolf","Rated 5.0 out of 5","8 years ago","When you want them to work on your Ford diesel truck and only your Ford diesel truck. No cars, SUVs etc. FORD TRUCKS !!!!They know what they are doing !!!","Thank you for the rating!"
"Joshua Brown","Rated 5.0 out of 5","9 years ago","","Thank you Joshua for the rating!"
"alan ficerai","Rated 5.0 out of 5","9 years ago","Guys did a great job on by truck. Service was great, technicians are egually great, very knowledgeable.","Thank you for the rating!"
"Dan Tabler","Rated 5.0 out of 5","9 years ago","These guys are simply the best. My last visit was due to a warranty item associated with the Turbo. They were on it so fast it was almost like a NASCAR pit crew. I've been taking my trucks there for at least 3 years. They like no one else understand I make my living with my truck.","Dan, thank you for shouting out our Truck Repair Center!"
"Dan Horneman","Rated 5.0 out of 5","11 years ago","","Thank you for the rating!"`;

document.getElementById('csvInput').value = DEFAULT_CSV;

// --- COLOR SYNC LOGIC ---
const colorPicker = document.getElementById('primaryColor');
const colorText = document.getElementById('primaryColorText');

// Update Text when Picker changes
colorPicker.addEventListener('input', (e) => {
    colorText.value = e.target.value.toUpperCase();
});

// Update Picker when Text changes (if valid hex)
colorText.addEventListener('input', (e) => {
    let val = e.target.value;
    if (!val.startsWith('#')) val = '#' + val;
    if (/^#[0-9A-F]{6}$/i.test(val)) {
        colorPicker.value = val;
    }
});

// --- TABS & UTILS ---
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabName + 'Tab').classList.add('active');
    document.querySelector(`button[onclick="switchTab('${tabName}')"]`).classList.add('active');
}

function copyCode() {
    const copyText = document.getElementById("finalCode");
    copyText.select();
    document.execCommand("copy");
    alert("Code copied to clipboard!");
}

// --- GENERATOR LOGIC ---
document.getElementById('generateBtn').addEventListener('click', generateWidget);

function generateWidget() {
    // 1. Gather Inputs
    const config = {
        primaryColor: document.getElementById('primaryColorText').value,
        h2: document.getElementById('headingText').value,
        ctaLink: document.getElementById('ctaLink').value || 'https://google.com',
        overallRating: document.getElementById('overallRating').value,
        totalReviews: document.getElementById('totalCount').value,
        minRating: document.getElementById('minRating').value,
        exclude: document.getElementById('excludeText').value.split(',').map(s => s.trim()).filter(s => s),
        csv: document.getElementById('csvInput').value
    };

    // 2. Parse CSV Data (Using new surgical cleanup)
    const cleanData = parseCSV(config.csv, config.exclude, config.minRating);
    
    // 3. Build Template
    const widgetCode = buildHTML(config, cleanData);

    // 4. Update UI
    document.getElementById('finalCode').value = widgetCode;
    
    const previewContainer = document.getElementById('widgetPreviewContainer');
    previewContainer.innerHTML = widgetCode;
    
    runScriptsInPreview(previewContainer);
    switchTab('preview');
}

function parseCSV(csvText, excludeWords, minRating) {
    const lines = csvText.trim().split('\n').filter(line => line.trim());
    const parsed = [];
    
    const parseLine = (text) => {
        const result = [];
        let cell = '';
        let inQuotes = false;
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                result.push(cell.trim());
                cell = '';
            } else {
                cell += char;
            }
        }
        result.push(cell.trim());
        return result;
    };

    for (let i = 1; i < lines.length; i++) {
        const cols = parseLine(lines[i]);
        
        // 1. Get Rating
        let ratingVal = cols[1] || '5';
        const match = ratingVal.match(/rated?\s*(\d+\.?\d*)/i);
        if (match) ratingVal = match[1];
        const ratingNum = parseFloat(ratingVal) || 5;

        // Filter by Min Rating
        if (ratingNum < minRating) continue;

        // 2. Clean Text (ADVANCED CLEANUP)
        let text = cols[3] || '';
        text = text.replace(/^"|"$/g, ''); 
        
        // A. Remove "Price assessment:" garbage
        text = text.replace(/^Price assessment:?$/i, "");
        
        // B. Remove Price Tags from start or end (e.g. "Reasonable price")
        const priceTags = 'Reasonable price|Great price|Overpriced|Not sure';
        const startPriceRegex = new RegExp('^(' + priceTags + ')\\s*', 'gi');
        const endPriceRegex = new RegExp('\\s*(' + priceTags + ')$', 'gi');
        text = text.replace(startPriceRegex, '').replace(endPriceRegex, '');

        // C. Remove Mashed Metadata (The Heavy Lifter)
        // Looks for "Services", "Positive", or "Critical" followed immediately by a Capital Letter (e.g. ServicesGeneral)
        // OR followed by a colon (e.g. Services:)
        // This cuts off everything from that point to the end of the string.
        text = text.replace(/(?:[.!?])?(?:Services|Positive|Critical)(?:[A-Z].*|:.*)$/g, "");

        // D. Remove loose "Services:" at end of string if missed above
        text = text.replace(/\s+Services:.*$/gi, ''); 

        // E. Run manual exclusions
        excludeWords.forEach(word => {
            const regex = new RegExp(word, "gi");
            text = text.replace(regex, "");
        });

        // F. Final Trim of trailing punctuation that might be left behind (e.g. "Great job.")
        // (Optional: kept simple for now)

        const name = (cols[0] || 'Anonymous').replace(/^"|"$/g, '');
        const date = (cols[2] || '').replace(/^"|"$/g, '');

        parsed.push({
            name: name,
            rating: ratingNum,
            date: date,
            text: text.trim(),
            avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
        });
    }
    return parsed;
}

function buildHTML(config, data) {
    const jsonString = JSON.stringify(data);

    return `
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
<style>
    #gr-widget-root {
        --gr-primary: ${config.primaryColor};
        --gr-bg: #ffffff;
        --gr-text: #333333;
    }

    #gr-widget-root .reviews-carousel-section * { margin: 0; padding: 0; box-sizing: border-box; }

    #gr-widget-root .reviews-carousel-section {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        padding: 40px 20px;
        max-width: 1200px;
        margin: 0 auto;
    }

    #gr-widget-root .reviews-carousel-header { text-align: center; margin-bottom: 30px; }
    #gr-widget-root .reviews-carousel-header h2 { font-size: 28px; color: var(--gr-text); margin-bottom: 10px; font-weight: 700; }

    #gr-widget-root .reviews-overall-rating { display: flex; align-items: center; justify-content: center; gap: 15px; margin-top: 15px; }
    #gr-widget-root .reviews-rating-number { font-size: 42px; font-weight: bold; color: var(--gr-primary); }
    
    #gr-widget-root .reviews-stars { display: inline-flex; gap: 4px; align-items: center; }
    #gr-widget-root .reviews-star { color: #fbbc04; font-size: 22px; }
    #gr-widget-root .reviews-star.empty { color: #ddd; }
    #gr-widget-root .reviews-review-count { color: #666; font-size: 15px; }

    /* FADE EFFECT & WRAPPER */
    #gr-widget-root .reviews-carousel-wrapper {
        position: relative; margin: 0 50px; overflow: hidden;
        -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    }

    #gr-widget-root .reviews-carousel {
        display: flex; transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        gap: 20px; padding: 10px 0;
    }

    /* CARD UPDATES */
    #gr-widget-root .reviews-review-card {
        min-width: calc(33.333% - 14px);
        min-height: 300px;
        background: var(--gr-bg);
        border: 1px solid #e0e0e0;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        display: flex;
        flex-direction: column; 
    }

    #gr-widget-root .reviews-review-card:hover { transform: translateY(-3px); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12); }

    #gr-widget-root .reviews-review-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }

    #gr-widget-root .reviews-reviewer-avatar {
        width: 45px; height: 45px; border-radius: 50%;
        background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
        display: flex; align-items: center; justify-content: center;
        color: white; font-weight: bold; font-size: 18px; flex-shrink: 0;
    }

    #gr-widget-root .reviews-reviewer-info { flex: 1; min-width: 0; }
    
    #gr-widget-root .reviews-reviewer-name {
        font-weight: 600; color: #333; font-size: 15px; margin-bottom: 3px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    #gr-widget-root .reviews-review-date { color: #999; font-size: 12px; }
    
    #gr-widget-root .reviews-review-stars { display: flex; gap: 2px; margin-bottom: 10px; }
    #gr-widget-root .reviews-review-stars .reviews-star { font-size: 16px; }

    #gr-widget-root .reviews-review-text {
        color: #555; line-height: 1.5; font-size: 14px;
        display: -webkit-box; 
        -webkit-line-clamp: 8;
        -webkit-box-orient: vertical;
        overflow: hidden; min-height: 1.2em;
    }

    /* BUTTONS */
    #gr-widget-root .reviews-carousel-container { position: relative; max-width: 1200px; margin: 0 auto; }
    
    #gr-widget-root .reviews-carousel-btn {
        position: absolute; top: 50%; transform: translateY(-50%);
        background: #ffffff; border: 1px solid #eee; width: 44px; height: 44px;
        border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1); transition: all 0.3s ease; z-index: 20;
        font-size: 24px; color: var(--gr-primary);
    }

    #gr-widget-root .reviews-carousel-btn:hover {
        background: var(--gr-primary); color: #fff; transform: translateY(-50%) scale(1.1);
    }
    #gr-widget-root .reviews-carousel-btn.prev { left: 0; }
    #gr-widget-root .reviews-carousel-btn.next { right: 0; }

    #gr-widget-root .reviews-carousel-dots { display: flex; justify-content: center; gap: 8px; margin: 25px 0; }
    
    #gr-widget-root .reviews-dot {
        width: 8px; height: 8px; border-radius: 50%; background: #ddd;
        cursor: pointer; transition: all 0.3s ease;
    }
    #gr-widget-root .reviews-dot.active { background: var(--gr-primary); width: 20px; border-radius: 4px; }

    #gr-widget-root .reviews-cta-container { text-align: center; margin-top: 20px; }
    
    #gr-widget-root .reviews-cta-button {
        display: inline-block; background-color: var(--gr-primary); color: #ffffff;
        text-decoration: none; padding: 12px 28px; border-radius: 10px;
        font-weight: 600; font-size: 16px; transition: background-color 0.3s ease, transform 0.2s ease;
        box-shadow: 0 4px 12px rgba(66, 133, 244, 0.25);
    }
    #gr-widget-root .reviews-cta-button:hover {
        background-color: var(--gr-primary); transform: translateY(-2px); opacity: 0.9;
    }

    @media (max-width: 1024px) { #gr-widget-root .reviews-review-card { min-width: calc(50% - 10px); } }
    @media (max-width: 768px) { 
        #gr-widget-root .reviews-review-card { min-width: 100%; }
        #gr-widget-root .reviews-carousel-wrapper { margin: 0 45px; }
        #gr-widget-root .reviews-carousel-btn { width: 36px; height: 36px; font-size: 18px; }
    }
</style>

<div id="gr-widget-root">
<section class="reviews-carousel-section">
    <div class="reviews-carousel-header">
        <h2>${config.h2}</h2>
        <div class="reviews-overall-rating">
            <div class="reviews-rating-number">${config.overallRating}</div>
            <div>
                <div class="reviews-stars" id="reviewsOverallStars"></div>
                <div class="reviews-review-count">Based on ${config.totalReviews} reviews</div>
            </div>
        </div>
    </div>

    <div class="reviews-carousel-container">
        <button class="reviews-carousel-btn prev" onclick="reviewsCarouselMove(-1)" aria-label="Previous">‹</button>
        <div class="reviews-carousel-wrapper">
            <div class="reviews-carousel" id="reviewsCarousel"></div>
        </div>
        <button class="reviews-carousel-btn next" onclick="reviewsCarouselMove(1)" aria-label="Next">›</button>
    </div>
    
    <div class="reviews-carousel-dots" id="reviewsCarouselDots"></div>

    <div class="reviews-cta-container">
        <a href="${config.ctaLink}" target="_blank" rel="noopener noreferrer" class="reviews-cta-button">Leave Us a Review!</a>
    </div>
</section>
</div>

<script>
(function() {
    'use strict';
    
    const reviewsData = ${jsonString};
    const overallRating = ${config.overallRating};
    
    let currentIndex = 0;
    let cardsPerView = 3;
    let autoScrollInterval;

    function renderStars(rating) {
        let h = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) h += '<i class="fa-solid fa-star reviews-star"></i>';
            else if (i === Math.ceil(rating) && (rating % 1) >= 0.3) h += '<i class="fa-solid fa-star-half-stroke reviews-star"></i>';
            else h += '<i class="fa-solid fa-star reviews-star empty"></i>';
        }
        return h;
    }

    function init() {
        document.getElementById('reviewsOverallStars').innerHTML = renderStars(overallRating);
        
        const carousel = document.getElementById('reviewsCarousel');
        carousel.innerHTML = reviewsData.map(r => \`
            <div class="reviews-review-card">
                <div class="reviews-review-header">
                    <div class="reviews-reviewer-avatar">\${r.avatar}</div>
                    <div class="reviews-reviewer-info">
                        <div class="reviews-reviewer-name">\${r.name}</div>
                        <div class="reviews-review-date">\${r.date}</div>
                    </div>
                </div>
                <div class="reviews-review-stars">\${renderStars(r.rating)}</div>
                <div class="reviews-review-text">\${r.text}</div>
            </div>
        \`).join('');

        updateView();
        startAutoScroll();
    }

    function updateView() {
        if (window.innerWidth <= 768) cardsPerView = 1;
        else if (window.innerWidth <= 1024) cardsPerView = 2;
        else cardsPerView = 3;
        
        renderDots();
        moveCarousel();
    }

    function renderDots() {
        const dotsContainer = document.getElementById('reviewsCarouselDots');
        const maxDots = reviewsData.length - cardsPerView + 1;
        if(maxDots < 1) return;
        
        dotsContainer.innerHTML = Array(maxDots).fill(0).map((_, i) => 
            \`<div class="reviews-dot \${i === currentIndex ? 'active' : ''}" onclick="reviewsCarouselGoToSlide(\${i})"></div>\`
        ).join('');
    }

    function moveCarousel() {
        const carousel = document.getElementById('reviewsCarousel');
        const cardWidth = carousel.children[0].offsetWidth + 20;
        carousel.style.transform = \`translateX(-\${currentIndex * cardWidth}px)\`;
        
        document.querySelectorAll('.reviews-dot').forEach((d, i) => {
            d.classList.toggle('active', i === currentIndex);
        });
    }

    window.reviewsCarouselMove = function(dir) {
        const maxIndex = reviewsData.length - cardsPerView;
        currentIndex += dir;
        if (currentIndex < 0) currentIndex = maxIndex;
        if (currentIndex > maxIndex) currentIndex = 0;
        moveCarousel();
        resetTimer();
    };

    window.reviewsCarouselGoToSlide = function(idx) {
        currentIndex = idx;
        moveCarousel();
        resetTimer();
    };

    function startAutoScroll() {
        autoScrollInterval = setInterval(() => window.reviewsCarouselMove(1), 5000);
    }

    function resetTimer() {
        clearInterval(autoScrollInterval);
        startAutoScroll();
    }

    window.addEventListener('resize', updateView);
    init();
})();
<\/script>
`;
}

function runScriptsInPreview(container) {
    const scripts = container.getElementsByTagName("script");
    for (let i = 0; i < scripts.length; i++) {
        eval(scripts[i].innerText);
    }
}