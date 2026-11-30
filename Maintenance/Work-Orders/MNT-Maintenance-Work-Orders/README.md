# Maintenance Work Orders

* **Module:** Maintenance
* **Category:** Work-Orders
* **Original File:** Maintenance-Work-Orders.postman_collection.json
* **Total Requests:** 21

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | Complete WO Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions |
| 2 | POST | Add Meter Reading in Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings |
| 3 | POST | Corrective Maintenance Work Order (MR) | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders |
| 4 | POST | Preventive Maintenance Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders |
| 5 | POST | Add Operation (Without Code) | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation |
| 6 | POST | Add Operation (With Code) | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation |
| 7 | POST | Associate Items to WO Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation/300000064094088/child/WorkOrderOperationMaterial |
| 8 | GET | Get Maintenance Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=WorkOrderNumber=DCT-WO-0001 |
| 9 | PATCH | Cancel Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000076813765 |
| 10 | PATCH | Release Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897 |
| 11 | PATCH | Unrelease Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897 |
| 12 | PATCH | Update one Material assigned at Work Order Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658 |
| 13 | DELETE | Delete Assigned Item | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658 |
| 14 | PATCH | Edit Work Order Standard Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638 |
| 15 | POST | Edit Work Order Dffs | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderDFF |
| 16 | PATCH | Reschedule one Work Order | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298904 |
| 17 | POST | Complete One Operation (Without Backflush) | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions |
| 18 | POST | Report Material Transaction in Work Order Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceMaterialTransactions |
| 19 | POST | Create Work Order (PPM) | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders |
| 20 | POST | POST Assign one Item to Work Order Operation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000091898583/child/WorkOrderOperation/300000092168243/child/WorkOrderOperationMaterial |
| 21 | GET | Get On Hand Non Serial | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=ItemNumber=04-15-0035;OrganizationCode=EMI;SubinventoryCode=Store A;Locator=24.E.0 |

## How to Use

1. Download MNT-Maintenance-Work-Orders.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
