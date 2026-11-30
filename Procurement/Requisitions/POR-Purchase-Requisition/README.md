# Purchase Requisition

* **Module:** Procurement
* **Category:** Requisitions
* **Original File:** Purchase-Requisition.postman_collection.json
* **Total Requests:** 7

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get PR | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/?q=Requisition=ISA-PR-1191 |
| 2 | GET | Get PR Lines | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines |
| 3 | POST | Cancel PR Lines | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines/26051/action/cancel |
| 4 | POST | Create PR | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/ |
| 5 | POST | Add PR Header Dffs | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/DFF |
| 6 | POST | Create PR Lines Draft | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/lines |
| 7 | POST | Create one Distribution | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000084723674/child/lines/300000084723676/child/distributions |

## How to Use

1. Download POR-Purchase-Requisition.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
