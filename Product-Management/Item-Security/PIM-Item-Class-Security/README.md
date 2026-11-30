# Item Class Security

* **Module:** Product-Management
* **Category:** Item-Security
* **Original File:** Item-Class-Security.postman_collection.json
* **Total Requests:** 5

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | Upload Roles and Organization | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities |
| 2 | POST | Upload Users and Organization | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities |
| 3 | POST | Item Role Security Bulk Uplaod | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities |
| 4 | GET | Get Item Class Security  | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/?q=ObjectName=Item;Principal=Group;Name=Cost Accountant;ItemClass=Root Item Class; |
| 5 | DELETE | Delete Item Class Security | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/productManagementDataSecurities/0003000000044974656D0000002034323338323433343935323836453946453036333230353634313041323346350000003D34323338323433343935323836453946453036333230353634313041323346353A6E756C6C3A526F6F74204974656D20436C6173733A4853413130313A |

## How to Use

1. Download PIM-Item-Class-Security.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
