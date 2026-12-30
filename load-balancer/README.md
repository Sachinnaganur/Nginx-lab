# NGINX Load Balancer

## About

This project demonstrates how to configure **NGINX as a load balancer** for multiple Node.js backend servers running on Ubuntu Server.

A load balancer distributes incoming client requests across multiple backend servers to improve availability and prevent a single server from handling all the traffic.

## What We Built

- Created three separate Node.js backend applications.
- Configured each backend to run on a different port.
- Configured NGINX with an upstream group containing all three servers.
- Used round-robin load balancing between Server 1 and Server 2.
- Configured Server 3 as a backup server.
- Tested backup failover by stopping the primary servers.
- Verified incoming requests through NGINX access logs.

## How It Works

1. A client sends an HTTP request to NGINX.
2. NGINX receives the request.
3. It distributes requests between Server 1 and Server 2 using round-robin.
4. If both primary servers become unavailable, NGINX forwards requests to Server 3.
5. When a primary server becomes available again, the backup server returns to standby.

## Architecture

```text
             Client / Browser
                    |
                    v
               NGINX :80
                    |
                    v
             Upstream Group
                    |
          +---------+---------+
          |                   |
          v                   v
      Server 1             Server 2
      (Primary)            (Primary)
          |
          |  If both primary servers
          |  are unavailable
          v
      Server 3
       (Backup)
```

## Project Structure

```text
load-balancer/
├── backends/
│   ├── server1.js
│   ├── server2.js
│   └── server3.js
├── configs/
│   └── nginx-load-balancer.conf
└── screenshots/
    ├── 01-three-backend-nodes.png
    ├── 02-server01-response.png
    ├── 03-server02-response.png
    ├── 04-backup-server-running.png
    ├── 05-backup-failover-response.png
    └── 06-access-log.png
```

## Testing & Verification

- **Backend verification:** Confirmed that all three Node.js servers were running.
- **Round-robin testing:** Verified responses from Server 1 and Server 2 through NGINX.
- **Failover testing:** Stopped both primary servers and verified that Server 3 handled incoming requests.
- **Backup verification:** Confirmed that Server 3 was configured as a backup server.
- **Access logs:** Checked NGINX logs to verify incoming requests.

## What I Learned

- What load balancing is and why it is useful.
- How NGINX distributes requests across backend servers.
- How round-robin load balancing works.
- How to configure a backup server using the `backup` parameter.
- How failover helps maintain service availability.

## Environment

- Ubuntu Server
- NGINX
- Node.js
- JavaScript
- VirtualBox