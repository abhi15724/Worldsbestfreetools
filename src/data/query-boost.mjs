// Search-driven SEO boosts, added from real Search Console queries (Nov 2026).
// Per tool: title / desc override (optional), kw = real searches to target, faq = [question, answer] pairs written to answer those searches.
// seo() in tools.mjs merges these in front of the generic defaults. Answers are shown on the page and in FAQPage schema.
export const BOOST={
'emi-calculator':{
 title:'EMI Calculator – EMI Formula, Total Interest (Free)',
 desc:'Free EMI calculator: see how EMI is calculated with the formula EMI = P×r×(1+r)^n ÷ ((1+r)^n−1). Get monthly EMI, total interest and total payment.',
 kw:['how to calculate emi formula','how emi is calculated','what is the formula for emi calculation'],
 faq:[
 ['What is the formula for EMI calculation?','EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly instalments. This is the reducing-balance formula most banks use.'],
 ['How is EMI calculated?','Convert the yearly interest rate to a monthly rate, convert the tenure to months, then put the loan amount, monthly rate and number of months into the EMI formula. For example, a loan of ₹10,00,000 at 8.5% for 20 years gives an EMI of about ₹8,678. The calculator above does these steps for you.'],
 ['How to calculate EMI for a loan step by step?','1) Divide the annual rate by 12 and by 100 to get r. 2) Multiply the years by 12 to get n. 3) Calculate (1 + r)^n. 4) Apply EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). Total interest is EMI × n − P.']]},
'gst-calculator':{
 title:'GST Calculator India – Add or Remove GST (Free)',
 desc:'Free GST calculator for India: see how GST is calculated, add GST to a price or remove it from a GST-inclusive amount. GST amount and total shown instantly.',
 kw:['how gst calculated','how to calculate gst','gst calculation formula','gst calculator india'],
 faq:[
 ['How is GST calculated?','To add GST: GST amount = price × GST rate ÷ 100, and price including GST = price + GST amount. For example, ₹1,000 at 18% GST gives ₹180 GST and a total of ₹1,180.'],
 ['How do I remove GST from a GST-inclusive price?','Original price = inclusive price × 100 ÷ (100 + GST rate). For example, ₹1,180 including 18% GST has an original price of ₹1,000 and GST of ₹180.'],
 ['What is the difference between CGST, SGST and IGST?','For a sale within one state, the GST is split equally between CGST (central) and SGST (state), so 18% GST is 9% CGST + 9% SGST. For a sale between states, the full amount is charged as IGST. The total tax is the same.']]},
'website-word-count-estimator':{
 title:'Website Word Counter – Count Words on Any Web Page',
 desc:'Free website word counter: copy a page\'s text or HTML, paste it and see how many words, characters and sentences it has, plus the reading time.',
 kw:['how many words does my website have','website word counter','website word count','count words on a web page'],
 faq:[
 ['How many words does my website have?','Open the page, select all the text (Ctrl+A or Cmd+A), copy it and paste it into the box above. You can also paste the page\'s HTML and the tool counts the visible words only. Repeat for each page you want to check. This tool counts one page at a time and does not crawl a whole site.'],
 ['Does it count words in the HTML code or only the visible text?','When you paste HTML, it counts the visible text and ignores tags and scripts, so the number is close to what a visitor reads.'],
 ['How many words should a web page have?','There is no fixed number. Write as much as the topic needs to answer the visitor\'s question clearly. Very short pages with little real content are more likely to be treated as thin, so check your important pages.']]},
'word-counter':{
 title:'Word Counter – Count Words & Characters Online (Free)',
 desc:'Free online word counter: count words, characters, sentences and reading time as you type or paste. Works for essays, articles and website text. No signup.',
 kw:['website word counter','word counter online free','count words and characters'],
 faq:[
 ['How do I count the words on a web page?','Select and copy the text from the page, paste it into the box above and the count updates instantly. To count only the visible text from page code, use our Website Word Count Estimator.'],
 ['How does the word counter count words?','It splits the text on spaces and line breaks, which matches how most word processors count. Hyphenated words and numbers count as one word.']]},
'video-bitrate-calculator':{
 title:'Video Bitrate Calculator – Bitrate for Target File Size',
 desc:'Free video bitrate calculator: enter target file size, duration and audio bitrate to get the video bitrate in kbps and Mbps. Shows how to find your bitrate.',
 kw:['what\'s my bitrate','what is my video bitrate','how to calculate video bitrate','bitrate calculator'],
 faq:[
 ['What\'s my bitrate?','Bitrate = file size × 8 ÷ duration. For example, a 500 MB video that is 20 minutes long has a total bitrate of about 3,333 kbps (500 × 8,000 ÷ 1,200 seconds). To read the exact bitrate of a file, open its Properties (Details tab) or use a media info tool. This calculator works the other way: it tells you the bitrate you need to reach a target file size.'],
 ['How do I calculate the video bitrate for a target file size?','Total bitrate (kbps) = file size in MB × 8,000 ÷ duration in seconds. Subtract your audio bitrate to get the video bitrate. With 500 MB, 20 minutes and 192 kbps audio, the video bitrate is about 3,141 kbps (3.14 Mbps).']]},
'gps-speedometer':{
 title:'How Fast Am I Going? Free GPS Speedometer Online',
 desc:'Free online GPS speedometer: see how fast you are going in km/h or mph using your phone\'s location, plus top speed, average speed and distance. No app needed.',
 kw:['how fast am i going','how fast am i moving','check my speed online','gps speedometer online'],
 faq:[
 ['How fast am I going?','Open this page on your phone, allow location access and press start. The tool reads speed from your device\'s GPS and shows it in km/h or mph. It works best outdoors with a clear view of the sky. Ask a passenger to read it and never use it while driving.'],
 ['Is the GPS speedometer accurate?','It is an estimate and can differ from your vehicle\'s speedometer. Readings are smoothest above about 10 km/h and can jump at very low speeds, indoors or in tunnels. Do not rely on it for legal, safety or racing purposes.']]},
'password-generator':{
 title:'Password Generator – Create a Strong Random Password',
 desc:'Free password generator: create a strong random password of 8 to 128 characters in your browser and learn how to make a secure one. Nothing is sent to a server.',
 kw:['how to create a password','how to create a strong password','create a secure password'],
 faq:[
 ['How to create a strong password?','Make it long (at least 12 to 16 characters), random, and unique for every account. Mix upper and lower case letters, digits and symbols, and avoid names, birthdays and common words. Press Generate above to get a random password, then save it in a password manager.'],
 ['How long should a password be?','Use at least 12 characters, and 16 or more for important accounts such as email and banking. Longer random passwords are far harder to guess than short complex ones.'],
 ['Is a generated password safe?','The characters come from your browser\'s cryptographic random number generator and the password is created on your device, not on a server. It is only safe if you keep it secret, use it for one account only and turn on two-factor authentication where you can.']]},
'barcode-check-digit-calculator':{
 title:'Barcode Check Digit Calculator – EAN, UPC, GTIN',
 desc:'Free barcode check digit calculator: find the GS1 check digit for EAN-8, UPC-A, EAN-13 and GTIN-14, and learn what a check digit on a barcode is.',
 kw:['what is a check digit on a barcode','barcode check digit','how to calculate check digit','ean 13 check digit calculator'],
 faq:[
 ['What is a check digit on a barcode?','The check digit is the last digit of a barcode number. It is calculated from the digits before it, so a scanner can detect a mistyped or misread number. If the check digit does not match, the scan is rejected.'],
 ['How is the barcode check digit calculated?','Starting from the digit next to the check digit and moving left, multiply the digits alternately by 3 and 1. Add the results. The check digit is the number that brings the total up to the next multiple of 10 (0 if it is already one). For the EAN-13 400638133393, the sum is 89, so the check digit is 1, giving 4006381333931.'],
 ['Which barcodes use a check digit?','EAN-8, EAN-13, UPC-A and GTIN-14 all end with a GS1 check digit calculated the same way.']]},
'barcode-generator':{
 kw:['what is a check digit on a barcode','barcode check digit'],
 faq:[
 ['What is the check digit in a barcode?','It is the final digit of EAN and UPC numbers, calculated from the other digits to catch typing and scanning errors. Use our Barcode Check Digit Calculator to work it out before you generate the barcode.']]},
'video-link-downloader':{
 title:'Video Link Downloader – Save a Video from a Direct Link',
 desc:'Free video link downloader: paste a direct link to a video file (.mp4, .webm, .mov) and save it to your device with progress. For videos you own or may save.',
 kw:['free link to video','link video downloader','website video link downloader','download video from direct link'],
 faq:[
 ['How do I download a video from a link?','Paste the direct link to the video file (an address ending in .mp4, .webm or .mov) into the box and press Download. The file goes straight from the host to your device. The link must point to the file itself, not to a web page that plays the video.'],
 ['Can I download videos from YouTube, Instagram or Facebook with this?','No. This tool works only with direct file links and only for videos you own or have permission to save. It does not download from YouTube, Instagram, Facebook, TikTok or similar platforms.'],
 ['Why does the download fail for some links?','Some hosts block downloads started from other websites. If that happens, use the Open link button and save the file with your browser. Very large files may also be better saved directly in your browser.']]},
'file-downloader-from-url':{
 title:'Download File from URL Online – Free File Downloader',
 desc:'Free online file downloader: paste a direct URL to download a PDF, image, audio, document or archive to your device with progress. Only for files you may save.',
 kw:['download file from url online','download file from url','online file downloader','save file from link'],
 faq:[
 ['How do I download a file from a URL online?','Paste the direct link to the file into the box and press Download. The file is fetched by your browser and saved with its original name. The link must point to the file itself, such as a PDF or image, not to a page that contains it.'],
 ['Does this bypass logins or paywalls?','No. It works only with publicly available direct file links and does not bypass logins, paywalls or download protections. Download only files you own or have permission to use.']]},
'sha256-file-hash-checker':{
 title:'SHA-256 Checker – Verify a File\'s Hash Online (Free)',
 desc:'Free SHA checker: calculate a file\'s SHA-256 hash on your device and compare it with the expected hash to confirm it is unchanged. Nothing is uploaded.',
 kw:['sha checker','sha256 checker','sha256 checksum online','verify file hash online'],
 faq:[
 ['How do I check the SHA-256 hash of a file?','Choose the file, paste the SHA-256 hash published by the source into the expected-hash box and run the check. If the hashes match, the file is identical to the original. If they differ, the file was changed or corrupted, so download it again from the official source.'],
 ['Is my file uploaded when I use this SHA checker?','No. The hash is calculated in your browser on your device and the file is not uploaded. To hash text instead of a file, use our SHA-512 Text Hash Generator, which also gives SHA-256, SHA-384 and SHA-1.']]},
'sha512-hash-generator':{
 kw:['sha checker','sha256 generator online','sha512 generator'],
 faq:[
 ['How do I check or generate a SHA hash of text?','Type or paste the text and the tool shows its SHA-512, SHA-384, SHA-256 and SHA-1 hashes. To verify a downloaded file instead, use our SHA-256 File Hash Checker.']]},
'nps-calculator':{
 title:'NPS Calculator – National Pension System Pension & Corpus',
 desc:'Free NPS calculator (National Pension System, India): estimate your retirement corpus, lump sum and monthly pension from contribution, age and return.',
 kw:['nps calculator','nps pension calculator','national pension system calculator','nps return calculator'],
 faq:[
 ['What is an NPS calculator?','It estimates the corpus and monthly pension you could build with the National Pension System (India). Enter your monthly contribution, current age, expected return, the share of the corpus used to buy an annuity (minimum 40%) and the annuity rate. This is not the Net Promoter Score.'],
 ['How is NPS pension calculated?','The corpus at 60 grows from your monthly contributions at the expected return. A part of it (at least 40%) buys an annuity that pays the monthly pension, and the rest is the lump sum. For example, ₹5,000 a month from age 30 at 10% grows to about ₹1.14 crore at 60. NPS returns are market-linked and not guaranteed, so treat results as an illustration and check current NPS rules.']]},
'reaction-time-test':{
 title:'Reaction Time Test – Check Your Reaction Speed Online',
 desc:'Free online reaction time test: click when the box turns green and see your reaction time in milliseconds, with your best and average over five tries.',
 kw:['reaction time test','online reaction time test','reaction test','how fast is my reaction time'],
 faq:[
 ['What is a good reaction time?','The average human visual reaction time is around 200 to 270 milliseconds. Tiredness, distraction, age, your device and screen refresh rate all affect the result, so take several attempts and look at the average.'],
 ['How does the reaction time test work?','Click to start, wait for the box to turn green, then click as fast as you can. Clicking before it turns green does not count. The tool shows your time in milliseconds plus your best and average of the last five tries.']]},
'font-converter':{
 title:'Font Converter Online – TTF, OTF, WOFF, WOFF2',
 desc:'Free online font converter: convert TTF, OTF, WOFF and WOFF2 files in your browser. Choose the target format and download the result. Your font is not uploaded.',
 kw:['font converter online','online font converter','ttf to woff2 converter','convert font file online'],
 faq:[
 ['How do I convert a font online?','Choose your .ttf, .otf, .woff or .woff2 file, select the target format and press Convert font. The tool shows the original and new sizes and gives you the converted file to download. The conversion happens in your browser, so the font file is not uploaded.'],
 ['Which font format is best for websites?','WOFF2. It is the smallest and is supported by modern browsers. Add WOFF only if you must support very old browsers. Always check the font\'s licence before converting or hosting it.']]},
};
