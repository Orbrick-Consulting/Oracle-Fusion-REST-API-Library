# Oracle Fusion REST API Catalog

[<- Back to Repository Home](./README.md) | [Download Full Library ZIP](https://github.com/Orbrick-Consulting/Oracle-Fusion-REST-API-Library/archive/refs/heads/main.zip)

Browse all **71 collections** and **220 REST endpoints** directly on GitHub. Click any collection below to expand its endpoints and download the `.postman_collection.json` file.

> **Tip:** Use `Ctrl+F` (or `Cmd+F`) on this page to jump to any module, collection name, or endpoint.

**Jump to Module:** [CPQ (1)](#cpq) · [Common (1)](#common) · [ERP (5)](#erp) · [Financials (1)](#financials) · [Maintenance (9)](#maintenance) · [Manufacturing (3)](#manufacturing) · [Procurement (5)](#procurement) · [Product-Management (9)](#product-management) · [Projects (1)](#projects) · [Quality-Management (2)](#quality-management) · [SCM (31)](#scm) · [Unclassified - Review Required (3)](#unclassified---review-required)

---

## CPQ

**1 collections** | **2 endpoints**

<details>
<summary><strong>CPQ</strong> &mdash; <code>Product-Configuration</code> (2 APIs)</summary>

[Download Postman JSON](./CPQ/Product-Configuration/CPQ-Product-Families-and-Data-Tables/CPQ-Product-Families-and-Data-Tables.postman_collection.json?raw=true) | [Open Collection README](./CPQ/Product-Configuration/CPQ-Product-Families-and-Data-Tables/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Product Family | `https://cpqzactest1.bigmachines.com/rest/v19/productFamilies` |
| 2 | `GET` | Get Data Tables | `https://cpqzactest1.bigmachines.com/rest/v19/datatables` |

</details>

---

## Common

**1 collections** | **2 endpoints**

<details>
<summary><strong>FinderKey</strong> &mdash; <code>Utilities</code> (2 APIs)</summary>

[Download Postman JSON](./Common/Utilities/Common-Utilities-FinderKey-Examples/Common-Utilities-FinderKey-Examples.postman_collection.json?raw=true) | [Open Collection README](./Common/Utilities/Common-Utilities-FinderKey-Examples/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Use with Finder | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?finder=PrimaryKey;InventoryItemId=100000209829059,OrganizationId=300000047274447,SubinventoryCode=WIP` |
| 2 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447` |

</details>

---

## ERP

**5 collections** | **7 endpoints**

<details>
<summary><strong>Fusion Bell Notification</strong> &mdash; <code>Integration</code> (2 APIs)</summary>

[Download Postman JSON](./ERP/Integration/ERP-Bell-Notification/ERP-Bell-Notification.postman_collection.json?raw=true) | [Open Collection README](./ERP/Integration/ERP-Bell-Notification/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get GUID | `{{fusion_host}}/hcmRestApi/resources/11.13.18.05/userAccounts?q=Username=rajdeep.bodar@ionios.io&fields=GUID` |
| 2 | `POST` | Create Notification | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/atkPopupItems/` |

</details>

<details>
<summary><strong>BPM</strong> &mdash; <code>Integration</code> (1 APIs)</summary>

[Download Postman JSON](./ERP/Integration/ERP-BPM-Worklist-Approval/ERP-BPM-Worklist-Approval.postman_collection.json?raw=true) | [Open Collection README](./ERP/Integration/ERP-BPM-Worklist-Approval/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `PUT` | Approve BPM Worklist | `{{fusion_host}}/bpm/api/4.0/tasks/7382358` |

</details>

<details>
<summary><strong>Custom Object API</strong> &mdash; <code>Integration</code> (2 APIs)</summary>

[Download Postman JSON](./ERP/Integration/ERP-Custom-Objects/ERP-Custom-Objects.postman_collection.json?raw=true) | [Open Collection README](./ERP/Integration/ERP-Custom-Objects/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | CFM Request Form | `{{fusion_host}}/fscmRestApi/resources/latest/CFMRequestForm_c?q=RecordName=CFM-REQ-0000481` |
| 2 | `POST` | Maintenance Work Request | `{{fusion_host}}/fscmRestApi/resources/latest/WorkRequest_c` |

</details>

<details>
<summary><strong>QCVR-IPR PaaS Page Payload</strong> &mdash; <code>Integration</code> (1 APIs)</summary>

[Download Postman JSON](./ERP/Integration/ERP-QC-Approval-Custom-Object/ERP-QC-Approval-Custom-Object.postman_collection.json?raw=true) | [Open Collection README](./ERP/Integration/ERP-QC-Approval-Custom-Object/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/latest/QCApprovalFlow_c?q=ManufacturingPlant_c=HSA101;Type_c=QCVR;Action_c=Accept;AreaProcess_c=CAC1;ProductFamily_c=Applied;AmountLinit_c=0;CurrentStatus_c=QC Engineer | `{{fusion_host}}/fscmRestApi/resources/latest/QCApprovalFlow_c?q=ManufacturingPlant_c=HSA101;Type_c=QCVR;Action_c=Accept;AreaProcess_c=CAC1;ProductFamily_c=Applied;AmountLinit_c=0;CurrentStatus_c=QC Engineer` |

</details>

<details>
<summary><strong>SUbmit ESS Job</strong> &mdash; <code>Integration</code> (1 APIs)</summary>

[Download Postman JSON](./ERP/Integration/ERP-Submit-ESS-Job/ERP-Submit-ESS-Job.postman_collection.json?raw=true) | [Open Collection README](./ERP/Integration/ERP-Submit-ESS-Job/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | POST Submit ESS Job | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/erpintegrations` |

</details>

---

## Financials

**1 collections** | **1 endpoints**

<details>
<summary><strong>Create Fixed Assets</strong> &mdash; <code>Fixed-Assets</code> (1 APIs)</summary>

[Download Postman JSON](./Financials/Fixed-Assets/FA-Create-Fixed-Assets/FA-Create-Fixed-Assets.postman_collection.json?raw=true) | [Open Collection README](./Financials/Fixed-Assets/FA-Create-Fixed-Assets/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Post Create Fixed Assets | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/erpintegrations` |

</details>

---

## Maintenance

**9 collections** | **48 endpoints**

<details>
<summary><strong>Maintenance Asset End Date Bulk</strong> &mdash; <code>Assets</code> (1 APIs)</summary>

[Download Postman JSON](./Maintenance/Assets/MNT-Asset-End-Date-Bulk/MNT-Asset-End-Date-Bulk.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Assets/MNT-Asset-End-Date-Bulk/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `PATCH` | Emicool Maintenance Asset End Date | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}` |

</details>

<details>
<summary><strong>Maintenance Excel Upload</strong> &mdash; <code>Assets</code> (1 APIs)</summary>

[Download Postman JSON](./Maintenance/Assets/MNT-Asset-Excel-Upload/MNT-Asset-Excel-Upload.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Assets/MNT-Asset-Excel-Upload/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `PATCH` | New Request | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}` |

</details>

<details>
<summary><strong>Get Asset</strong> &mdash; <code>Assets</code> (2 APIs)</summary>

[Download Postman JSON](./Maintenance/Assets/MNT-Get-Asset/MNT-Get-Asset.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Assets/MNT-Get-Asset/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=ISP616&fields=AssetNumber&expand=all&onlyData=true | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=ISP616&fields=AssetNumber&expand=all&onlyData=true` |
| 2 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=HSA102 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=HSA102` |

</details>

<details>
<summary><strong>Maintenance Asset</strong> &mdash; <code>Assets</code> (10 APIs)</summary>

[Download Postman JSON](./Maintenance/Assets/MNT-Maintenance-Asset/MNT-Maintenance-Asset.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Assets/MNT-Maintenance-Asset/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | EMICOOL Maintenance Asset Creation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets` |
| 2 | `POST` | Maintenance Asset Upload Excel | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets` |
| 3 | `GET` | GET ASSET NUMBER | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/?q=AssetNumber=100000010833764` |
| 4 | `PATCH` | PATCH SERIAL NUMBER | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000010833762` |
| 5 | `GET` | GET Maintenance Asset DFFs EMICOOL PROD | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013254350/child/assetDFF` |
| 6 | `PATCH` | PATCH Maintenance Asset DFFs EMICOOL PROD | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF` |
| 7 | `POST` | POST 12th Oct Maintenance Asset supplier Warranty update emicool prod | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF` |
| 8 | `PATCH` | Maintenance Asset Serial Number and Asset End Date | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013551269` |
| 9 | `PATCH` | Asset End Date Emicool Prod | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}` |
| 10 | `PATCH` | New Asset End Date Emicool Prod | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}` |

</details>

<details>
<summary><strong>Maintenance Meter Template Association</strong> &mdash; <code>Meters</code> (5 APIs)</summary>

[Download Postman JSON](./Maintenance/Meters/MNT-Meter-Template-Association/MNT-Meter-Template-Association.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Meters/MNT-Meter-Template-Association/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Meter Template | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/` |
| 2 | `GET` | Get MeterApplicability | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability` |
| 3 | `POST` | Post Associate Items to Template | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability` |
| 4 | `POST` | Meter Template Bulk Upload using Excel | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability` |
| 5 | `POST` | POST Maintenance Meter Reading | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings` |

</details>

<details>
<summary><strong>Maintenance Program</strong> &mdash; <code>Programs</code> (5 APIs)</summary>

[Download Postman JSON](./Maintenance/Programs/MNT-Maintenance-Program/MNT-Maintenance-Program.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Programs/MNT-Maintenance-Program/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/?q=Name=SRW BRPT Maintenance Program | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/?q=Name=SRW BRPT Maintenance Program` |
| 2 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/?q=Name=SRW COMP4 Utility-001 Monthly | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/?q=Name=SRW COMP4 Utility-001 Monthly` |
| 3 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/ | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/` |
| 4 | `PATCH` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/300000793081362 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/300000793081362` |
| 5 | `POST` | Parent Child Asset Association | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/300001071563243/child/relationships` |

</details>

<details>
<summary><strong>Maintenance Work Orders</strong> &mdash; <code>Work-Orders</code> (21 APIs)</summary>

[Download Postman JSON](./Maintenance/Work-Orders/MNT-Maintenance-Work-Orders/MNT-Maintenance-Work-Orders.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Work-Orders/MNT-Maintenance-Work-Orders/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Complete WO Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions` |
| 2 | `POST` | Add Meter Reading in Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings` |
| 3 | `POST` | Corrective Maintenance Work Order (MR) | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders` |
| 4 | `POST` | Preventive Maintenance Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders` |
| 5 | `POST` | Add Operation (Without Code) | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation` |
| 6 | `POST` | Add Operation (With Code) | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation` |
| 7 | `POST` | Associate Items to WO Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation/300000064094088/child/WorkOrderOperationMaterial` |
| 8 | `GET` | Get Maintenance Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=WorkOrderNumber=DCT-WO-0001` |
| 9 | `PATCH` | Cancel Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000076813765` |
| 10 | `PATCH` | Release Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897` |
| 11 | `PATCH` | Unrelease Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897` |
| 12 | `PATCH` | Update one Material assigned at Work Order Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658` |
| 13 | `DELETE` | Delete Assigned Item | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658` |
| 14 | `PATCH` | Edit Work Order Standard Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638` |
| 15 | `POST` | Edit Work Order Dffs | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderDFF` |
| 16 | `PATCH` | Reschedule one Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298904` |
| 17 | `POST` | Complete One Operation (Without Backflush) | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions` |
| 18 | `POST` | Report Material Transaction in Work Order Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceMaterialTransactions` |
| 19 | `POST` | Create Work Order (PPM) | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders` |
| 20 | `POST` | POST Assign one Item to Work Order Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000091898583/child/WorkOrderOperation/300000092168243/child/WorkOrderOperationMaterial` |
| 21 | `GET` | Get On Hand Non Serial | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=ItemNumber=04-15-0035;OrganizationCode=EMI;SubinventoryCode=Store A;Locator=24.E.0` |

</details>

<details>
<summary><strong>Maintenance Work Order Cancel</strong> &mdash; <code>Work-Orders</code> (2 APIs)</summary>

[Download Postman JSON](./Maintenance/Work-Orders/MNT-Work-Order-Cancel/MNT-Work-Order-Cancel.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Work-Orders/MNT-Work-Order-Cancel/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `PATCH` | Emicool Prod Maintenance Work Order Cancel | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000017534004` |
| 2 | `PATCH` | Emicool Prod Maintenance Work Order Cancel Collection Bulk | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/{{WOID}}` |

</details>

<details>
<summary><strong>Maintenance Work Order Transaction</strong> &mdash; <code>Work-Orders</code> (1 APIs)</summary>

[Download Postman JSON](./Maintenance/Work-Orders/MNT-Work-Order-Material-Transaction/MNT-Work-Order-Material-Transaction.postman_collection.json?raw=true) | [Open Collection README](./Maintenance/Work-Orders/MNT-Work-Order-Material-Transaction/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Work Order Material Transaction | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceMaterialTransactions` |

</details>

---

## Manufacturing

**3 collections** | **15 endpoints**

<details>
<summary><strong>Manufacturing Work Definition</strong> &mdash; <code>Work-Definitions</code> (4 APIs)</summary>

[Download Postman JSON](./Manufacturing/Work-Definitions/MFG-Work-Definition/MFG-Work-Definition.postman_collection.json?raw=true) | [Open Collection README](./Manufacturing/Work-Definitions/MFG-Work-Definition/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Work Definition by ItemNumber | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitions?q=ItemNumber=PTX100N-01022613291` |
| 2 | `POST` | Update Manufacturing Work Definition | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests` |
| 3 | `POST` | Create Rework Work Definition | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests` |
| 4 | `POST` | Create Transform Work Definition | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests` |

</details>

<details>
<summary><strong>Work Order</strong> &mdash; <code>Work-Execution</code> (7 APIs)</summary>

[Download Postman JSON](./Manufacturing/Work-Execution/MFG-and-MNT-Work-Orders/MFG-and-MNT-Work-Orders.postman_collection.json?raw=true) | [Open Collection README](./Manufacturing/Work-Execution/MFG-and-MNT-Work-Orders/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=OrganizationCode=ISR612;WorkOrderNumber=WR-001181` |
| 2 | `GET` | Get Work Order DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000886018165//child/WorkOrderDFF/` |
| 3 | `POST` | Create Manufacturing Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/` |
| 4 | `PATCH` | Update Work Order Work Definition Date | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/300004021619201` |
| 5 | `POST` | Create Rework Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/` |
| 6 | `POST` | Create Transform Work Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/` |
| 7 | `POST` | Work Order Operation Start and End Time | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationStartStops` |

</details>

<details>
<summary><strong>Manufacturing WO Operation</strong> &mdash; <code>Work-Execution</code> (4 APIs)</summary>

[Download Postman JSON](./Manufacturing/Work-Execution/MFG-Work-Order-Operations/MFG-Work-Order-Operations.postman_collection.json?raw=true) | [Open Collection README](./Manufacturing/Work-Execution/MFG-Work-Order-Operations/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Operation Reversal | `{{fusion_host}}/fscmRestApi/resources/latest/operationTransactions` |
| 2 | `POST` | Operation Reversal | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationTransactions` |
| 3 | `POST` | Material Reversal | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/materialTransactions` |
| 4 | `POST` | Operation Completion | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationTransactions` |

</details>

---

## Procurement

**5 collections** | **20 endpoints**

<details>
<summary><strong>PO Bypass Approval</strong> &mdash; <code>Purchase-Orders</code> (2 APIs)</summary>

[Download Postman JSON](./Procurement/Purchase-Orders/PO-Bypass-Approval/PO-Bypass-Approval.postman_collection.json?raw=true) | [Open Collection README](./Procurement/Purchase-Orders/PO-Bypass-Approval/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=HSA-PO-15046 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=HSA-PO-15046` |
| 2 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/300001070904206 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/300001070904206` |

</details>

<details>
<summary><strong>Purchase Orders</strong> &mdash; <code>Purchase-Orders</code> (6 APIs)</summary>

[Download Postman JSON](./Procurement/Purchase-Orders/PO-Draft-Purchase-Orders/PO-Draft-Purchase-Orders.postman_collection.json?raw=true) | [Open Collection README](./Procurement/Purchase-Orders/PO-Draft-Purchase-Orders/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Draft Purchase Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/?q=OrderNumber=AQC-PO-24-00024` |
| 2 | `GET` | Get Draft Purchase Orderline | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines` |
| 3 | `GET` | Get Draft Purchase Order Schedule | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules` |
| 4 | `PATCH` | PATCH Draft Purchase Order Schedule | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules/36006` |
| 5 | `PATCH` | Draft Requested Delivery Date | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/300000024451646/child/lines/300000024451648/child/schedules/300000024451649` |
| 6 | `GET` | Get Purchase Order Dffs | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/11002/child/DFF` |

</details>

<details>
<summary><strong>Purchase Order</strong> &mdash; <code>Purchase-Orders</code> (2 APIs)</summary>

[Download Postman JSON](./Procurement/Purchase-Orders/PO-Purchase-Order/PO-Purchase-Order.postman_collection.json?raw=true) | [Open Collection README](./Procurement/Purchase-Orders/PO-Purchase-Order/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Purchase Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=PO-22723-1` |
| 2 | `POST` | Cancel Purchase Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/2261080/action/cancel` |

</details>

<details>
<summary><strong>Purchase Requisition</strong> &mdash; <code>Requisitions</code> (7 APIs)</summary>

[Download Postman JSON](./Procurement/Requisitions/POR-Purchase-Requisition/POR-Purchase-Requisition.postman_collection.json?raw=true) | [Open Collection README](./Procurement/Requisitions/POR-Purchase-Requisition/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get PR | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/?q=Requisition=ISA-PR-1191` |
| 2 | `GET` | Get PR Lines | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines` |
| 3 | `POST` | Cancel PR Lines | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines/26051/action/cancel` |
| 4 | `POST` | Create PR | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/` |
| 5 | `POST` | Add PR Header Dffs | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/DFF` |
| 6 | `POST` | Create PR Lines Draft | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/lines` |
| 7 | `POST` | Create one Distribution | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000084723674/child/lines/300000084723676/child/distributions` |

</details>

<details>
<summary><strong>Work Confirmation</strong> &mdash; <code>Work-Confirmations</code> (3 APIs)</summary>

[Download Postman JSON](./Procurement/Work-Confirmations/PO-Work-Confirmation/PO-Work-Confirmation.postman_collection.json?raw=true) | [Open Collection README](./Procurement/Work-Confirmations/PO-Work-Confirmation/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Work Confirmation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations` |
| 2 | `POST` | Create Work Confirmation Line | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations/300000024820647/child/lines` |
| 3 | `POST` | Submit Work Confirmation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations/300000024820647/action/submit` |

</details>

---

## Product-Management

**9 collections** | **36 endpoints**

<details>
<summary><strong>Item Delete Group</strong> &mdash; <code>Delete-Groups</code> (7 APIs)</summary>

[Download Postman JSON](./Product-Management/Delete-Groups/PIM-Item-Delete-Group/PIM-Item-Delete-Group.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Delete-Groups/PIM-Item-Delete-Group/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Get Delete Group | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components` |
| 2 | `POST` | Add Component to Delete Group | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components` |
| 3 | `POST` | Submit for Delete | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/action/submitForDelete` |
| 4 | `GET` | Check Status of Components | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components` |
| 5 | `POST` | Create Delete Group | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups` |
| 6 | `POST` | Add Item to Delete Group | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300004130913695/child/structures` |
| 7 | `POST` | Submit Delete Group for Delete | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/action/submitForDelete` |

</details>

<details>
<summary><strong>Item Class Security</strong> &mdash; <code>Item-Security</code> (5 APIs)</summary>

[Download Postman JSON](./Product-Management/Item-Security/PIM-Item-Class-Security/PIM-Item-Class-Security.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Item-Security/PIM-Item-Class-Security/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Upload Roles and Organization | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities` |
| 2 | `POST` | Upload Users and Organization | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities` |
| 3 | `POST` | Item Role Security Bulk Uplaod | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities` |
| 4 | `GET` | Get Item Class Security  | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/?q=ObjectName=Item;Principal=Group;Name=Cost Accountant;ItemClass=Root Item Class;` |
| 5 | `DELETE` | Delete Item Class Security | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/0003000000044974656D0000002034323338323433343935323836453946453036333230353634313041323346350000003D34323338323433343935323836453946453036333230353634313041323346353A6E756C6C3A526F6F74204974656D20436C6173733A4853413130313A` |

</details>

<details>
<summary><strong>Zamil Prod Item Security Update</strong> &mdash; <code>Item-Security</code> (1 APIs)</summary>

[Download Postman JSON](./Product-Management/Item-Security/PIM-Item-Security-Bulk-Update/PIM-Item-Security-Bulk-Update.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Item-Security/PIM-Item-Security-Bulk-Update/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Post Zamil Prod Item Security Update | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities` |

</details>

<details>
<summary><strong>Item Structure</strong> &mdash; <code>Item-Structures</code> (10 APIs)</summary>

[Download Postman JSON](./Product-Management/Item-Structures/PIM-Item-Structure/PIM-Item-Structure.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Item-Structures/PIM-Item-Structure/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Item Structure | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures` |
| 2 | `POST` | Create Item Structure DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004128330848/child/StructureDFF` |
| 3 | `POST` | Add items to Item Structure | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004128330848/child/Component` |
| 4 | `POST` | Add Item Structure to DG | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures` |
| 5 | `POST` | Add Item Structure to Delete Group | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components` |
| 6 | `POST` | Update Item Structure Dff | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004117440560/child/StructureDFF` |
| 7 | `PATCH` | Update Item Component Quantity | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004021165714/child/Component/300004022045118` |
| 8 | `GET` | Get Primary Item Structure | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004066769447/child/Component?onlyData=true` |
| 9 | `POST` | Create Item Structure with Structure DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures` |
| 10 | `POST` | Create Item Structure with Structure DFF and Components | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures` |

</details>

<details>
<summary><strong>Item</strong> &mdash; <code>Items</code> (1 APIs)</summary>

[Download Postman JSON](./Product-Management/Items/PIM-Item-Catalogs/PIM-Item-Catalogs.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Items/PIM-Item-Catalogs/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Item Catalog | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemCatalogs?limit=100&onlyData=true&fields=CatalogName` |

</details>

<details>
<summary><strong>Item EFF Category</strong> &mdash; <code>Items</code> (1 APIs)</summary>

[Download Postman JSON](./Product-Management/Items/PIM-Item-EFF-Category/PIM-Item-EFF-Category.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Items/PIM-Item-EFF-Category/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Item EFF Category | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2?q=ItemNumber=CPNA0-030X080-0060X060` |

</details>

<details>
<summary><strong>Item GTIN</strong> &mdash; <code>Items</code> (1 APIs)</summary>

[Download Postman JSON](./Product-Management/Items/PIM-Item-GTIN/PIM-Item-GTIN.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Items/PIM-Item-GTIN/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Item GTIN | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/GTINRelationships` |

</details>

<details>
<summary><strong>Like Search</strong> &mdash; <code>Items</code> (1 APIs)</summary>

[Download Postman JSON](./Product-Management/Items/PIM-Item-Like-Search/PIM-Item-Like-Search.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Items/PIM-Item-Like-Search/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Like search Item Description | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2?q=ItemDescription LIKE 'BTU Meter Kamstrup Ultrasonic MC-603E RS-232 qp 60 DN100 x 360mm 230 VAC  Set of pt500%'` |

</details>

<details>
<summary><strong>Item PIM</strong> &mdash; <code>Items</code> (9 APIs)</summary>

[Download Postman JSON](./Product-Management/Items/PIM-Item-Specifications/PIM-Item-Specifications.postman_collection.json?raw=true) | [Open Collection README](./Product-Management/Items/PIM-Item-Specifications/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Item | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsLOV/?q=ItemNumber=IJP-29012315536` |
| 2 | `PATCH` | Item Eff Update | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E3670000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E3670000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E367/child/AppliedSpecification1a/300004020545314` |
| 3 | `PATCH` | AHU Specification 1 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AppliedSpecification1a/300004117238591` |
| 4 | `PATCH` | AHU Specification 2 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AppliedSpecification1b/300004117238589` |
| 5 | `PATCH` | Coil Name Plate Specification | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/CoilNamePlateSpecification/300004117676419` |
| 6 | `PATCH` | Chiller Specification | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ChillerSpecification/300004117238590` |
| 7 | `POST` | AHU Specification | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AhuSpecification` |
| 8 | `PATCH` | Consumer Specification | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ConsumerSpecification/300000021330533` |
| 9 | `PATCH` | HVAC Consumer General Information | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/HvacConsumerGeneralInformation/300004117559889` |

</details>

---

## Projects

**1 collections** | **2 endpoints**

<details>
<summary><strong>Get Project Details</strong> &mdash; <code>Project-Setup</code> (2 APIs)</summary>

[Download Postman JSON](./Projects/Project-Setup/PPM-Get-Project-Details/PPM-Get-Project-Details.postman_collection.json?raw=true) | [Open Collection README](./Projects/Project-Setup/PPM-Get-Project-Details/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Project Details | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectsLOV?onlyData=true&q=ProjectStartDate<=2022-06-16;ProjectFinishDate>=2022-06-16` |
| 2 | `GET` | Get Task Details | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectTasksLOV?onlyData=true&q=TransactionStartDate<=2022-06-16;TransactionCompletionDate>=2022-06-16;ProjectId=300000192361074` |

</details>

---

## Quality-Management

**2 collections** | **5 endpoints**

<details>
<summary><strong>Inspection Plan</strong> &mdash; <code>Inspection-Plans</code> (4 APIs)</summary>

[Download Postman JSON](./Quality-Management/Inspection-Plans/QM-Inspection-Plan/QM-Inspection-Plan.postman_collection.json?raw=true) | [Open Collection README](./Quality-Management/Inspection-Plans/QM-Inspection-Plan/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | New Request | `(No URL)` |
| 2 | `POST` | Inspection Plan | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans` |
| 3 | `POST` | Inspection Specifications | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/specifications` |
| 4 | `POST` | Inspection Criteria | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/criteria` |

</details>

<details>
<summary><strong>Quality Inspection</strong> &mdash; <code>Inspection-Plans</code> (1 APIs)</summary>

[Download Postman JSON](./Quality-Management/Inspection-Plans/QM-Quality-Inspection/QM-Quality-Inspection.postman_collection.json?raw=true) | [Open Collection README](./Quality-Management/Inspection-Plans/QM-Quality-Inspection/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Inspection Plan | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans` |

</details>

---

## SCM

**31 collections** | **79 endpoints**

<details>
<summary><strong>Direct Organization Transfer</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Direct-Organization-Transfer/INV-Direct-Organization-Transfer.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Direct-Organization-Transfer/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Direct Org Transfer | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |

</details>

<details>
<summary><strong>Create Dynamic Tags for Project</strong> &mdash; <code>Inventory</code> (2 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Dynamic-Tags-for-Project/INV-Dynamic-Tags-for-Project.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Dynamic-Tags-for-Project/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags` |
| 2 | `POST` | Lot Expiry Enabled Dynamic Tag | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags` |

</details>

<details>
<summary><strong>Generate Serial Number</strong> &mdash; <code>Inventory</code> (5 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Generate-Serial-Number/INV-Generate-Serial-Number.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Generate-Serial-Number/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers` |
| 2 | `GET` | Get Serial Number | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=OrganizationCode=HSC154;SerialNumber=PH151-05877` |
| 3 | `GET` | Get Serial Number DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931B84A8F0000000EACED0005770800005AF31100BC8C0000000B50483135312D3035383737/child/serialStandardDFF` |
| 4 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151` |
| 5 | `POST` | Generate Serial Number | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers` |

</details>

<details>
<summary><strong>Get On Hand</strong> &mdash; <code>Inventory</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Get-On-Hand/INV-Get-On-Hand.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Get-On-Hand/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get On Hand Prod | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM248` |
| 2 | `GET` | Get On Hand Lot wise | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails?q=ItemNumber=111710021;OrganizationId=300000775698821;SubinventoryCode=RM` |
| 3 | `GET` | Get On Hand by Item Number | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails/?q=ItemNumber=02-22-0017` |

</details>

<details>
<summary><strong>Get Project On Hand</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Get-Project-On-Hand/INV-Get-Project-On-Hand.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Get-Project-On-Hand/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=ISP615;ItemNumber=109010008&expand=all | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=ISP615;ItemNumber=109010008&expand=all` |

</details>

<details>
<summary><strong>Lot Details</strong> &mdash; <code>Inventory</code> (4 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Lot-Details/INV-Lot-Details.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Lot-Details/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Lot Details | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemLots/?q=OrganizationCode=HSA101;LotNumber=HSA-101-6397-01` |
| 2 | `POST` | Lot Translate Working | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05` |
| 3 | `POST` | Lot Translate | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |
| 4 | `POST` | Create Lot | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/300001081127534/child/lots` |

</details>

<details>
<summary><strong>Manage Pending Transaction Get and Delete</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Manage-Pending-Transaction/INV-Manage-Pending-Transaction.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Manage-Pending-Transaction/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/ | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/` |

</details>

<details>
<summary><strong>Manage Reservation</strong> &mdash; <code>Inventory</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Manage-Reservation/INV-Manage-Reservation.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Manage-Reservation/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=CFLA0-050X040-1000X120 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=CFLA0-050X040-1000X120` |
| 2 | `DELETE` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/1740075 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/1740075` |
| 3 | `POST` | Create Reservation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations` |

</details>

<details>
<summary><strong>Misc Receipt</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Misc-Receipt/INV-Misc-Receipt.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Misc-Receipt/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions` |

</details>

<details>
<summary><strong>Movement Request Transfer</strong> &mdash; <code>Inventory</code> (10 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Movement-Request-Transfer/INV-Movement-Request-Transfer.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Movement-Request-Transfer/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests` |
| 2 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines` |
| 3 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF` |
| 4 | `PATCH` | Close Movement Request | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/320037/child/lines/344157` |
| 5 | `POST` | Emicool Test Movement Request Header Create with DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests` |
| 6 | `POST` | Emicool Test Movement Request Line Create | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024/child/lines` |
| 7 | `PATCH` | Emicool Test Movement Request Header Submit for Approval | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024` |
| 8 | `POST` | Emicool Test Movement Request Issue Header with DFF | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests` |
| 9 | `POST` | Emicool Test Movement Request Line Create | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028/child/lines` |
| 10 | `PATCH` | Emicool Movement Request Issue Submit for Approval | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028` |

</details>

<details>
<summary><strong>PAR</strong> &mdash; <code>Inventory</code> (2 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-PAR-Replenishment/INV-PAR-Replenishment.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-PAR-Replenishment/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | TO Creation from PAR | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReplenishRequests` |
| 2 | `POST` | PR Creation from PAR | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReplenishRequests` |

</details>

<details>
<summary><strong>Pick Confirm Project</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Pick-Confirm-Project/INV-Pick-Confirm-Project.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Pick-Confirm-Project/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/latest/pickTransactions | `{{fusion_host}}/fscmRestApi/resources/latest/pickTransactions` |

</details>

<details>
<summary><strong>Project Sub Inventory Transfer</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Project-Sub-Inventory-Transfer/INV-Project-Sub-Inventory-Transfer.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Project-Sub-Inventory-Transfer/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |

</details>

<details>
<summary><strong>Project Transfer</strong> &mdash; <code>Inventory</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Project-Transfer/INV-Project-Transfer.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Project-Transfer/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |
| 2 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |
| 3 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |

</details>

<details>
<summary><strong>Reservation</strong> &mdash; <code>Inventory</code> (2 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Reservation/INV-Reservation.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Reservation/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | GET Reservation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=ZAMIL MRZ 18-71050715;OrganizationCode=HSA113` |
| 2 | `DELETE` | Delete Reservation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/300000726985173` |

</details>

<details>
<summary><strong>Serial Numbers EMICOOL</strong> &mdash; <code>Inventory</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Serial-Numbers/INV-Serial-Numbers.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Serial-Numbers/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Serial Number Test | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=SerialNumber=85086205` |
| 2 | `GET` | Get Serial Number DFFs Test | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323035/child/serialStandardDFF/` |
| 3 | `PATCH` | PATCH Warranty Update on Serial Number | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323139/child/serialStandardDFF/00030000000EACED0005770800005AF310E22ACE0000000838353038363231390000000EACED00057708000110D931E5475F` |

</details>

<details>
<summary><strong>Sub inv transfer</strong> &mdash; <code>Inventory</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Sub-Inv-Transfer/INV-Sub-Inv-Transfer.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Sub-Inv-Transfer/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Sub inventory Transfer | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions` |
| 2 | `GET` | Get On Hand | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM262&q=ItemNumber=281210014` |
| 3 | `POST` | Post Subinventory Transfer | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |

</details>

<details>
<summary><strong>Sub Inv Transfer for Blank Locator</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-Sub-Inv-Transfer-Blank-Locator/INV-Sub-Inv-Transfer-Blank-Locator.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-Sub-Inv-Transfer-Blank-Locator/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions` |

</details>

<details>
<summary><strong>UOM Interclass Conversion</strong> &mdash; <code>Inventory</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Inventory/INV-UOM-Interclass-Conversion/INV-UOM-Interclass-Conversion.postman_collection.json?raw=true) | [Open Collection README](./SCM/Inventory/INV-UOM-Interclass-Conversion/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/unitOfMeasureClasses/Area/child/interclassConversions | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/unitOfMeasureClasses/Area/child/interclassConversions` |

</details>

<details>
<summary><strong>Trade Operation</strong> &mdash; <code>Landed-Cost-Management</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Landed-Cost-Management/LCM-Trade-Operation-Charges/LCM-Trade-Operation-Charges.postman_collection.json?raw=true) | [Open Collection README](./SCM/Landed-Cost-Management/LCM-Trade-Operation-Charges/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/?q=TradeOperationName=HSA-PO-7361 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/?q=TradeOperationName=HSA-PO-7361` |
| 2 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236576492/child/charges | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236576492/child/charges` |
| 3 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236955073/child/charges/300000236955075/child/chargePurchaseOrderSchedules | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236955073/child/charges/300000236955075/child/chargePurchaseOrderSchedules` |

</details>

<details>
<summary><strong>LCM</strong> &mdash; <code>Landed-Cost-Management</code> (6 APIs)</summary>

[Download Postman JSON](./SCM/Landed-Cost-Management/LCM-Trade-Operations/LCM-Trade-Operations.postman_collection.json?raw=true) | [Open Collection README](./SCM/Landed-Cost-Management/LCM-Trade-Operations/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Trade Operation | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations` |
| 2 | `POST` | Create Charge | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000186090601/child/charges` |
| 3 | `POST` | Create Charge Reference | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargeReferences

` |
| 4 | `POST` | Create Schedules | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargePurchaseOrderSchedules

` |
| 5 | `POST` | Create Trade Operation Charge | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/charges` |
| 6 | `POST` | Trade Operation Shipment Association | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/tradeOperationShipments` |

</details>

<details>
<summary><strong>Get Sales Order</strong> &mdash; <code>Order-Management</code> (7 APIs)</summary>

[Download Postman JSON](./SCM/Order-Management/OM-Sales-Orders/OM-Sales-Orders.postman_collection.json?raw=true) | [Open Collection README](./SCM/Order-Management/OM-Sales-Orders/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Sales Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub?q=OrderNumber=10494090225` |
| 2 | `GET` | Get Sales Order Lines | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS:140043915115636/child/lines` |
| 3 | `GET` | Get Additional Information | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/300000904580482/child/additionalInformation/300000904580482/child/HeaderEffBSO__Header__InformationprivateVO` |
| 4 | `PATCH` | Create Revision of Sales Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/100000808333204` |
| 5 | `PATCH` | Cancel Sales Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3ASO-22713-1` |
| 6 | `POST` | Add Attachment on Sales Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3A241216160/child/attachments` |
| 7 | `POST` | Create Sales Order | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub` |

</details>

<details>
<summary><strong>Price List</strong> &mdash; <code>Pricing</code> (2 APIs)</summary>

[Download Postman JSON](./SCM/Pricing/QP-Price-List/QP-Price-List.postman_collection.json?raw=true) | [Open Collection README](./SCM/Pricing/QP-Price-List/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | Get Price List | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189657051/child/items/300000189377565/child/charges` |
| 2 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189622448/child/items/ | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189622448/child/items/` |

</details>

<details>
<summary><strong>GRN - Receipt</strong> &mdash; <code>Receiving</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Receiving/RCV-GRN-Receipt/RCV-GRN-Receipt.postman_collection.json?raw=true) | [Open Collection README](./SCM/Receiving/RCV-GRN-Receipt/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create PO Inventory GRN - Receipt | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/receivingReceiptRequests` |

</details>

<details>
<summary><strong>Inspection</strong> &mdash; <code>Receiving</code> (2 APIs)</summary>

[Download Postman JSON](./SCM/Receiving/RCV-Inspection/RCV-Inspection.postman_collection.json?raw=true) | [Open Collection README](./SCM/Receiving/RCV-Inspection/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/linesToInspect?q=ToOrganizationCode=HSA101;DocumentNumber=HSA-PO-7401 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/linesToInspect?q=ToOrganizationCode=HSA101;DocumentNumber=HSA-PO-7401` |
| 2 | `POST` | {{fusion_host}}/fscmRestApi/resources/latest/receivingReceiptTransactionRequests | `{{fusion_host}}/fscmRestApi/resources/latest/receivingReceiptTransactionRequests` |

</details>

<details>
<summary><strong>Carriers</strong> &mdash; <code>Shipping-and-Logistics</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Shipping-and-Logistics/WSH-Carriers/WSH-Carriers.postman_collection.json?raw=true) | [Open Collection README](./SCM/Shipping-and-Logistics/WSH-Carriers/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Assign Carrier to Child Organization | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/carriers/000400000001590000000EACED00057708000110D931BE22CD00000007425920524F4144000000014E/child/shippingMethods/52/child/organizationAssociations` |
| 2 | `POST` | Assign Carriers to child orgs | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/carriers/000400000001590000000EACED00057708000110D961A5625800000004524F4144000000014E/child/shippingMethods/12001/child/organizationAssociations` |
| 3 | `POST` | Bulk Upload Item Default | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemTransactionDefaults` |

</details>

<details>
<summary><strong>Shipment</strong> &mdash; <code>Shipping-and-Logistics</code> (3 APIs)</summary>

[Download Postman JSON](./SCM/Shipping-and-Logistics/WSH-Shipment/WSH-Shipment.postman_collection.json?raw=true) | [Open Collection README](./SCM/Shipping-and-Logistics/WSH-Shipment/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | Create Shipment | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests` |
| 2 | `POST` | Autocreate Shipment | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentLineChangeRequests/action/autoCreate` |
| 3 | `POST` | Add to Shipment | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentLineChangeRequests/action/assign` |

</details>

<details>
<summary><strong>Shipment DFFs</strong> &mdash; <code>Shipping-and-Logistics</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Shipping-and-Logistics/WSH-Shipment-DFFs/WSH-Shipment-DFFs.postman_collection.json?raw=true) | [Open Collection README](./SCM/Shipping-and-Logistics/WSH-Shipment-DFFs/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests` |

</details>

<details>
<summary><strong>Create Supply Request</strong> &mdash; <code>Supply-Chain-Orchestration</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Supply-Chain-Orchestration/SCO-Create-Supply-Request/SCO-Create-Supply-Request.postman_collection.json?raw=true) | [Open Collection README](./SCM/Supply-Chain-Orchestration/SCO-Create-Supply-Request/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `POST` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests` |

</details>

<details>
<summary><strong>Get Supply Request</strong> &mdash; <code>Supply-Chain-Orchestration</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Supply-Chain-Orchestration/SCO-Get-Supply-Request/SCO-Get-Supply-Request.postman_collection.json?raw=true) | [Open Collection README](./SCM/Supply-Chain-Orchestration/SCO-Get-Supply-Request/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_645002 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_645002` |

</details>

<details>
<summary><strong>Supply Order Line</strong> &mdash; <code>Supply-Chain-Orchestration</code> (1 APIs)</summary>

[Download Postman JSON](./SCM/Supply-Chain-Orchestration/SCO-Supply-Order-Line/SCO-Supply-Order-Line.postman_collection.json?raw=true) | [Open Collection README](./SCM/Supply-Chain-Orchestration/SCO-Supply-Order-Line/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_649001 | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_649001` |

</details>

---

## Unclassified - Review Required

**3 collections** | **3 endpoints**

<details>
<summary><strong>New Collection</strong> &mdash; <code>Empty-or-Placeholder</code> (0 APIs)</summary>

[Download Postman JSON](./Unclassified%20-%20Review%20Required/Empty-or-Placeholder/Unclassified-New-Collection/Unclassified-New-Collection.postman_collection.json?raw=true) | [Open Collection README](./Unclassified%20-%20Review%20Required/Empty-or-Placeholder/Unclassified-New-Collection/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| - | - | *(No requests in collection)* | - |

</details>

<details>
<summary><strong>Testt</strong> &mdash; <code>Empty-or-Placeholder</code> (2 APIs)</summary>

[Download Postman JSON](./Unclassified%20-%20Review%20Required/Empty-or-Placeholder/Unclassified-Testt/Unclassified-Testt.postman_collection.json?raw=true) | [Open Collection README](./Unclassified%20-%20Review%20Required/Empty-or-Placeholder/Unclassified-Testt/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `GET` | New Request | `(No URL)` |
| 2 | `GET` | New Request | `(No URL)` |

</details>

<details>
<summary><strong>TEST 1</strong> &mdash; <code>Test-Collections</code> (1 APIs)</summary>

[Download Postman JSON](./Unclassified%20-%20Review%20Required/Test-Collections/Unclassified-TEST-1-Cancel-Sales-Order/Unclassified-TEST-1-Cancel-Sales-Order.postman_collection.json?raw=true) | [Open Collection README](./Unclassified%20-%20Review%20Required/Test-Collections/Unclassified-TEST-1-Cancel-Sales-Order/README.md)

| # | Method | Request | Endpoint |
|---:|:---:|---|---|
| 1 | `PATCH` | Cancel Sales Order in Bulk | `{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/{{OrderKey}}` |

</details>
