export const networksStudyGuide = {
  subjectId: 'networks',
  subjectName: 'Computer Networks',
  title: 'Computer Networks & Internet Protocols',
  subtitle:
    'OSI layers, IP subnetting, DNS, TCP/UDP, HTTP/2/3, routing, and TLS security.',
  estimatedReadMinutes: 20,
  overview:
    'Every web request travels across DNS, IP routing, TCP or QUIC, and TLS before reaching an app server. Learn the layered model, subnet math, handshakes, congestion control, and modern HTTP/3 step by step.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'OSI Layers, IP Addressing, Ports & DNS',
      summary:
        'Map how data moves from cables to web browsers and recognize the core protocols and ports you meet every day.',
      keyConcepts: [
        {
          term: 'OSI 7-Layer Model',
          description:
            'Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), Application (7). Real internet stacks collapse layers 5 to 7 into Application (TCP/IP 4-layer model).',
        },
        {
          term: 'MAC vs IP Addresses',
          description:
            'MAC addresses (48-bit, Layer 2) handle local LAN frame delivery via switches. IP addresses (32-bit IPv4 or 128-bit IPv6, Layer 3) handle global routing across networks via routers.',
        },
        {
          term: 'Core Default Ports',
          description:
            'Remember: **22** (SSH), **53** (DNS), **80** (HTTP), **443** (HTTPS). `127.0.0.1` is always the local loopback host (`localhost`).',
        },
        {
          term: 'DNS Resolution & Records',
          description:
            'DNS translates domain names to IP addresses. `A` maps to IPv4, `AAAA` maps to IPv6, `CNAME` aliases names, `MX` routes email, and `TXT` stores verification strings.',
        },
        {
          term: 'DHCP & ARP',
          description:
            '**DHCP** assigns IP, subnet mask, and gateway automatically. **ARP** broadcasts locally to map an IPv4 address to its matching MAC address.',
        },
        {
          term: 'TCP vs UDP',
          description:
            '**TCP** is connection-oriented and reliable (in-order delivery, retransmits). **UDP** is lightweight and connectionless (lower overhead for DNS, gaming, streaming, and QUIC).',
        },
      ],
      codeExamples: [
        {
          title: 'Everyday Network Debugging Commands',
          code: `# Resolve DNS A and AAAA records
dig example.com A
dig example.com AAAA +short

# Inspect HTTP response headers quickly
curl -I https://example.com

# Trace router hops using incrementing TTL
traceroute example.com`,
          note: '`dig +short` prints only the resolved IP, and `curl -I` sends a lightweight HEAD request to check status and caching.',
        },
        {
          title: 'Quick HTTP Status Code Families',
          code: `2xx  Success      -> 200 OK, 201 Created, 204 No Content
3xx  Redirect     -> 301 Permanent, 304 Not Modified
4xx  Client Error -> 400 Bad Req, 401 Unauth, 404 Not Found
5xx  Server Error -> 500 Internal, 502 Bad Gateway, 503 Down`,
          note: '`401` means unauthenticated (who are you?); `403` means authenticated but forbidden (no permission).',
        },
      ],
      bestPractices: [
        'Layer-2 switches forward using MAC addresses; Layer-3 routers forward using IP prefixes.',
        'Use `GET` for safe reads, `PUT`/`DELETE` for idempotent changes, and `POST` for creates.',
        'Always verify HTTPS (port 443) is used for any login, token, or user data traffic.',
        'Check DNS first (`dig`), then connectivity (`ping`/`curl`), then app status codes when debugging.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Subnetting (CIDR), NAT, TCP Handshake & TLS',
      summary:
        'Calculate subnet host counts fast, follow the TCP 3-way handshake, and understand how HTTPS encrypts connections.',
      keyConcepts: [
        {
          term: 'CIDR Subnet Math',
          description:
            'A `/n` prefix leaves `32 - n` host bits in IPv4, giving `2^(32 - n)` total addresses. Subtract 2 (network + broadcast) for usable hosts: `/24` = 254, `/25` = 126, `/26` = 62.',
        },
        {
          term: 'NAT (Network Address Translation)',
          description:
            'NAT lets multiple private LAN devices (`192.168.x.x`, `10.x.x.x`) share a public IPv4 address by rewriting source IP and port numbers at the router.',
        },
        {
          term: 'TCP 3-Way Handshake',
          description:
            'Client sends **SYN**, server replies **SYN-ACK**, client confirms **ACK**. Both sides exchange initial sequence numbers to track bytes reliably.',
        },
        {
          term: 'Flow Control vs Congestion Control',
          description:
            '**Flow control** (`rwnd`) stops a fast sender from overflowing the receiver buffer. **Congestion control** (`cwnd`) stops senders from overwhelming intermediate routers.',
        },
        {
          term: 'HTTP/1.1 vs HTTP/2',
          description:
            'HTTP/2 introduces binary framing, header compression (HPACK), and **stream multiplexing** over one TCP connection, solving HTTP/1.1 application head-of-line blocking.',
        },
        {
          term: 'Hybrid Cryptography in TLS',
          description:
            'TLS uses asymmetric key exchange (like ECDHE) to authenticate and agree on a shared secret, then switches to fast symmetric encryption (like AES-GCM) for actual traffic.',
        },
      ],
      codeExamples: [
        {
          title: 'Fast IPv4 CIDR Cheat Sheet',
          code: `Prefix  Host Bits  Total IPs  Usable Hosts
/24     8          256        254
/25     7          128        126
/26     6          64         62
/27     5          32         30
/28     4          16         14
/30     2          4          2  (point-to-point)`,
          note: 'Double-check `/26`: `32 - 26 = 6` host bits -> `64 - 2 = 62` usable host addresses.',
        },
        {
          title: 'TCP Handshake & Close Sequence',
          code: `Open connection (3-way handshake):
  Client  --- SYN ----------->  Server
  Client  <-- SYN-ACK --------  Server
  Client  --- ACK ----------->  Server

Graceful close (4-way):
  Client  --- FIN ----------->  Server
  Client  <-- ACK ------------  Server
  Client  <-- FIN ------------  Server
  Client  --- ACK (TIME_WAIT)>  Server`,
          note: 'TCP closes each direction independently, allowing half-closed connections while data finishes draining.',
        },
      ],
      bestPractices: [
        'Use private RFC 1918 ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) inside internal VPCs.',
        'Prefer `HTTP/2` or `HTTP/3` in production reverse proxies for lower latency and header overhead.',
        'Remember ICMP Time Exceeded plus incrementing TTL is how `traceroute` reveals each router hop.',
        'Use `TLS 1.3` where supported for faster 1-RTT handshakes and stronger cipher defaults.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'QUIC/HTTP3, Routing, Congestion & Modern Internals',
      summary:
        'Explore TCP head-of-line blocking, `TIME_WAIT`, BDP sizing, BGP Anycast, Longest Prefix Match, and Forward Secrecy.',
      keyConcepts: [
        {
          term: 'QUIC & HTTP/3 over UDP',
          description:
            'In HTTP/2 over TCP, losing one packet stalls **all** streams waiting for in-order bytes. QUIC isolates streams over UDP so loss only pauses the affected stream, with built-in TLS 1.3.',
        },
        {
          term: 'TIME_WAIT (2 * MSL)',
          description:
            'After active close, TCP waits `2 * MSL` so a retransmitted peer `FIN` still gets an `ACK` and delayed duplicate packets expire before the same IP/port 4-tuple is reused.',
        },
        {
          term: 'Longest Prefix Match & BGP',
          description:
            'Routers always pick the most specific matching route (longest prefix, e.g., `/24` beats `/16`). **BGP** exchanges routes between Autonomous Systems; OSPF works inside one AS.',
        },
        {
          term: 'TCP Reno Congestion Response',
          description:
            '**Triple duplicate ACK** halves `cwnd` (Fast Recovery) because packets still flow. A **timeout (RTO)** signals severe loss and resets `cwnd` back to `1 MSS` (Slow Start).',
        },
        {
          term: 'Bandwidth-Delay Product (BDP)',
          description:
            '`BDP = Bandwidth * RTT` gives the bytes in flight needed to saturate a link. Links with large BDP need TCP Window Scaling beyond the base 65,535-byte header limit.',
        },
        {
          term: 'Forward Secrecy & BGP Anycast',
          description:
            '**ECDHE** guarantees past TLS captures stay safe even if the long-term server key leaks later. **Anycast** lets CDNs advertise one IP globally so BGP picks the nearest edge.',
        },
      ],
      codeExamples: [
        {
          title: 'Bandwidth-Delay Product (BDP) Example',
          code: `Link bandwidth = 100 Mbps = 100,000,000 bits/sec
Round-trip time = 80 ms   = 0.08 sec

BDP = 100,000,000 * 0.08
    = 8,000,000 bits
    = 1,000,000 bytes (1 MB)

Without Window Scaling (64 KB max),
the sender stalls waiting for ACKs on high-latency links.`,
          note: 'Dividing bits by 8 converts throughput into bytes to size TCP send/receive buffers accurately.',
        },
        {
          title: 'Longest Prefix Match Lookup',
          code: `Routing table:
  10.0.0.0/8     -> Gateway A
  10.20.0.0/16   -> Gateway B
  10.20.30.0/24  -> Gateway C

Destination: 10.20.30.42
Matches all three, picks 10.20.30.0/24 (Gateway C)
because /24 is the longest (most specific) prefix.`,
          note: 'Prefix order in config does not matter; routers always choose the longest matching bit mask.',
        },
      ],
      bestPractices: [
        'Use full-duplex switched Ethernet so dedicated send/receive lanes avoid CSMA/CD collisions.',
        'Enable IPv6 Path MTU discovery (allow ICMPv6 Packet Too Big) since IPv6 routers never fragment.',
        'Enable `ECDHE` (TLS 1.3 enforces it) so every session keeps Perfect Forward Secrecy.',
        'Monitor `TIME_WAIT` and ephemeral port exhaustion on high-churn outbound proxy servers.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'Default ports',
      syntax: 'SSH 22 | DNS 53 | HTTP 80 | HTTPS 443',
      description: 'Well-known TCP/UDP ports for common network services.',
    },
    {
      item: 'IP sizes',
      syntax: 'IPv4: 32-bit | IPv6: 128-bit',
      description: 'Address widths separating legacy IPv4 from modern IPv6.',
    },
    {
      item: 'DNS records',
      syntax: 'A (IPv4) | AAAA (IPv6) | MX | TXT',
      description: 'Maps hostnames to addresses, mail servers, and text records.',
    },
    {
      item: 'CIDR hosts',
      syntax: 'Usable = 2^(32 - prefix) - 2',
      description: 'Subtracts network and broadcast addresses in IPv4.',
    },
    {
      item: 'TCP handshake',
      syntax: 'SYN -> SYN-ACK -> ACK',
      description: 'Three-step setup establishing reliable full-duplex TCP.',
    },
    {
      item: 'HTTP idempotency',
      syntax: 'GET, PUT, DELETE (yes) | POST (no)',
      description: 'Repeating idempotent calls yields the same intended state.',
    },
    {
      item: 'HTTP/3 / QUIC',
      syntax: 'Multiplexed streams over UDP + TLS 1.3',
      description: 'Eliminates TCP head-of-line blocking across streams.',
    },
    {
      item: 'TIME_WAIT',
      syntax: 'Duration = 2 * MSL',
      description: 'Prevents delayed old packets from corrupting reused ports.',
    },
    {
      item: 'Routing match',
      syntax: 'Longest Prefix Match (e.g., /24 > /16)',
      description: 'Selects the most specific matching route entry.',
    },
    {
      item: 'BDP formula',
      syntax: 'Bandwidth (bytes/s) * RTT (seconds)',
      description: 'Minimum window size needed to saturate a network link.',
    },
  ],
};
