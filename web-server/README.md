# NGINX Web Server

## About

This project demonstrates how to use **NGINX as a web server** to host a simple static website on Ubuntu Server.

Instead of using a development server, we configured NGINX to serve our own HTML page whenever a browser sends an HTTP request.

## What We Did

- Created a simple website using HTML.
- Configured NGINX to serve the website from our project directory.
- Created a custom NGINX server configuration.
- Accessed the website through a web browser.
- Checked how NGINX responds to valid and invalid page requests.
- Monitored incoming requests through NGINX access logs.

## How It Works

1. A user opens the website in a browser.
2. The browser sends an HTTP request to NGINX.
3. NGINX receives the request and looks for the requested file.
4. If the file exists, NGINX serves the website.
5. If the file does not exist, NGINX returns a 404 Not Found response.

## Project Structure

```text
web-server/
├── configs/
│   └── server.conf
├── screenshots/
│   ├── 01-custom-static-website.png
│   ├── 02-http-success.png
│   ├── 03-http-404.png
│   └── 04-access-log.png
└── website/
    └── index.html
```

## Testing & Verification

The following tests were performed:

- **Website access:** Confirmed that the custom website loads successfully.
- **HTTP 200:** Verified a successful response for an existing page.
- **HTTP 404:** Verified the response when requesting a page that does not exist.
- **Access logs:** Checked NGINX logs to observe incoming requests and their response status codes.

## What I Learned

- How NGINX works as a web server.
- How to configure a custom server block.
- How to host static website files.
- The difference between HTTP 200 and HTTP 404.
- How to inspect NGINX access logs.

## Environment

- Ubuntu Server
- NGINX
- HTML
- VirtualBox