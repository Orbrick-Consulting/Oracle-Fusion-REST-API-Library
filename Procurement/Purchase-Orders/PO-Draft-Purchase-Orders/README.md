# Purchase Orders

* **Module:** Procurement
* **Category:** Purchase-Orders
* **Original File:** Purchase-Orders.postman_collection.json
* **Total Requests:** 6

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Draft Purchase Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/?q=OrderNumber=AQC-PO-24-00024 |
| 2 | GET | Get Draft Purchase Orderline | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines |
| 3 | GET | Get Draft Purchase Order Schedule | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules |
| 4 | PATCH | PATCH Draft Purchase Order Schedule | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules/36006 |
| 5 | PATCH | Draft Requested Delivery Date | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/300000024451646/child/lines/300000024451648/child/schedules/300000024451649 |
| 6 | GET | Get Purchase Order Dffs | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/11002/child/DFF |

## How to Use

1. Download PO-Draft-Purchase-Orders.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
