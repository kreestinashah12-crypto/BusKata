# NETWORK.md: Unit 1 analysis of my live site

Live site: https://kreestinashah12-crypto.github.io/BusKata/

<!-- Do this on your LIVE GitHub Pages link: right-click > Inspect > Network tab > refresh. Take screenshots, save them in the images/ folder, and fill every part below in your own words. Delete these comments at the end. -->

## 1. The page request (index.html)
- Method: ____
- Status code: ____
- Screenshot: ![page request](images/network-page.png)

## 2. The data.json request
- Method: ____
- Status code: ____
- Screenshot: ![data.json request](images/network-data.png)

## 3. Three response headers and what they mean
<!-- Click a request > Headers > Response Headers. Pick three that you really see, for example content-type, cache-control, etag, last-modified, server, content-length. -->
1. ____: ____ means ____
2. ____: ____ means ____
3. ____: ____ means ____

## 4. Second load
<!-- Refresh the page again with "Disable cache" UNTICKED. Look at the Status or Size column for 304 or "from cache". -->
- What I saw: ____
- What it means: ____
- Screenshot: ![second load](images/network-second.png)

## 5. Anatomy of my page URL
- Scheme: https
- Host: kreestinashah12-crypto.github.io
- Path: /BusKata/
- (Explain in one line what each part does.)

## 6. DNS result
<!-- In the terminal run: nslookup kreestinashah12-crypto.github.io -->
Paste the result here and explain in one or two lines what the IP address means:
```
(paste nslookup output)
```

## 7. Static or dynamic?
My site is ____ because ____.

## 8. What happens between typing my URL and seeing the page
<!-- Viva question. Write the steps in your own words: DNS lookup, TCP/TLS connection (HTTPS), HTTP GET request, server response, browser reads HTML, then requests style.css, script.js, data.json, then renders. -->