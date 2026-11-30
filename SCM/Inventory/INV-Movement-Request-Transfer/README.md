# Movement Request Transfer

* **Module:** SCM
* **Category:** Inventory
* **Original File:** Movement-Request-Transfer.postman_collection.json
* **Total Requests:** 10

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests |
| 2 | POST | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines |
| 3 | POST | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF |
| 4 | PATCH | Close Movement Request | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/320037/child/lines/344157 |
| 5 | POST | Emicool Test Movement Request Header Create with DFF | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests |
| 6 | POST | Emicool Test Movement Request Line Create | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024/child/lines |
| 7 | PATCH | Emicool Test Movement Request Header Submit for Approval | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024 |
| 8 | POST | Emicool Test Movement Request Issue Header with DFF | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests |
| 9 | POST | Emicool Test Movement Request Line Create | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028/child/lines |
| 10 | PATCH | Emicool Movement Request Issue Submit for Approval | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028 |

## How to Use

1. Download INV-Movement-Request-Transfer.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
