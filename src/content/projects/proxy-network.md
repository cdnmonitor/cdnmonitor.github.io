---
title: Cellular Proxy Network
summary: A proxy network that uses cellular networks to pull clean IPs, costs less than 200 dollars, and has high profit potential
resumeSummary: 'A proxy network on self-owned cellular modems: clean IPs, region changes on demand, under $200 to build.'
year: 2026
role: Design + engineering
tags:
  - Go
  - Networking
  - Infrastructure
order: 4
---

My prior [proxy company](/experience/vanish-proxies/) shut down in 2022 as a
response to shrinking demand in relevant scraping and botting markets. The data
center colocations and subnet leases were not justifiable, especially while I was
completing my BS in Computer Science. Although the business ended, the proxies and
identities have never been larger.

AI agents began to emerge in late 2024, and often involve businesses or
individuals setting up computers, connecting an inference engine to a harness
such as Hermes Agent, Claude Code, or pi, and allowing a model to make both novel
and advanced decisions on computers, such as emailing, booking reservations,
writing code, or even assessing cybersecurity risks. Proxies are now extremely
valuable for individuals who want their agents to work while avoiding rate limits
and 403 responses (forbidden requests). The proxy industry, however, is full of
abuses that need cleaning up. Residential proxy networks largely exploit unread
terms of service in mobile and TV apps, using those devices to tunnel traffic.
That traffic can serve criminal ends, and suspicion falls on the device's owner.
The goal of this project was to build an extremely low-cost proxy network without
malicious usage.

## The requirements

Given prior explanations, the proxy network ultimately needed the following
requirements:

- All devices routing traffic are self owned.
- IP quality must be clean enough to scrape with.
- Multiple locations, with sustainable expansion if necessary.

## Deciding on hardware infrastructure

As stated earlier, any device such as TVs, phones, and printers can operate as a
proxy. Each device already has its own network card, so it can carry only one IP
address. Paying hundreds of dollars per device just to run a proxy wouldn't make
sense. Specialized networking devices, however, hold multiple network cards —
though they cost hundreds to thousands of dollars each. Ultimately, the price per
proxy is what influenced my decision.

After extensive research, I found Marvell travel hotspots that use 4G LTE to
create a Wi-Fi network. I bought them for $35 per proxy, the cheapest option
available.

## Cellular networks and relocation

Cellular networks are an excellent way to set up internet access quickly. With
traditional IP networking, ISPs allocate only /24 subnets and charge for each
additional IP. Those subnets can also be misused and need replacement, or the
location itself may have to change — both expensive outcomes. Cellular networks,
by contrast, pull IP addresses from the nearest tower. Because I
reverse-engineered the USB hotspot's admin panel, commands like rotating the IP
are trivial to send. Finally, because the modems are tiny and easy to move and
store, I can reach more regions by placing them in different locations, and the
SIM provider can be swapped whenever needed.

## Serving infrastructure

The infrastructure has two systems, each with two roles.

**Proxy network**

- **Node** — the machine that has the modems plugged in. When it is set up, it
  points to a hub server and gives itself a name:

  ```sh
  ./hotspotd -mode node -hub-addr hub.example.com:9090 -node-name box1
  ```

- **Hub** — This is where the nodes are managed. It allocates public ports against
  the domain, authenticates every potential customer, handles failsafe issues, and
  tracks its own state as well as traffic for metered coverage.

**Website** — a TypeScript site built for a retro environment, circa 2010.

![The wpm.tools proxy manager: a beige, bevel-bordered console with node health for four nodes and a table of six proxies, each showing its wpm.tools address and port, credentials, data used and days remaining.](wpmtools-status.png)

![The purchase panel: a region selector reading seven available exits in Los Angeles, a bandwidth tier, and an order summary totalling three dollars fifty for one proxy, two gigabytes, one week.](wpmtools-purchase.png)

## Final words

Ultimately, this network has met all my desires. I can see this expanding by
offering people who host these networks with me a split of the data top-up
margins after the cellular carriers collect my margin. I decided not to publish
this code for multiple concerns:

1. The FCC banned foreign routers from entering the USA without approval. That
   would jeopardize the USB hotspot supply chain and raise compliance concerns.
2. AI has various harmful uses. Part of closing my original proxy company was a
   dissatisfaction with catering to people who make their money scalping. I do not
   consider making them more anonymous beneficial for the greater good.
