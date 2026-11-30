# Get On Hand

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Get-On-Hand.postman_collection.json
* **Total Requests:** 3

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get On Hand Prod | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM248 |
| 2 | GET | Get On Hand Lot wise | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails?q=ItemNumber=111710021;OrganizationId=300000775698821;SubinventoryCode=RM |
| 3 | GET | Get On Hand by Item Number | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails/?q=ItemNumber=02-22-0017 |

## How to Use

1. Download INV-Get-On-Hand.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
