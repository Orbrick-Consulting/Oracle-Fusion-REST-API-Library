# Sub inv transfer

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Sub-inv-transfer.postman_collection.json
* **Total Requests:** 3

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | Sub inventory Transfer | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions |
| 2 | GET | Get On Hand | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM262&q=ItemNumber=281210014 |
| 3 | POST | Post Subinventory Transfer | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions |

## How to Use

1. Download INV-Sub-Inv-Transfer.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
