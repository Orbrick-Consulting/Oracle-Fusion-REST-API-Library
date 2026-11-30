# Serial Numbers EMICOOL

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Serial-Numbers-EMICOOL.postman_collection.json
* **Total Requests:** 3

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Serial Number Test | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=SerialNumber=85086205 |
| 2 | GET | Get Serial Number DFFs Test | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323035/child/serialStandardDFF/ |
| 3 | PATCH | PATCH Warranty Update on Serial Number | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323139/child/serialStandardDFF/00030000000EACED0005770800005AF310E22ACE0000000838353038363231390000000EACED00057708000110D931E5475F |

## How to Use

1. Download INV-Serial-Numbers.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
