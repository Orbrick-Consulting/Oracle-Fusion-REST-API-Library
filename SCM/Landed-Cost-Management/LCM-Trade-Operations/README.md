# LCM

* **Module:** SCM
* **Category:** Landed-Cost-Management
* **Original File:** LCM.postman_collection.json
* **Total Requests:** 6

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | Create Trade Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations |
| 2 | POST | Create Charge | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000186090601/child/charges |
| 3 | POST | Create Charge Reference | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargeReferences

 |
| 4 | POST | Create Schedules | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargePurchaseOrderSchedules

 |
| 5 | POST | Create Trade Operation Charge | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/charges |
| 6 | POST | Trade Operation Shipment Association | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/tradeOperationShipments |

## How to Use

1. Download LCM-Trade-Operations.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
