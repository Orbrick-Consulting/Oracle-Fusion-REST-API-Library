# Maintenance Meter Template Association

* **Module:** Maintenance
* **Category:** Meters
* **Original File:** Maintenance-Meter-Template-Association.postman_collection.json
* **Total Requests:** 5

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Meter Template | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/ |
| 2 | GET | Get MeterApplicability | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability |
| 3 | POST | Post Associate Items to Template | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability |
| 4 | POST | Meter Template Bulk Upload using Excel | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterTemplates/300000012566362/child/MeterApplicability |
| 5 | POST | POST Maintenance Meter Reading | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/meterReadings |

## How to Use

1. Download MNT-Meter-Template-Association.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
