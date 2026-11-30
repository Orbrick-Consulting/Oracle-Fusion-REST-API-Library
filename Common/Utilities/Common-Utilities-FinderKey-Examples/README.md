# FinderKey

* **Module:** Common
* **Category:** Utilities
* **Original File:** FinderKey.postman_collection.json
* **Total Requests:** 2

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Use with Finder | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?finder=PrimaryKey;InventoryItemId=100000209829059,OrganizationId=300000047274447,SubinventoryCode=WIP |
| 2 | GET | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447 | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447 |

## How to Use

1. Download Common-Utilities-FinderKey-Examples.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
