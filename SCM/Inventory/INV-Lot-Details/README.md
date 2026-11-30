# Lot Details

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Lot-Details.postman_collection.json
* **Total Requests:** 4

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Lot Details | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemLots/?q=OrganizationCode=HSA101;LotNumber=HSA-101-6397-01 |
| 2 | POST | Lot Translate Working | {{fusion_host}}/fscmRestApi/resources/11.13.18.05 |
| 3 | POST | Lot Translate | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions |
| 4 | POST | Create Lot | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/300001081127534/child/lots |

## How to Use

1. Download INV-Lot-Details.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
