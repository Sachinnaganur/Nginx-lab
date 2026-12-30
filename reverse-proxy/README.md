# NGINX Reverse Proxy

## About

This project demonstrates how to configure **NGINX as a reverse proxy** for a Node.js backend application running on Ubuntu Server.

A reverse proxy receives requests from clients and forwards them to a backend server. The backend processes the request and sends its response back through NGINX.

## What We Built

- Created a simple Node.js backend application.
- Ran the backend server on port `3000`.
- Configured NGINX to listen for incoming HTTP requests.
- Used NGINX to forward client requests to the Node.js backend.
- Verified the backend response directly and through NGINX.
- Checked NGINX access logs.

## How It Works

1. A user sends an HTTP request through a browser.
2. NGINX receives the request on port `80`.
3. NGINX forwards the request to the Node.js backend on port `3000`.
4. The Node.js application processes the request.
5. The response travels back through NGINX to the client.

## Request Flow

```text
Client / Browser
       |
       | HTTP Request
       v
   NGINX :80
       |
       | Reverse Proxy
       v
 Node.js Backend :3000
       |
       | HTTP Response
       v
   NGINX
       |
       v
Client / Browser
```

## Project Structure

```text
reverse-proxy/
├── backend/
│   └── server.js
├── configs/
│   └── nginx-server.conf
└── screenshots/
    ├── 01-backend-direct-response.jpg
    ├── 02-nginx-proxy-response.jpg
    └── 03-access-log.jpg
```

## Testing & Verification

- **Backend test:** Verified that the Node.js application responds directly.
- **Proxy test:** Accessed the application through NGINX and received the backend response.
- **Browser test:** Successfully accessed the application using the NGINX endpoint.
- **Access logs:** Verified that NGINX recorded incoming requests.

## What I Learned

- What a reverse proxy is and why it is used.
- How NGINX communicates with a backend application.
- How to configure an NGINX `proxy_pass` directive.
- How to troubleshoot upstream connection errors.
- How to verify requests through NGINX access logs.

## Environment

- Ubuntu Server
- NGINX
- Node.js
- JavaScript
- VirtualBox