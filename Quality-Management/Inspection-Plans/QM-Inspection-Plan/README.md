# Inspection Plan

* **Module:** Quality-Management
* **Category:** Inspection-Plans
* **Original File:** Inspection-Plan.postman_collection.json
* **Total Requests:** 4

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | New Request |  |
| 2 | POST | Inspection Plan | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans |
| 3 | POST | Inspection Specifications | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/specifications |
| 4 | POST | Inspection Criteria | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/inspectionPlans/{{InspectionPlanId}}/child/criteria |

## How to Use

1. Download QM-Inspection-Plan.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
