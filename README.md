# Oracle Fusion REST API Library

Shared Postman collections for Orbrick Oracle Fusion Cloud consultants, organized by functional module.

**Interactive Offline Catalog:** Click **Code -> Download ZIP** (or clone the repo), extract it, and double-click `index.html` in Chrome or Edge to search all **71 collections** and **220 REST endpoints** by module, HTTP method, or keyword. *(Clicking `index.html` inside GitHub shows source code; always open it locally from your downloaded folder.)*

---

## Directory

| Module | Category | Collections | Requests |
|---|---|---:|---:|
| **CPQ** | [Product-Configuration](./CPQ/Product-Configuration/) | 1 | 2 |
| **Common** | [Attachments](./Common/Attachments/) | 0 | 0 |
| **Common** | [Authentication](./Common/Authentication/) | 0 | 0 |
| **Common** | [Utilities](./Common/Utilities/) | 1 | 2 |
| **ERP** | [Integration](./ERP/Integration/) | 5 | 7 |
| **Financials** | [Accounts-Payable](./Financials/Accounts-Payable/) | 0 | 0 |
| **Financials** | [Accounts-Receivable](./Financials/Accounts-Receivable/) | 0 | 0 |
| **Financials** | [Cash-Management](./Financials/Cash-Management/) | 0 | 0 |
| **Financials** | [Fixed-Assets](./Financials/Fixed-Assets/) | 1 | 1 |
| **Financials** | [General-Ledger](./Financials/General-Ledger/) | 0 | 0 |
| **HCM** | [Absence](./HCM/Absence/) | 0 | 0 |
| **HCM** | [Core-HR](./HCM/Core-HR/) | 0 | 0 |
| **Maintenance** | [Assets](./Maintenance/Assets/) | 4 | 14 |
| **Maintenance** | [Meters](./Maintenance/Meters/) | 1 | 5 |
| **Maintenance** | [Programs](./Maintenance/Programs/) | 1 | 5 |
| **Maintenance** | [Work-Orders](./Maintenance/Work-Orders/) | 3 | 24 |
| **Manufacturing** | [Work-Definitions](./Manufacturing/Work-Definitions/) | 1 | 4 |
| **Manufacturing** | [Work-Execution](./Manufacturing/Work-Execution/) | 2 | 11 |
| **Procurement** | [Purchase-Orders](./Procurement/Purchase-Orders/) | 3 | 10 |
| **Procurement** | [Requisitions](./Procurement/Requisitions/) | 1 | 7 |
| **Procurement** | [Suppliers](./Procurement/Suppliers/) | 0 | 0 |
| **Procurement** | [Work-Confirmations](./Procurement/Work-Confirmations/) | 1 | 3 |
| **Product-Management** | [Delete-Groups](./Product-Management/Delete-Groups/) | 1 | 7 |
| **Product-Management** | [Item-Security](./Product-Management/Item-Security/) | 2 | 6 |
| **Product-Management** | [Item-Structures](./Product-Management/Item-Structures/) | 1 | 10 |
| **Product-Management** | [Items](./Product-Management/Items/) | 5 | 13 |
| **Projects** | [Project-Setup](./Projects/Project-Setup/) | 1 | 2 |
| **Quality-Management** | [Inspection-Plans](./Quality-Management/Inspection-Plans/) | 2 | 5 |
| **SCM** | [Inventory](./SCM/Inventory/) | 19 | 48 |
| **SCM** | [Landed-Cost-Management](./SCM/Landed-Cost-Management/) | 2 | 9 |
| **SCM** | [Order-Management](./SCM/Order-Management/) | 1 | 7 |
| **SCM** | [Pricing](./SCM/Pricing/) | 1 | 2 |
| **SCM** | [Receiving](./SCM/Receiving/) | 2 | 3 |
| **SCM** | [Shipping-and-Logistics](./SCM/Shipping-and-Logistics/) | 3 | 7 |
| **SCM** | [Supply-Chain-Orchestration](./SCM/Supply-Chain-Orchestration/) | 3 | 3 |
| **Unclassified - Review Required** | [Empty-or-Placeholder](./Unclassified%20-%20Review%20Required/Empty-or-Placeholder/) | 2 | 2 |
| **Unclassified - Review Required** | [Test-Collections](./Unclassified%20-%20Review%20Required/Test-Collections/) | 1 | 1 |

---

## Collection Layout

Every collection lives in its own folder under `<Module>/<Category>/`:

```text
<Module>/<Category>/<Collection-Name>/
├── <Collection-Name>.postman_collection.json
└── README.md
```

---

## Quick Start

1. **Browse or Search** — Click any category in the Directory table above on GitHub, or download the repo ZIP and open `index.html` locally in your browser.
2. **Download & Import** — Open the collection folder, click **Download raw file** on the `.postman_collection.json` file (or use **Code -> Download ZIP** for the full library), and import it into Postman (**File > Import**).
3. **Configure Environment** — Set `{{fusion_host}}` and your instance credentials in your Postman environment before sending requests.

---

## Requests & Updates

This repository is maintained centrally by the repository administrator (`@Kuldip092`). Colleagues have read-only access to browse, download, and import collections into Postman.

If you need a new collection added or an existing one updated, share your sanitized Postman export (with passwords, tokens, and client URLs removed) directly with the administrator.
