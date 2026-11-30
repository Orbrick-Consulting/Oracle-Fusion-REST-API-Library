# Generate Serial Number

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Generate-Serial-Number.postman_collection.json
* **Total Requests:** 5

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers |
| 2 | GET | Get Serial Number | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=OrganizationCode=HSC154;SerialNumber=PH151-05877 |
| 3 | GET | Get Serial Number DFF | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931B84A8F0000000EACED0005770800005AF31100BC8C0000000B50483135312D3035383737/child/serialStandardDFF |
| 4 | GET | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151 | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151 |
| 5 | POST | Generate Serial Number | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers |

## How to Use

1. Download INV-Generate-Serial-Number.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
