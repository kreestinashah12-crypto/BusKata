# NETWORK.md: Unit 1 analysis of my live site

Live site: https://kreestinashah12-crypto.github.io/BusKata/

## 1. The page request (index.html)
- Method: GET
- Status code: 200 OK
- Request URL: https://kreestinashah12-crypto.github.io/BusKata/
- Screenshot: ![page request](screenshots/network.first.load.png)

The browser asked the GitHub Pages server for the page with GET, and the server answered 200 OK with the HTML.

## 2. The data.json request
- Method: GET
- Status code: 200 OK
- Screenshot: ![data.json request](screenshots/network.data.%20jason.headers.png)

After the page loaded, my script.js called `fetch("data.json")`. This is a second request, made by JavaScript, that brings the route data.

## 3. Three response headers and what they mean
1. **Cache-Control: max-age=600** means the browser may keep its copy of this file for 600 seconds (10 minutes) and reuse it without asking the server again.
2. **Accept-Ranges: bytes** means the server can send just a part of a file if the browser asks for it.
3. **Access-Control-Allow-Origin: \*** means pages from other websites are also allowed to load this file.

## 4. Second load
- What I saw: when I refreshed again, the Size column showed "(disk cache)" for the page, script.js and data.json.
- What it means: the browser used the copy it had saved on my computer instead of downloading the files again, so the page loaded faster. (I did not see a 304 response; the browser did not need to ask the server at all.)
- Screenshot: ![second load](screenshots/network.second.load.page.png)

## 5. Anatomy of my page URL
`https://kreestinashah12-crypto.github.io/BusKata/`
- **Scheme:** `https` means the connection is encrypted and safe.
- **Host:** `kreestinashah12-crypto.github.io` is the name of the server. It is a GitHub Pages address for my GitHub username.
- **Path:** `/BusKata/` is the folder (my repository name) where my site lives. The server gives me `index.html` from that folder.

## 6. DNS result
I ran this in the terminal: `nslookup kreestinashah12-crypto.github.io`

```
Server:  dev.opt
Address:  192.168.18.1

Non-authoritative answer:
Name:    kreestinashah12-crypto.github.io
Addresses:  2606:50c0:8003::153
          2606:50c0:8002::153
          2606:50c0:8001::153
          2606:50c0:8000::153
          185.199.111.153
          185.199.110.153
          185.199.109.153
          185.199.108.153
```

DNS is like a phone book of the internet. It turns the host name into IP addresses, because computers connect using IP addresses, not names. My computer asked my local DNS server (192.168.18.1) and got back 8 addresses: four IPv6 addresses (starting with 2606) and four IPv4 addresses (185.199.108.153 to 185.199.111.153). GitHub gives several addresses so that the site stays available and the load is shared between its servers. "Non-authoritative answer" means the answer came from a DNS server's saved copy, not directly from the owner of the domain.

## 7. Static or dynamic?
My site is **static**. The server sends my HTML, CSS, JavaScript and data.json files exactly as they are stored. No code runs on the server and there is no database. The page feels interactive (search, filter, sort), but that all happens in the browser with JavaScript.

## 8. What happens between typing my URL and seeing the page
1. The browser looks up the host name using DNS and gets the IP address.
2. It opens a secure connection (TCP and TLS) to that server because the URL starts with https.
3. It sends an HTTP GET request for `/BusKata/`.
4. The server replies with status 200 and the HTML file.
5. The browser reads the HTML and finds style.css and script.js, and requests them too.
6. script.js runs and calls `fetch("data.json")`, which is another GET request.
7. JavaScript builds the route cards from the data and the browser shows the page.