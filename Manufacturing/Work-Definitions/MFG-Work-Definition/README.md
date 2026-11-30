# Manufacturing Work Definition

* **Module:** Manufacturing
* **Category:** Work-Definitions
* **Original File:** Manufacturing-Work-Definition.postman_collection.json
* **Total Requests:** 4

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Work Definition by ItemNumber | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitions?q=ItemNumber=PTX100N-01022613291 |
| 2 | POST | Update Manufacturing Work Definition | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests |
| 3 | POST | Create Rework Work Definition | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests |
| 4 | POST | Create Transform Work Definition | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/workDefinitionRequests |

## How to Use

1. Download MFG-Work-Definition.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
