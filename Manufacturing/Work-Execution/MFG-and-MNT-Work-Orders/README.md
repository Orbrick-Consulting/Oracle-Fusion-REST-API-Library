# Work Order

* **Module:** Manufacturing
* **Category:** Work-Execution
* **Original File:** Work-Order.postman_collection.json
* **Total Requests:** 7

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=OrganizationCode=ISR612;WorkOrderNumber=WR-001181 |
| 2 | GET | Get Work Order DFF | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000886018165//child/WorkOrderDFF/ |
| 3 | POST | Create Manufacturing Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/ |
| 4 | PATCH | Update Work Order Work Definition Date | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/300004021619201 |
| 5 | POST | Create Rework Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/ |
| 6 | POST | Create Transform Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/ |
| 7 | POST | Work Order Operation Start and End Time | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationStartStops |

## How to Use

1. Download MFG-and-MNT-Work-Orders.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
