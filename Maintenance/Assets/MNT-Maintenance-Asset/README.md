# Maintenance Asset

* **Module:** Maintenance
* **Category:** Assets
* **Original File:** Maintenance-Asset.postman_collection.json
* **Total Requests:** 10

## Requests Included

| # | Method | Request Name | Endpoint |
|---:|:---:|---|---|
| 1 | POST | EMICOOL Maintenance Asset Creation | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets |
| 2 | POST | Maintenance Asset Upload Excel | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets |
| 3 | GET | GET ASSET NUMBER | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/?q=AssetNumber=100000010833764 |
| 4 | PATCH | PATCH SERIAL NUMBER | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000010833762 |
| 5 | GET | GET Maintenance Asset DFFs EMICOOL PROD | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013254350/child/assetDFF |
| 6 | PATCH | PATCH Maintenance Asset DFFs EMICOOL PROD | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF |
| 7 | POST | POST 12th Oct Maintenance Asset supplier Warranty update emicool prod | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetID}}/child/assetDFF |
| 8 | PATCH | Maintenance Asset Serial Number and Asset End Date | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/100000013551269 |
| 9 | PATCH | Asset End Date Emicool Prod | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}} |
| 10 | PATCH | New Asset End Date Emicool Prod | {{fusion_host}}/fscmRestApi/resources/11.13.18.05/installedBaseAssets/{{AssetId}} |

## How to Use

1. Download MNT-Maintenance-Asset.postman_collection.json.
2. Import it into Postman (**File > Import**).
3. Update the host URL and credentials in your Postman environment before sending requests.
