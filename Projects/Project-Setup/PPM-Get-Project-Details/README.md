# Get Project Details

* **Module:** Projects
* **Category:** Project-Setup
* **Original File:** Get-Project-Details.postman_collection.json
* **Total Requests:** 2

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | GET | Get Project Details | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectsLOV?onlyData=true&q=ProjectStartDate<=2022-06-16;ProjectFinishDate>=2022-06-16 |
| 2 | GET | Get Task Details | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/projectTasksLOV?onlyData=true&q=TransactionStartDate<=2022-06-16;TransactionCompletionDate>=2022-06-16;ProjectId=300000192361074 |

## How to Use

1. Download PPM-Get-Project-Details.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
