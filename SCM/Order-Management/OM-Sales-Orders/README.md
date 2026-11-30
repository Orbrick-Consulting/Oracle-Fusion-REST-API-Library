# Get Sales Order

* **Module:** SCM
* **Category:** Order-Management
* **Original File:** Get-Sales-Order.postman_collection.json
* **Total Requests:** 7

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Sales Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub?q=OrderNumber=10494090225 |
| 2 | GET | Get Sales Order Lines | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS:140043915115636/child/lines |
| 3 | GET | Get Additional Information | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/300000904580482/child/additionalInformation/300000904580482/child/HeaderEffBSO__Header__InformationprivateVO |
| 4 | PATCH | Create Revision of Sales Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/100000808333204 |
| 5 | PATCH | Cancel Sales Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3ASO-22713-1 |
| 6 | POST | Add Attachment on Sales Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3A241216160/child/attachments |
| 7 | POST | Create Sales Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub |

## How to Use

1. Download OM-Sales-Orders.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
