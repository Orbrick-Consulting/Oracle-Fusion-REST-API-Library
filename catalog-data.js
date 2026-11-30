window.API_CATALOG = {
  "totalCollections": 71,
  "totalRequests": 220,
  "collections": [
    {
      "id": "Common/Utilities/Common-Utilities-FinderKey-Examples",
      "module": "Common",
      "category": "Utilities",
      "folder": "Common-Utilities-FinderKey-Examples",
      "title": "FinderKey",
      "file": "Common-Utilities-FinderKey-Examples.postman_collection.json",
      "path": "Common/Utilities/Common-Utilities-FinderKey-Examples/Common-Utilities-FinderKey-Examples.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Use with Finder",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?finder=PrimaryKey;InventoryItemId=100000209829059,OrganizationId=300000047274447,SubinventoryCode=WIP",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/?finder=WorkOrderByComponent;WorkOrderStatusId=10004,OrganizationId=300000047274447",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "CPQ/Product-Configuration/CPQ-Product-Families-and-Data-Tables",
      "module": "CPQ",
      "category": "Product-Configuration",
      "folder": "CPQ-Product-Families-and-Data-Tables",
      "title": "CPQ",
      "file": "CPQ-Product-Families-and-Data-Tables.postman_collection.json",
      "path": "CPQ/Product-Configuration/CPQ-Product-Families-and-Data-Tables/CPQ-Product-Families-and-Data-Tables.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Get Product Family",
          "method": "GET",
          "url": "https://cpqzactest1.bigmachines.com/rest/v19/productFamilies",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Data Tables",
          "method": "GET",
          "url": "https://cpqzactest1.bigmachines.com/rest/v19/datatables",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "ERP/Integration/ERP-Bell-Notification",
      "module": "ERP",
      "category": "Integration",
      "folder": "ERP-Bell-Notification",
      "title": "Fusion Bell Notification",
      "file": "ERP-Bell-Notification.postman_collection.json",
      "path": "ERP/Integration/ERP-Bell-Notification/ERP-Bell-Notification.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Get GUID",
          "method": "GET",
          "url": "{{fusion_host}}/hcmRestApi/resources/11.13.18.05/userAccounts?q=Username=rajdeep.bodar@ionios.io&fields=GUID",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Notification",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/atkPopupItems/",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "ERP/Integration/ERP-BPM-Worklist-Approval",
      "module": "ERP",
      "category": "Integration",
      "folder": "ERP-BPM-Worklist-Approval",
      "title": "BPM",
      "file": "ERP-BPM-Worklist-Approval.postman_collection.json",
      "path": "ERP/Integration/ERP-BPM-Worklist-Approval/ERP-BPM-Worklist-Approval.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Approve BPM Worklist",
          "method": "PUT",
          "url": "{{fusion_host}}/bpm/api/4.0/tasks/7382358",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "ERP/Integration/ERP-Custom-Objects",
      "module": "ERP",
      "category": "Integration",
      "folder": "ERP-Custom-Objects",
      "title": "Custom Object API",
      "file": "ERP-Custom-Objects.postman_collection.json",
      "path": "ERP/Integration/ERP-Custom-Objects/ERP-Custom-Objects.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "CFM Request Form",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/CFMRequestForm_c?q=RecordName=CFM-REQ-0000481",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Maintenance Work Request",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/WorkRequest_c",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "ERP/Integration/ERP-QC-Approval-Custom-Object",
      "module": "ERP",
      "category": "Integration",
      "folder": "ERP-QC-Approval-Custom-Object",
      "title": "QCVR-IPR PaaS Page Payload",
      "file": "ERP-QC-Approval-Custom-Object.postman_collection.json",
      "path": "ERP/Integration/ERP-QC-Approval-Custom-Object/ERP-QC-Approval-Custom-Object.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/latest/QCApprovalFlow_c?q=ManufacturingPlant_c=HSA101;Type_c=QCVR;Action_c=Accept;AreaProcess_c=CAC1;ProductFamily_c=Applied;AmountLinit_c=0;CurrentStatus_c=QC Engineer",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/QCApprovalFlow_c?q=ManufacturingPlant_c=HSA101;Type_c=QCVR;Action_c=Accept;AreaProcess_c=CAC1;ProductFamily_c=Applied;AmountLinit_c=0;CurrentStatus_c=QC Engineer",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "ERP/Integration/ERP-Submit-ESS-Job",
      "module": "ERP",
      "category": "Integration",
      "folder": "ERP-Submit-ESS-Job",
      "title": "SUbmit ESS Job",
      "file": "ERP-Submit-ESS-Job.postman_collection.json",
      "path": "ERP/Integration/ERP-Submit-ESS-Job/ERP-Submit-ESS-Job.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "POST Submit ESS Job",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/erpintegrations",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Financials/Fixed-Assets/FA-Create-Fixed-Assets",
      "module": "Financials",
      "category": "Fixed-Assets",
      "folder": "FA-Create-Fixed-Assets",
      "title": "Create Fixed Assets",
      "file": "FA-Create-Fixed-Assets.postman_collection.json",
      "path": "Financials/Fixed-Assets/FA-Create-Fixed-Assets/FA-Create-Fixed-Assets.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Post Create Fixed Assets",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/erpintegrations",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Assets/MNT-Asset-End-Date-Bulk",
      "module": "Maintenance",
      "category": "Assets",
      "folder": "MNT-Asset-End-Date-Bulk",
      "title": "Maintenance Asset End Date Bulk",
      "file": "MNT-Asset-End-Date-Bulk.postman_collection.json",
      "path": "Maintenance/Assets/MNT-Asset-End-Date-Bulk/MNT-Asset-End-Date-Bulk.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Emicool Maintenance Asset End Date",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Assets/MNT-Asset-Excel-Upload",
      "module": "Maintenance",
      "category": "Assets",
      "folder": "MNT-Asset-Excel-Upload",
      "title": "Maintenance Excel Upload",
      "file": "MNT-Asset-Excel-Upload.postman_collection.json",
      "path": "Maintenance/Assets/MNT-Asset-Excel-Upload/MNT-Asset-Excel-Upload.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "New Request",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Assets/MNT-Get-Asset",
      "module": "Maintenance",
      "category": "Assets",
      "folder": "MNT-Get-Asset",
      "title": "Get Asset",
      "file": "MNT-Get-Asset.postman_collection.json",
      "path": "Maintenance/Assets/MNT-Get-Asset/MNT-Get-Asset.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=ISP616&fields=AssetNumber&expand=all&onlyData=true",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=ISP616&fields=AssetNumber&expand=all&onlyData=true",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=HSA102",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets?q=OperatingOrganizationCode=HSA102",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Maintenance/Assets/MNT-Maintenance-Asset",
      "module": "Maintenance",
      "category": "Assets",
      "folder": "MNT-Maintenance-Asset",
      "title": "Maintenance Asset",
      "file": "MNT-Maintenance-Asset.postman_collection.json",
      "path": "Maintenance/Assets/MNT-Maintenance-Asset/MNT-Maintenance-Asset.postman_collection.json",
      "requestCount": 10,
      "requests": [
        {
          "name": "EMICOOL Maintenance Asset Creation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Maintenance Asset Upload Excel",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "GET ASSET NUMBER",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/?q=AssetNumber=100000010833764",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "PATCH SERIAL NUMBER",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000010833762",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "GET Maintenance Asset DFFs EMICOOL PROD",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013254350/child/assetDFF",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "PATCH Maintenance Asset DFFs EMICOOL PROD",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "POST 12th Oct Maintenance Asset supplier Warranty update emicool prod",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Maintenance Asset Serial Number and Asset End Date",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013551269",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Asset End Date Emicool Prod",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "New Asset End Date Emicool Prod",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}}",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Meters/MNT-Meter-Template-Association",
      "module": "Maintenance",
      "category": "Meters",
      "folder": "MNT-Meter-Template-Association",
      "title": "Maintenance Meter Template Association",
      "file": "MNT-Meter-Template-Association.postman_collection.json",
      "path": "Maintenance/Meters/MNT-Meter-Template-Association/MNT-Meter-Template-Association.postman_collection.json",
      "requestCount": 5,
      "requests": [
        {
          "name": "Get Meter Template",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get MeterApplicability",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Post Associate Items to Template",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Meter Template Bulk Upload using Excel",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "POST Maintenance Meter Reading",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Programs/MNT-Maintenance-Program",
      "module": "Maintenance",
      "category": "Programs",
      "folder": "MNT-Maintenance-Program",
      "title": "Maintenance Program",
      "file": "MNT-Maintenance-Program.postman_collection.json",
      "path": "Maintenance/Programs/MNT-Maintenance-Program/MNT-Maintenance-Program.postman_collection.json",
      "requestCount": 5,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/?q=Name=SRW BRPT Maintenance Program",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/?q=Name=SRW BRPT Maintenance Program",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/?q=Name=SRW COMP4 Utility-001 Monthly",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/?q=Name=SRW COMP4 Utility-001 Monthly",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/300000793081362",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenancePrograms/300000793081342/child/workRequirements/300000793081360/child/workDefinitions/300000793081362",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Parent Child Asset Association",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/300001071563243/child/relationships",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Work-Orders/MNT-Maintenance-Work-Orders",
      "module": "Maintenance",
      "category": "Work-Orders",
      "folder": "MNT-Maintenance-Work-Orders",
      "title": "Maintenance Work Orders",
      "file": "MNT-Maintenance-Work-Orders.postman_collection.json",
      "path": "Maintenance/Work-Orders/MNT-Maintenance-Work-Orders/MNT-Maintenance-Work-Orders.postman_collection.json",
      "requestCount": 21,
      "requests": [
        {
          "name": "Complete WO Operation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Meter Reading in Work Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Corrective Maintenance Work Order (MR)",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Preventive Maintenance Work Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Operation (Without Code)",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Operation (With Code)",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Associate Items to WO Operation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000064094081/child/WorkOrderOperation/300000064094088/child/WorkOrderOperationMaterial",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get Maintenance Work Order",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=WorkOrderNumber=DCT-WO-0001",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Cancel Work Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000076813765",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Release Work Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Unrelease Work Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Update one Material assigned at Work Order Operation",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Delete Assigned Item",
          "method": "DELETE",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638/child/WorkOrderOperationMaterial/300000085602658",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Edit Work Order Standard Operation",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderOperation/300000085602638",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Edit Work Order Dffs",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298897/child/WorkOrderDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Reschedule one Work Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000020298904",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Complete One Operation (Without Backflush)",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceOperationTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Report Material Transaction in Work Order Operation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceMaterialTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Work Order (PPM)",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "POST Assign one Item to Work Order Operation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000091898583/child/WorkOrderOperation/300000092168243/child/WorkOrderOperationMaterial",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get On Hand Non Serial",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=ItemNumber=04-15-0035;OrganizationCode=EMI;SubinventoryCode=Store A;Locator=24.E.0",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Maintenance/Work-Orders/MNT-Work-Order-Cancel",
      "module": "Maintenance",
      "category": "Work-Orders",
      "folder": "MNT-Work-Order-Cancel",
      "title": "Maintenance Work Order Cancel",
      "file": "MNT-Work-Order-Cancel.postman_collection.json",
      "path": "Maintenance/Work-Orders/MNT-Work-Order-Cancel/MNT-Work-Order-Cancel.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Emicool Prod Maintenance Work Order Cancel",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000017534004",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Prod Maintenance Work Order Cancel Collection Bulk",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/{{WOID}}",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Maintenance/Work-Orders/MNT-Work-Order-Material-Transaction",
      "module": "Maintenance",
      "category": "Work-Orders",
      "folder": "MNT-Work-Order-Material-Transaction",
      "title": "Maintenance Work Order Transaction",
      "file": "MNT-Work-Order-Material-Transaction.postman_collection.json",
      "path": "Maintenance/Work-Orders/MNT-Work-Order-Material-Transaction/MNT-Work-Order-Material-Transaction.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Work Order Material Transaction",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceMaterialTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Manufacturing/Work-Definitions/MFG-Work-Definition",
      "module": "Manufacturing",
      "category": "Work-Definitions",
      "folder": "MFG-Work-Definition",
      "title": "Manufacturing Work Definition",
      "file": "MFG-Work-Definition.postman_collection.json",
      "path": "Manufacturing/Work-Definitions/MFG-Work-Definition/MFG-Work-Definition.postman_collection.json",
      "requestCount": 4,
      "requests": [
        {
          "name": "Get Work Definition by ItemNumber",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitions?q=ItemNumber=PTX100N-01022613291",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Update Manufacturing Work Definition",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Rework Work Definition",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Transform Work Definition",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Manufacturing/Work-Execution/MFG-and-MNT-Work-Orders",
      "module": "Manufacturing",
      "category": "Work-Execution",
      "folder": "MFG-and-MNT-Work-Orders",
      "title": "Work Order",
      "file": "MFG-and-MNT-Work-Orders.postman_collection.json",
      "path": "Manufacturing/Work-Execution/MFG-and-MNT-Work-Orders/MFG-and-MNT-Work-Orders.postman_collection.json",
      "requestCount": 7,
      "requests": [
        {
          "name": "Get Work Order",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/?q=OrganizationCode=ISR612;WorkOrderNumber=WR-001181",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Work Order DFF",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/maintenanceWorkOrders/300000886018165//child/WorkOrderDFF/",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Manufacturing Work Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Update Work Order Work Definition Date",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/300004021619201",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Rework Work Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Transform Work Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workOrders/",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Work Order Operation Start and End Time",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationStartStops",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Manufacturing/Work-Execution/MFG-Work-Order-Operations",
      "module": "Manufacturing",
      "category": "Work-Execution",
      "folder": "MFG-Work-Order-Operations",
      "title": "Manufacturing WO Operation",
      "file": "MFG-Work-Order-Operations.postman_collection.json",
      "path": "Manufacturing/Work-Execution/MFG-Work-Order-Operations/MFG-Work-Order-Operations.postman_collection.json",
      "requestCount": 4,
      "requests": [
        {
          "name": "Operation Reversal",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/operationTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Operation Reversal",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Material Reversal",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/materialTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Operation Completion",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/operationTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Procurement/Purchase-Orders/PO-Bypass-Approval",
      "module": "Procurement",
      "category": "Purchase-Orders",
      "folder": "PO-Bypass-Approval",
      "title": "PO Bypass Approval",
      "file": "PO-Bypass-Approval.postman_collection.json",
      "path": "Procurement/Purchase-Orders/PO-Bypass-Approval/PO-Bypass-Approval.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=HSA-PO-15046",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=HSA-PO-15046",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/300001070904206",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/300001070904206",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Procurement/Purchase-Orders/PO-Draft-Purchase-Orders",
      "module": "Procurement",
      "category": "Purchase-Orders",
      "folder": "PO-Draft-Purchase-Orders",
      "title": "Purchase Orders",
      "file": "PO-Draft-Purchase-Orders.postman_collection.json",
      "path": "Procurement/Purchase-Orders/PO-Draft-Purchase-Orders/PO-Draft-Purchase-Orders.postman_collection.json",
      "requestCount": 6,
      "requests": [
        {
          "name": "Get Draft Purchase Order",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/?q=OrderNumber=AQC-PO-24-00024",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Draft Purchase Orderline",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Draft Purchase Order Schedule",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "PATCH Draft Purchase Order Schedule",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/45003/child/lines/41006/child/schedules/36006",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Draft Requested Delivery Date",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/300000024451646/child/lines/300000024451648/child/schedules/300000024451649",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get Purchase Order Dffs",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/draftPurchaseOrders/11002/child/DFF",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Procurement/Purchase-Orders/PO-Purchase-Order",
      "module": "Procurement",
      "category": "Purchase-Orders",
      "folder": "PO-Purchase-Order",
      "title": "Purchase Order",
      "file": "PO-Purchase-Order.postman_collection.json",
      "path": "Procurement/Purchase-Orders/PO-Purchase-Order/PO-Purchase-Order.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Purchase Order",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/?q=OrderNumber=PO-22723-1",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Cancel Purchase Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseOrders/2261080/action/cancel",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Procurement/Requisitions/POR-Purchase-Requisition",
      "module": "Procurement",
      "category": "Requisitions",
      "folder": "POR-Purchase-Requisition",
      "title": "Purchase Requisition",
      "file": "POR-Purchase-Requisition.postman_collection.json",
      "path": "Procurement/Requisitions/POR-Purchase-Requisition/POR-Purchase-Requisition.postman_collection.json",
      "requestCount": 7,
      "requests": [
        {
          "name": "Get PR",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/?q=Requisition=ISA-PR-1191",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get PR Lines",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Cancel PR Lines",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/20008/child/lines/26051/action/cancel",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create PR",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add PR Header Dffs",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/DFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create PR Lines Draft",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000024448339/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create one Distribution",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/purchaseRequisitions/300000084723674/child/lines/300000084723676/child/distributions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Procurement/Work-Confirmations/PO-Work-Confirmation",
      "module": "Procurement",
      "category": "Work-Confirmations",
      "folder": "PO-Work-Confirmation",
      "title": "Work Confirmation",
      "file": "PO-Work-Confirmation.postman_collection.json",
      "path": "Procurement/Work-Confirmations/PO-Work-Confirmation/PO-Work-Confirmation.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Create Work Confirmation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Work Confirmation Line",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations/300000024820647/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Submit Work Confirmation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/workConfirmations/300000024820647/action/submit",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Product-Management/Delete-Groups/PIM-Item-Delete-Group",
      "module": "Product-Management",
      "category": "Delete-Groups",
      "folder": "PIM-Item-Delete-Group",
      "title": "Item Delete Group",
      "file": "PIM-Item-Delete-Group.postman_collection.json",
      "path": "Product-Management/Delete-Groups/PIM-Item-Delete-Group/PIM-Item-Delete-Group.postman_collection.json",
      "requestCount": 7,
      "requests": [
        {
          "name": "Get Delete Group",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Component to Delete Group",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Submit for Delete",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/action/submitForDelete",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Check Status of Components",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Delete Group",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Item to Delete Group",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300004130913695/child/structures",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Submit Delete Group for Delete",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/action/submitForDelete",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Product-Management/Item-Security/PIM-Item-Class-Security",
      "module": "Product-Management",
      "category": "Item-Security",
      "folder": "PIM-Item-Class-Security",
      "title": "Item Class Security",
      "file": "PIM-Item-Class-Security.postman_collection.json",
      "path": "Product-Management/Item-Security/PIM-Item-Class-Security/PIM-Item-Class-Security.postman_collection.json",
      "requestCount": 5,
      "requests": [
        {
          "name": "Upload Roles and Organization",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Upload Users and Organization",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Item Role Security Bulk Uplaod",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get Item Class Security ",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/?q=ObjectName=Item;Principal=Group;Name=Cost Accountant;ItemClass=Root Item Class;",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Delete Item Class Security",
          "method": "DELETE",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/0003000000044974656D0000002034323338323433343935323836453946453036333230353634313041323346350000003D34323338323433343935323836453946453036333230353634313041323346353A6E756C6C3A526F6F74204974656D20436C6173733A4853413130313A",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Product-Management/Item-Security/PIM-Item-Security-Bulk-Update",
      "module": "Product-Management",
      "category": "Item-Security",
      "folder": "PIM-Item-Security-Bulk-Update",
      "title": "Zamil Prod Item Security Update",
      "file": "PIM-Item-Security-Bulk-Update.postman_collection.json",
      "path": "Product-Management/Item-Security/PIM-Item-Security-Bulk-Update/PIM-Item-Security-Bulk-Update.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Post Zamil Prod Item Security Update",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Product-Management/Item-Structures/PIM-Item-Structure",
      "module": "Product-Management",
      "category": "Item-Structures",
      "folder": "PIM-Item-Structure",
      "title": "Item Structure",
      "file": "PIM-Item-Structure.postman_collection.json",
      "path": "Product-Management/Item-Structures/PIM-Item-Structure/PIM-Item-Structure.postman_collection.json",
      "requestCount": 10,
      "requests": [
        {
          "name": "Create Item Structure",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Item Structure DFF",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004128330848/child/StructureDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add items to Item Structure",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004128330848/child/Component",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Item Structure to DG",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Item Structure to Delete Group",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/deleteGroups/300001090367166/child/components",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Update Item Structure Dff",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004117440560/child/StructureDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Update Item Component Quantity",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004021165714/child/Component/300004022045118",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get Primary Item Structure",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures/300004066769447/child/Component?onlyData=true",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Item Structure with Structure DFF",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Item Structure with Structure DFF and Components",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemStructures",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Product-Management/Items/PIM-Item-Catalogs",
      "module": "Product-Management",
      "category": "Items",
      "folder": "PIM-Item-Catalogs",
      "title": "Item",
      "file": "PIM-Item-Catalogs.postman_collection.json",
      "path": "Product-Management/Items/PIM-Item-Catalogs/PIM-Item-Catalogs.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Get Item Catalog",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemCatalogs?limit=100&onlyData=true&fields=CatalogName",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Product-Management/Items/PIM-Item-EFF-Category",
      "module": "Product-Management",
      "category": "Items",
      "folder": "PIM-Item-EFF-Category",
      "title": "Item EFF Category",
      "file": "PIM-Item-EFF-Category.postman_collection.json",
      "path": "Product-Management/Items/PIM-Item-EFF-Category/PIM-Item-EFF-Category.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Get Item EFF Category",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2?q=ItemNumber=CPNA0-030X080-0060X060",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Product-Management/Items/PIM-Item-GTIN",
      "module": "Product-Management",
      "category": "Items",
      "folder": "PIM-Item-GTIN",
      "title": "Item GTIN",
      "file": "PIM-Item-GTIN.postman_collection.json",
      "path": "Product-Management/Items/PIM-Item-GTIN/PIM-Item-GTIN.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Create Item GTIN",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/GTINRelationships",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Product-Management/Items/PIM-Item-Like-Search",
      "module": "Product-Management",
      "category": "Items",
      "folder": "PIM-Item-Like-Search",
      "title": "Like Search",
      "file": "PIM-Item-Like-Search.postman_collection.json",
      "path": "Product-Management/Items/PIM-Item-Like-Search/PIM-Item-Like-Search.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Like search Item Description",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2?q=ItemDescription LIKE 'BTU Meter Kamstrup Ultrasonic MC-603E RS-232 qp 60 DN100 x 360mm 230 VAC  Set of pt500%'",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Product-Management/Items/PIM-Item-Specifications",
      "module": "Product-Management",
      "category": "Items",
      "folder": "PIM-Item-Specifications",
      "title": "Item PIM",
      "file": "PIM-Item-Specifications.postman_collection.json",
      "path": "Product-Management/Items/PIM-Item-Specifications/PIM-Item-Specifications.postman_collection.json",
      "requestCount": 9,
      "requests": [
        {
          "name": "Get Item",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsLOV/?q=ItemNumber=IJP-29012315536",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Item Eff Update",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E3670000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E3670000000EACED00057708000110DA211367180000000EACED00057708000110D931B3E367/child/AppliedSpecification1a/300004020545314",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "AHU Specification 1",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AppliedSpecification1a/300004117238591",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "AHU Specification 2",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AppliedSpecification1b/300004117238589",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Coil Name Plate Specification",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/CoilNamePlateSpecification/300004117676419",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Chiller Specification",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ChillerSpecification/300004117238590",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "AHU Specification",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E3670000000EACED00057708000110DA26D6D3350000000EACED00057708000110D931B3E367/child/AhuSpecification",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Consumer Specification",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ConsumerSpecification/300000021330533",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "HVAC Consumer General Information",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemsV2/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/ItemEffCategory/00040000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E3670000000EACED0005770800005AF31100D15E0000000EACED00057708000110D931B3E367/child/HvacConsumerGeneralInformation/300004117559889",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Projects/Project-Setup/PPM-Get-Project-Details",
      "module": "Projects",
      "category": "Project-Setup",
      "folder": "PPM-Get-Project-Details",
      "title": "Get Project Details",
      "file": "PPM-Get-Project-Details.postman_collection.json",
      "path": "Projects/Project-Setup/PPM-Get-Project-Details/PPM-Get-Project-Details.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Get Project Details",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectsLOV?onlyData=true&q=ProjectStartDate<=2022-06-16;ProjectFinishDate>=2022-06-16",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Task Details",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectTasksLOV?onlyData=true&q=TransactionStartDate<=2022-06-16;TransactionCompletionDate>=2022-06-16;ProjectId=300000192361074",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Quality-Management/Inspection-Plans/QM-Inspection-Plan",
      "module": "Quality-Management",
      "category": "Inspection-Plans",
      "folder": "QM-Inspection-Plan",
      "title": "Inspection Plan",
      "file": "QM-Inspection-Plan.postman_collection.json",
      "path": "Quality-Management/Inspection-Plans/QM-Inspection-Plan/QM-Inspection-Plan.postman_collection.json",
      "requestCount": 4,
      "requests": [
        {
          "name": "New Request",
          "method": "GET",
          "url": "",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Inspection Plan",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Inspection Specifications",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/specifications",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Inspection Criteria",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/criteria",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "Quality-Management/Inspection-Plans/QM-Quality-Inspection",
      "module": "Quality-Management",
      "category": "Inspection-Plans",
      "folder": "QM-Quality-Inspection",
      "title": "Quality Inspection",
      "file": "QM-Quality-Inspection.postman_collection.json",
      "path": "Quality-Management/Inspection-Plans/QM-Quality-Inspection/QM-Quality-Inspection.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Create Inspection Plan",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Direct-Organization-Transfer",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Direct-Organization-Transfer",
      "title": "Direct Organization Transfer",
      "file": "INV-Direct-Organization-Transfer.postman_collection.json",
      "path": "SCM/Inventory/INV-Direct-Organization-Transfer/INV-Direct-Organization-Transfer.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Create Direct Org Transfer",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Dynamic-Tags-for-Project",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Dynamic-Tags-for-Project",
      "title": "Create Dynamic Tags for Project",
      "file": "INV-Dynamic-Tags-for-Project.postman_collection.json",
      "path": "SCM/Inventory/INV-Dynamic-Tags-for-Project/INV-Dynamic-Tags-for-Project.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Lot Expiry Enabled Dynamic Tag",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/physicalInventoryTags",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Generate-Serial-Number",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Generate-Serial-Number",
      "title": "Generate Serial Number",
      "file": "INV-Generate-Serial-Number.postman_collection.json",
      "path": "SCM/Inventory/INV-Generate-Serial-Number/INV-Generate-Serial-Number.postman_collection.json",
      "requestCount": 5,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/generateSerialNumbers",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get Serial Number",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=OrganizationCode=HSC154;SerialNumber=PH151-05877",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Serial Number DFF",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931B84A8F0000000EACED0005770800005AF31100BC8C0000000B50483135312D3035383737/child/serialStandardDFF",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=ItemNumber=ZAMIL KRZ 60-71050730;OrganizationCode=HSC151",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Generate Serial Number",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Get-On-Hand",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Get-On-Hand",
      "title": "Get On Hand",
      "file": "INV-Get-On-Hand.postman_collection.json",
      "path": "SCM/Inventory/INV-Get-On-Hand/INV-Get-On-Hand.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Get On Hand Prod",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM248",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get On Hand Lot wise",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails?q=ItemNumber=111710021;OrganizationId=300000775698821;SubinventoryCode=RM",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get On Hand by Item Number",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/onhandQuantityDetails/?q=ItemNumber=02-22-0017",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Get-Project-On-Hand",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Get-Project-On-Hand",
      "title": "Get Project On Hand",
      "file": "INV-Get-Project-On-Hand.postman_collection.json",
      "path": "SCM/Inventory/INV-Get-Project-On-Hand/INV-Get-Project-On-Hand.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=ISP615;ItemNumber=109010008&expand=all",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=ISP615;ItemNumber=109010008&expand=all",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Lot-Details",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Lot-Details",
      "title": "Lot Details",
      "file": "INV-Lot-Details.postman_collection.json",
      "path": "SCM/Inventory/INV-Lot-Details/INV-Lot-Details.postman_collection.json",
      "requestCount": 4,
      "requests": [
        {
          "name": "Get Lot Details",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemLots/?q=OrganizationCode=HSA101;LotNumber=HSA-101-6397-01",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Lot Translate Working",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Lot Translate",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Lot",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/300001081127534/child/lots",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Manage-Pending-Transaction",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Manage-Pending-Transaction",
      "title": "Manage Pending Transaction Get and Delete",
      "file": "INV-Manage-Pending-Transaction.postman_collection.json",
      "path": "SCM/Inventory/INV-Manage-Pending-Transaction/INV-Manage-Pending-Transaction.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions/",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Manage-Reservation",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Manage-Reservation",
      "title": "Manage Reservation",
      "file": "INV-Manage-Reservation.postman_collection.json",
      "path": "SCM/Inventory/INV-Manage-Reservation/INV-Manage-Reservation.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=CFLA0-050X040-1000X120",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=CFLA0-050X040-1000X120",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/1740075",
          "method": "DELETE",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/1740075",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Reservation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Misc-Receipt",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Misc-Receipt",
      "title": "Misc Receipt",
      "file": "INV-Misc-Receipt.postman_collection.json",
      "path": "SCM/Inventory/INV-Misc-Receipt/INV-Misc-Receipt.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Movement-Request-Transfer",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Movement-Request-Transfer",
      "title": "Movement Request Transfer",
      "file": "INV-Movement-Request-Transfer.postman_collection.json",
      "path": "SCM/Inventory/INV-Movement-Request-Transfer/INV-Movement-Request-Transfer.postman_collection.json",
      "requestCount": 10,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/2799097/child/lines/1680191/child/inventoryStripingDFF",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Close Movement Request",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/320037/child/lines/344157",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Test Movement Request Header Create with DFF",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Test Movement Request Line Create",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Test Movement Request Header Submit for Approval",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395024",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Test Movement Request Issue Header with DFF",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Test Movement Request Line Create",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028/child/lines",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Emicool Movement Request Issue Submit for Approval",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryMovementRequests/395028",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-PAR-Replenishment",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-PAR-Replenishment",
      "title": "PAR",
      "file": "INV-PAR-Replenishment.postman_collection.json",
      "path": "SCM/Inventory/INV-PAR-Replenishment/INV-PAR-Replenishment.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "TO Creation from PAR",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReplenishRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "PR Creation from PAR",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReplenishRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Pick-Confirm-Project",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Pick-Confirm-Project",
      "title": "Pick Confirm Project",
      "file": "INV-Pick-Confirm-Project.postman_collection.json",
      "path": "SCM/Inventory/INV-Pick-Confirm-Project/INV-Pick-Confirm-Project.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/latest/pickTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/pickTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Project-Sub-Inventory-Transfer",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Project-Sub-Inventory-Transfer",
      "title": "Project Sub Inventory Transfer",
      "file": "INV-Project-Sub-Inventory-Transfer.postman_collection.json",
      "path": "SCM/Inventory/INV-Project-Sub-Inventory-Transfer/INV-Project-Sub-Inventory-Transfer.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Project-Transfer",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Project-Transfer",
      "title": "Project Transfer",
      "file": "INV-Project-Transfer.postman_collection.json",
      "path": "SCM/Inventory/INV-Project-Transfer/INV-Project-Transfer.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Reservation",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Reservation",
      "title": "Reservation",
      "file": "INV-Reservation.postman_collection.json",
      "path": "SCM/Inventory/INV-Reservation/INV-Reservation.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "GET Reservation",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/?q=ItemNumber=ZAMIL MRZ 18-71050715;OrganizationCode=HSA113",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Delete Reservation",
          "method": "DELETE",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryReservations/300000726985173",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Serial-Numbers",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Serial-Numbers",
      "title": "Serial Numbers EMICOOL",
      "file": "INV-Serial-Numbers.postman_collection.json",
      "path": "SCM/Inventory/INV-Serial-Numbers/INV-Serial-Numbers.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Get Serial Number Test",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/?q=SerialNumber=85086205",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Serial Number DFFs Test",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323035/child/serialStandardDFF/",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "PATCH Warranty Update on Serial Number",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryItemSerialNumbers/00030000000EACED00057708000110D931E5475F0000000EACED0005770800005AF310E22ACE000000083835303836323139/child/serialStandardDFF/00030000000EACED0005770800005AF310E22ACE0000000838353038363231390000000EACED00057708000110D931E5475F",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Sub-Inv-Transfer",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Sub-Inv-Transfer",
      "title": "Sub inv transfer",
      "file": "INV-Sub-Inv-Transfer.postman_collection.json",
      "path": "SCM/Inventory/INV-Sub-Inv-Transfer/INV-Sub-Inv-Transfer.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Sub inventory Transfer",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryTransactions",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Get On Hand",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryOnhandBalances?q=OrganizationCode=HSM262&q=ItemNumber=281210014",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Post Subinventory Transfer",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-Sub-Inv-Transfer-Blank-Locator",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-Sub-Inv-Transfer-Blank-Locator",
      "title": "Sub Inv Transfer for Blank Locator",
      "file": "INV-Sub-Inv-Transfer-Blank-Locator.postman_collection.json",
      "path": "SCM/Inventory/INV-Sub-Inv-Transfer-Blank-Locator/INV-Sub-Inv-Transfer-Blank-Locator.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/inventoryStagedTransactions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Inventory/INV-UOM-Interclass-Conversion",
      "module": "SCM",
      "category": "Inventory",
      "folder": "INV-UOM-Interclass-Conversion",
      "title": "UOM Interclass Conversion",
      "file": "INV-UOM-Interclass-Conversion.postman_collection.json",
      "path": "SCM/Inventory/INV-UOM-Interclass-Conversion/INV-UOM-Interclass-Conversion.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/unitOfMeasureClasses/Area/child/interclassConversions",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/unitOfMeasureClasses/Area/child/interclassConversions",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Landed-Cost-Management/LCM-Trade-Operation-Charges",
      "module": "SCM",
      "category": "Landed-Cost-Management",
      "folder": "LCM-Trade-Operation-Charges",
      "title": "Trade Operation",
      "file": "LCM-Trade-Operation-Charges.postman_collection.json",
      "path": "SCM/Landed-Cost-Management/LCM-Trade-Operation-Charges/LCM-Trade-Operation-Charges.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/?q=TradeOperationName=HSA-PO-7361",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/?q=TradeOperationName=HSA-PO-7361",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236576492/child/charges",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236576492/child/charges",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236955073/child/charges/300000236955075/child/chargePurchaseOrderSchedules",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000236955073/child/charges/300000236955075/child/chargePurchaseOrderSchedules",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Landed-Cost-Management/LCM-Trade-Operations",
      "module": "SCM",
      "category": "Landed-Cost-Management",
      "folder": "LCM-Trade-Operations",
      "title": "LCM",
      "file": "LCM-Trade-Operations.postman_collection.json",
      "path": "SCM/Landed-Cost-Management/LCM-Trade-Operations/LCM-Trade-Operations.postman_collection.json",
      "requestCount": 6,
      "requests": [
        {
          "name": "Create Trade Operation",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Charge",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000186090601/child/charges",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Charge Reference",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargeReferences\n\n",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Schedules",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300000053739058/child/charges/300000053593850/child/chargePurchaseOrderSchedules\n\n",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Trade Operation Charge",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/charges",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Trade Operation Shipment Association",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/tradeOperations/300001073790691/child/tradeOperationShipments",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Order-Management/OM-Sales-Orders",
      "module": "SCM",
      "category": "Order-Management",
      "folder": "OM-Sales-Orders",
      "title": "Get Sales Order",
      "file": "OM-Sales-Orders.postman_collection.json",
      "path": "SCM/Order-Management/OM-Sales-Orders/OM-Sales-Orders.postman_collection.json",
      "requestCount": 7,
      "requests": [
        {
          "name": "Get Sales Order",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub?q=OrderNumber=10494090225",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Sales Order Lines",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS:140043915115636/child/lines",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Get Additional Information",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/300000904580482/child/additionalInformation/300000904580482/child/HeaderEffBSO__Header__InformationprivateVO",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "Create Revision of Sales Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/100000808333204",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Cancel Sales Order",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3ASO-22713-1",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add Attachment on Sales Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/OPS%3A241216160/child/attachments",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Create Sales Order",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Pricing/QP-Price-List",
      "module": "SCM",
      "category": "Pricing",
      "folder": "QP-Price-List",
      "title": "Price List",
      "file": "QP-Price-List.postman_collection.json",
      "path": "SCM/Pricing/QP-Price-List/QP-Price-List.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "Get Price List",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189657051/child/items/300000189377565/child/charges",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189622448/child/items/",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/priceLists/300000189622448/child/items/",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Receiving/RCV-GRN-Receipt",
      "module": "SCM",
      "category": "Receiving",
      "folder": "RCV-GRN-Receipt",
      "title": "GRN - Receipt",
      "file": "RCV-GRN-Receipt.postman_collection.json",
      "path": "SCM/Receiving/RCV-GRN-Receipt/RCV-GRN-Receipt.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Create PO Inventory GRN - Receipt",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/receivingReceiptRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Receiving/RCV-Inspection",
      "module": "SCM",
      "category": "Receiving",
      "folder": "RCV-Inspection",
      "title": "Inspection",
      "file": "RCV-Inspection.postman_collection.json",
      "path": "SCM/Receiving/RCV-Inspection/RCV-Inspection.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/linesToInspect?q=ToOrganizationCode=HSA101;DocumentNumber=HSA-PO-7401",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/linesToInspect?q=ToOrganizationCode=HSA101;DocumentNumber=HSA-PO-7401",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/latest/receivingReceiptTransactionRequests",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/latest/receivingReceiptTransactionRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Shipping-and-Logistics/WSH-Carriers",
      "module": "SCM",
      "category": "Shipping-and-Logistics",
      "folder": "WSH-Carriers",
      "title": "Carriers",
      "file": "WSH-Carriers.postman_collection.json",
      "path": "SCM/Shipping-and-Logistics/WSH-Carriers/WSH-Carriers.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Assign Carrier to Child Organization",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/carriers/000400000001590000000EACED00057708000110D931BE22CD00000007425920524F4144000000014E/child/shippingMethods/52/child/organizationAssociations",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Assign Carriers to child orgs",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/carriers/000400000001590000000EACED00057708000110D961A5625800000004524F4144000000014E/child/shippingMethods/12001/child/organizationAssociations",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Bulk Upload Item Default",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/itemTransactionDefaults",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Shipping-and-Logistics/WSH-Shipment",
      "module": "SCM",
      "category": "Shipping-and-Logistics",
      "folder": "WSH-Shipment",
      "title": "Shipment",
      "file": "WSH-Shipment.postman_collection.json",
      "path": "SCM/Shipping-and-Logistics/WSH-Shipment/WSH-Shipment.postman_collection.json",
      "requestCount": 3,
      "requests": [
        {
          "name": "Create Shipment",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Autocreate Shipment",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentLineChangeRequests/action/autoCreate",
          "desc": "",
          "bodyMode": "raw"
        },
        {
          "name": "Add to Shipment",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentLineChangeRequests/action/assign",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Shipping-and-Logistics/WSH-Shipment-DFFs",
      "module": "SCM",
      "category": "Shipping-and-Logistics",
      "folder": "WSH-Shipment-DFFs",
      "title": "Shipment DFFs",
      "file": "WSH-Shipment-DFFs.postman_collection.json",
      "path": "SCM/Shipping-and-Logistics/WSH-Shipment-DFFs/WSH-Shipment-DFFs.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/shipmentTransactionRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Supply-Chain-Orchestration/SCO-Create-Supply-Request",
      "module": "SCM",
      "category": "Supply-Chain-Orchestration",
      "folder": "SCO-Create-Supply-Request",
      "title": "Create Supply Request",
      "file": "SCO-Create-Supply-Request.postman_collection.json",
      "path": "SCM/Supply-Chain-Orchestration/SCO-Create-Supply-Request/SCO-Create-Supply-Request.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests",
          "method": "POST",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    },
    {
      "id": "SCM/Supply-Chain-Orchestration/SCO-Get-Supply-Request",
      "module": "SCM",
      "category": "Supply-Chain-Orchestration",
      "folder": "SCO-Get-Supply-Request",
      "title": "Get Supply Request",
      "file": "SCO-Get-Supply-Request.postman_collection.json",
      "path": "SCM/Supply-Chain-Orchestration/SCO-Get-Supply-Request/SCO-Get-Supply-Request.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_645002",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_645002",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "SCM/Supply-Chain-Orchestration/SCO-Supply-Order-Line",
      "module": "SCM",
      "category": "Supply-Chain-Orchestration",
      "folder": "SCO-Supply-Order-Line",
      "title": "Supply Order Line",
      "file": "SCO-Supply-Order-Line.postman_collection.json",
      "path": "SCM/Supply-Chain-Orchestration/SCO-Supply-Order-Line/SCO-Supply-Order-Line.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_649001",
          "method": "GET",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/supplyRequests/INV_649001",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Unclassified - Review Required/Empty-or-Placeholder/Unclassified-New-Collection",
      "module": "Unclassified - Review Required",
      "category": "Empty-or-Placeholder",
      "folder": "Unclassified-New-Collection",
      "title": "New Collection",
      "file": "Unclassified-New-Collection.postman_collection.json",
      "path": "Unclassified - Review Required/Empty-or-Placeholder/Unclassified-New-Collection/Unclassified-New-Collection.postman_collection.json",
      "requestCount": 0,
      "requests": []
    },
    {
      "id": "Unclassified - Review Required/Empty-or-Placeholder/Unclassified-Testt",
      "module": "Unclassified - Review Required",
      "category": "Empty-or-Placeholder",
      "folder": "Unclassified-Testt",
      "title": "Testt",
      "file": "Unclassified-Testt.postman_collection.json",
      "path": "Unclassified - Review Required/Empty-or-Placeholder/Unclassified-Testt/Unclassified-Testt.postman_collection.json",
      "requestCount": 2,
      "requests": [
        {
          "name": "New Request",
          "method": "GET",
          "url": "",
          "desc": "",
          "bodyMode": ""
        },
        {
          "name": "New Request",
          "method": "GET",
          "url": "",
          "desc": "",
          "bodyMode": ""
        }
      ]
    },
    {
      "id": "Unclassified - Review Required/Test-Collections/Unclassified-TEST-1-Cancel-Sales-Order",
      "module": "Unclassified - Review Required",
      "category": "Test-Collections",
      "folder": "Unclassified-TEST-1-Cancel-Sales-Order",
      "title": "TEST 1",
      "file": "Unclassified-TEST-1-Cancel-Sales-Order.postman_collection.json",
      "path": "Unclassified - Review Required/Test-Collections/Unclassified-TEST-1-Cancel-Sales-Order/Unclassified-TEST-1-Cancel-Sales-Order.postman_collection.json",
      "requestCount": 1,
      "requests": [
        {
          "name": "Cancel Sales Order in Bulk",
          "method": "PATCH",
          "url": "{{fusion_host}}/fscmRestApi/resources/11.13.18.05/salesOrdersForOrderHub/{{OrderKey}}",
          "desc": "",
          "bodyMode": "raw"
        }
      ]
    }
  ]
};
