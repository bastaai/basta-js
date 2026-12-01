export default {
    "scalars": [
        5,
        11,
        14,
        39,
        47,
        50,
        53,
        58,
        59,
        63,
        65,
        66,
        69,
        70,
        73,
        75,
        79,
        81,
        82,
        84,
        90,
        95,
        99,
        102,
        105,
        107,
        108,
        115,
        117,
        129,
        130,
        150,
        154,
        162,
        166,
        169,
        175,
        176,
        183,
        188,
        189,
        194,
        195,
        196,
        203,
        214,
        219,
        224,
        225,
        226,
        229,
        231,
        233,
        234,
        242,
        244,
        246,
        249,
        252,
        256,
        260,
        269,
        270,
        271,
        273,
        276,
        278,
        286,
        287,
        291,
        294,
        357,
        358,
        361,
        389,
        404,
        407,
        420,
        422,
        423,
        425,
        445,
        448,
        453,
        454,
        456,
        461,
        465,
        467,
        480,
        484,
        495,
        504,
        509,
        510,
        515,
        527,
        530,
        536,
        540,
        549,
        551,
        553,
        555,
        564,
        565,
        566,
        569,
        571,
        574,
        580,
        582,
        584,
        585,
        598,
        600,
        601,
        602,
        603,
        608,
        610,
        616,
        622,
        623,
        627,
        632,
        635,
        637,
        641,
        642,
        644,
        653,
        655,
        661,
        667,
        710,
        711,
        712,
        728,
        732,
        738,
        767,
        768,
        769,
        793,
        794,
        813,
        817,
        821,
        905,
        910,
        914,
        923,
        924,
        936,
        938,
        941,
        943,
        944,
        946,
        955,
        965,
        968,
        970,
        976,
        981,
        1058,
        1073,
        1077,
        1088,
        1092,
        1093,
        1094,
        1098,
        1099
    ],
    "types": {
        "AcceptPhoneClerkSuggestionInput": {
            "planId": [
                445
            ],
            "saleItemRegistrationId": [
                445
            ],
            "lineNumber": [
                461
            ],
            "reasonCode": [
                637
            ],
            "evidenceAssignmentId": [
                445
            ],
            "evidenceSaleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AcceptSaleRegistrationInput": {
            "registrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Account": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "handle": [
                946
            ],
            "description": [
                946
            ],
            "imageUrl": [
                946
            ],
            "links": [
                531
            ],
            "paymentDetails": [
                617
            ],
            "bastaBidClient": [
                183
            ],
            "terms": [
                822
            ],
            "itemSchema": [
                527
            ],
            "bastaLiveStreamEnabled": [
                183
            ],
            "shopifyConfiguration": [
                916
            ],
            "aggregators": [
                49
            ],
            "metafields": [
                552,
                {
                    "input": [
                        436,
                        "GetMetafieldsInput!"
                    ]
                }
            ],
            "metafield": [
                552,
                {
                    "input": [
                        435,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "homeCountryCode": [
                294
            ],
            "auctionSymbols": [
                152
            ],
            "preferredAuctionFormat": [
                794
            ],
            "defaultCurrency": [
                358
            ],
            "organisationDetails": [
                604
            ],
            "defaultStartBidPercentage": [
                425
            ],
            "saleUrlTemplate": [
                946
            ],
            "itemUrlTemplate": [
                946
            ],
            "arrSettings": [
                135
            ],
            "creatorSettings": [
                356
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "buyerPremiums": [
                190,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        192
                    ]
                }
            ],
            "accountCodes": [
                3
            ],
            "taxCodes": [
                967
            ],
            "streamChannels": [
                945
            ],
            "taxSettings": [
                971
            ],
            "itemTypeTaxDefaults": [
                522
            ],
            "identityVerification": [
                449
            ],
            "documentBranding": [
                393
            ],
            "consignmentContractTemplate": [
                272
            ],
            "consignmentContractTemplateVersions": [
                272
            ],
            "workflowSettings": [
                1103
            ],
            "aiAssistant": [
                83
            ],
            "__typename": [
                946
            ]
        },
        "AccountCode": {
            "id": [
                445
            ],
            "code": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AccountFee": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                5
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "AccountFeeType": {},
        "AccountImageAssociation": {
            "accountId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookFilter": {
            "types": [
                14
            ],
            "statuses": [
                11
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookLog": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "idempotencyKey": [
                946
            ],
            "action": [
                14
            ],
            "url": [
                946
            ],
            "headers": [
                443
            ],
            "requestPayload": [
                946
            ],
            "response": [
                946
            ],
            "status": [
                11
            ],
            "error": [
                946
            ],
            "retries": [
                461
            ],
            "createdAt": [
                946
            ],
            "executedAt": [
                946
            ],
            "nextRetryDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookLogConnection": {
            "edges": [
                10
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookLogEdge": {
            "cursor": [
                946
            ],
            "node": [
                8
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookStatus": {},
        "ActionHookSubscription": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "action": [
                14
            ],
            "url": [
                946
            ],
            "headers": [
                443
            ],
            "__typename": [
                946
            ]
        },
        "ActionHookSubscriptionInput": {
            "action": [
                14
            ],
            "url": [
                946
            ],
            "headers": [
                444
            ],
            "__typename": [
                946
            ]
        },
        "ActionType": {},
        "Activity": {
            "id": [
                445
            ],
            "entityType": [
                946
            ],
            "entityId": [
                946
            ],
            "activityType": [
                946
            ],
            "principalType": [
                946
            ],
            "principalId": [
                946
            ],
            "occurredAt": [
                946
            ],
            "changes": [
                424
            ],
            "principal": [
                660
            ],
            "__typename": [
                946
            ]
        },
        "AddAppraisalClientsInput": {
            "appraisalId": [
                946
            ],
            "clientUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddAppraisalStaffInput": {
            "appraisalId": [
                946
            ],
            "staffUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddConsignmentStaffInput": {
            "consignmentId": [
                946
            ],
            "consignmentStaffUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddConsignorsInput": {
            "consignmentId": [
                946
            ],
            "consignorUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddDashboardUserRoleInput": {
            "userId": [
                946
            ],
            "role": [
                361
            ],
            "__typename": [
                946
            ]
        },
        "AddFairWarningNotificationToItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddItemNoteInput": {
            "itemId": [
                946
            ],
            "noteTypeId": [
                946
            ],
            "note": [
                946
            ],
            "isAlert": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AddItemToSaleInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "bidIncrementTable": [
                164
            ],
            "startingBid": [
                461
            ],
            "reserve": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "ItemNumber": [
                461
            ],
            "allowedBidTypes": [
                176
            ],
            "openDate": [
                946
            ],
            "closingDate": [
                946
            ],
            "slug": [
                946
            ],
            "hidden": [
                183
            ],
            "closingTimeCountdown": [
                461
            ],
            "externalId": [
                946
            ],
            "displayNumber": [
                946
            ],
            "highlight": [
                477
            ],
            "metafields": [
                554
            ],
            "reserveType": [
                712
            ],
            "__typename": [
                946
            ]
        },
        "AddItemsToSaleFailure": {
            "itemId": [
                445
            ],
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddItemsToSaleInput": {
            "saleId": [
                946
            ],
            "items": [
                26
            ],
            "__typename": [
                946
            ]
        },
        "AddItemsToSaleItemInput": {
            "itemId": [
                946
            ],
            "startingBid": [
                461
            ],
            "reserve": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "openDate": [
                946
            ],
            "closingDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddItemsToSalePayload": {
            "saleItems": [
                734
            ],
            "failures": [
                24
            ],
            "__typename": [
                946
            ]
        },
        "AddLiveStreamToSaleInput": {
            "saleId": [
                946
            ],
            "url": [
                946
            ],
            "type": [
                540
            ],
            "streamChannelId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddMessageNotificationToItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "message": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddPackagingInput": {
            "itemId": [
                946
            ],
            "packaging": [
                498
            ],
            "__typename": [
                946
            ]
        },
        "AddPaddleToSaleInput": {
            "saleId": [
                946
            ],
            "paddleIdentifier": [
                946
            ],
            "userId": [
                946
            ],
            "type": [
                608
            ],
            "__typename": [
                946
            ]
        },
        "AddSpecificationsInput": {
            "itemId": [
                946
            ],
            "specifications": [
                514
            ],
            "__typename": [
                946
            ]
        },
        "AddStatementChargeInput": {
            "lineId": [
                445
            ],
            "chargeId": [
                445
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddTagToItemInput": {
            "itemId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddTagToSaleItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddTagToUserInput": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AddTagToUsersPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "failures": [
                1076
            ],
            "__typename": [
                946
            ]
        },
        "AddUserNoteInput": {
            "userId": [
                946
            ],
            "noteTypeId": [
                946
            ],
            "note": [
                946
            ],
            "isAlert": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AddressType": {},
        "Affiliate": {
            "id": [
                445
            ],
            "accountId": [
                445
            ],
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "email": [
                946
            ],
            "token": [
                946
            ],
            "createdBy": [
                946
            ],
            "updatedBy": [
                946
            ],
            "createdAt": [
                946
            ],
            "updatedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateConnection": {
            "edges": [
                42
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateEdge": {
            "cursor": [
                946
            ],
            "node": [
                40
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateEventType": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "description": [
                946
            ],
            "metadataSchema": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateReport": {
            "resolution": [
                47
            ],
            "dataPoints": [
                45
            ],
            "campaignDataPoints": [
                197
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateReportDataPoint": {
            "affiliateId": [
                445
            ],
            "eventTypeId": [
                445
            ],
            "eventType": [
                43
            ],
            "period": [
                946
            ],
            "eventCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateReportInput": {
            "affiliateIds": [
                445
            ],
            "campaignIds": [
                445
            ],
            "startDate": [
                946
            ],
            "endDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AffiliateReportResolution": {},
        "AffiliatesInput": {
            "first": [
                461
            ],
            "after": [
                946
            ],
            "direction": [
                610
            ],
            "__typename": [
                946
            ]
        },
        "Aggregator": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "identifier": [
                946
            ],
            "type": [
                169
            ],
            "fees": [
                52,
                {
                    "options": [
                        54
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorCredentialType": {},
        "AggregatorCredentialsInput": {
            "usernamePassword": [
                80
            ],
            "apiKey": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFee": {
            "id": [
                445
            ],
            "aggregatorId": [
                445
            ],
            "aggregator": [
                49
            ],
            "currency": [
                358
            ],
            "label": [
                946
            ],
            "status": [
                59
            ],
            "calculationType": [
                53
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                528
            ],
            "accountCode": [
                3
            ],
            "taxCode": [
                967
            ],
            "vatExemptFollowsBuyer": [
                183
            ],
            "created": [
                976
            ],
            "modified": [
                976
            ],
            "scopeOverride": [
                57
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFeeCalculationType": {},
        "AggregatorFeeOptions": {
            "currency": [
                358
            ],
            "scope": [
                56
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFeeScope": {
            "type": [
                58
            ],
            "id": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFeeScopeInput": {
            "type": [
                58
            ],
            "id": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFeeScopeOverride": {
            "scope": [
                55
            ],
            "status": [
                59
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                528
            ],
            "created": [
                976
            ],
            "modified": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorFeeScopeType": {},
        "AggregatorFeeStatus": {},
        "AggregatorIncrementSet": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorIntegration": {
            "platform": [
                70
            ],
            "created": [
                946
            ],
            "verifiedAt": [
                946
            ],
            "on_AtgAggregatorIntegration": [
                143
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorIntegrations": {
            "integrations": [
                61
            ],
            "enabledPlatforms": [
                70
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorItemConflictReason": {},
        "AggregatorItemResult": {
            "itemId": [
                946
            ],
            "itemNumber": [
                946
            ],
            "platformItemId": [
                946
            ],
            "outcome": [
                66
            ],
            "flags": [
                65
            ],
            "conflictReason": [
                63
            ],
            "platformStatus": [
                946
            ],
            "platformSoldTo": [
                946
            ],
            "platformHammer": [
                461
            ],
            "platformWinnerId": [
                946
            ],
            "bastaWinningAmount": [
                461
            ],
            "bastaWinnerIsAggregatorBid": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorItemResultFlag": {},
        "AggregatorItemResultOutcome": {},
        "AggregatorItemSync": {
            "itemId": [
                946
            ],
            "itemNumber": [
                946
            ],
            "externalId": [
                946
            ],
            "state": [
                69
            ],
            "issues": [
                78
            ],
            "lastError": [
                77
            ],
            "imagesUploaded": [
                461
            ],
            "imagesFailed": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorItemSyncCounts": {
            "total": [
                461
            ],
            "created": [
                461
            ],
            "failed": [
                461
            ],
            "pending": [
                461
            ],
            "outOfDate": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorItemSyncState": {},
        "AggregatorPlatform": {},
        "AggregatorResultsFileInput": {
            "fileName": [
                946
            ],
            "contentBase64": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSaleResults": {
            "state": [
                73
            ],
            "fetchedAt": [
                976
            ],
            "lastError": [
                946
            ],
            "items": [
                64
            ],
            "winners": [
                76
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSaleResultsState": {},
        "AggregatorSaleSync": {
            "saleId": [
                946
            ],
            "platform": [
                70
            ],
            "enabled": [
                183
            ],
            "enabledBy": [
                946
            ],
            "enabledAt": [
                976
            ],
            "disabledBy": [
                946
            ],
            "disabledAt": [
                976
            ],
            "state": [
                75
            ],
            "waitingSince": [
                976
            ],
            "externalId": [
                946
            ],
            "outOfDate": [
                183
            ],
            "issues": [
                78
            ],
            "lastError": [
                77
            ],
            "lastSyncedAt": [
                976
            ],
            "itemCounts": [
                68
            ],
            "items": [
                67
            ],
            "results": [
                72
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSaleSyncState": {},
        "AggregatorSaleWinner": {
            "platformBidderId": [
                946
            ],
            "paddleNumber": [
                946
            ],
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "companyName": [
                946
            ],
            "email": [
                946
            ],
            "countryCode": [
                946
            ],
            "match": [
                81
            ],
            "clientUserId": [
                946
            ],
            "matchReason": [
                82
            ],
            "emailVerified": [
                183
            ],
            "candidateClientUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSyncError": {
            "httpStatus": [
                461
            ],
            "message": [
                946
            ],
            "at": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSyncIssue": {
            "severity": [
                79
            ],
            "itemId": [
                946
            ],
            "code": [
                946
            ],
            "message": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorSyncIssueSeverity": {},
        "AggregatorUsernamePasswordInput": {
            "username": [
                946
            ],
            "password": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AggregatorWinnerMatch": {},
        "AggregatorWinnerMatchReason": {},
        "AiAssistantSettings": {
            "mcpWriteEnabled": [
                183
            ],
            "enabledByUserId": [
                445
            ],
            "enabledAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "AmlRiskClass": {},
        "ApiKey": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "accountId": [
                946
            ],
            "created": [
                946
            ],
            "roles": [
                90
            ],
            "lastUsedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ApiKeyConnection": {
            "edges": [
                88
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ApiKeyCreated": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "generatedApiKey": [
                946
            ],
            "roles": [
                90
            ],
            "__typename": [
                946
            ]
        },
        "ApiKeyEdge": {
            "cursor": [
                946
            ],
            "node": [
                85
            ],
            "__typename": [
                946
            ]
        },
        "ApiKeyInput": {
            "name": [
                946
            ],
            "role": [
                90
            ],
            "__typename": [
                946
            ]
        },
        "ApiKeyRole": {},
        "ApiToken": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "accountId": [
                946
            ],
            "created": [
                946
            ],
            "roles": [
                95
            ],
            "__typename": [
                946
            ]
        },
        "ApiTokenConnection": {
            "edges": [
                96
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ApiTokenCreated": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "generatedApiKey": [
                946
            ],
            "roles": [
                95
            ],
            "__typename": [
                946
            ]
        },
        "ApiTokenInput": {
            "name": [
                946
            ],
            "role": [
                95
            ],
            "__typename": [
                946
            ]
        },
        "ApiTokenRole": {},
        "ApiTokensEdge": {
            "cursor": [
                946
            ],
            "node": [
                91
            ],
            "__typename": [
                946
            ]
        },
        "AppliedTax": {
            "taxCode": [
                967
            ],
            "codeName": [
                946
            ],
            "application": [
                965
            ],
            "rateBps": [
                461
            ],
            "basisAmount": [
                461
            ],
            "taxAmount": [
                461
            ],
            "shownSeparately": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Appointment": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "type": [
                108
            ],
            "status": [
                107
            ],
            "clientUserId": [
                946
            ],
            "client": [
                1050
            ],
            "site": [
                918
            ],
            "preferredStart": [
                976
            ],
            "preferredEnd": [
                976
            ],
            "scheduledStart": [
                976
            ],
            "scheduledEnd": [
                976
            ],
            "clientNote": [
                946
            ],
            "staffNote": [
                946
            ],
            "cancelledBy": [
                99
            ],
            "cancellationReason": [
                946
            ],
            "documents": [
                100
            ],
            "createdAt": [
                976
            ],
            "modifiedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentActor": {},
        "AppointmentDocument": {
            "type": [
                102
            ],
            "documentId": [
                445
            ],
            "number": [
                946
            ],
            "saleId": [
                946
            ],
            "itemIds": [
                946
            ],
            "invoice": [
                619
            ],
            "statement": [
                931
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentDocumentFilter": {
            "type": [
                102
            ],
            "ids": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentDocumentType": {},
        "AppointmentEdge": {
            "cursor": [
                946
            ],
            "node": [
                98
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentFilter": {
            "statuses": [
                107
            ],
            "types": [
                108
            ],
            "siteId": [
                946
            ],
            "clientUserId": [
                946
            ],
            "startFrom": [
                976
            ],
            "startTo": [
                976
            ],
            "document": [
                101
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentOrder": {},
        "AppointmentSettings": {
            "enabled": [
                183
            ],
            "recipientEmails": [
                946
            ],
            "minLeadHours": [
                461
            ],
            "maxDaysAhead": [
                461
            ],
            "maxActivePerClient": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AppointmentStatus": {},
        "AppointmentType": {},
        "AppointmentsConnection": {
            "edges": [
                103
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "Appraisal": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "accountId": [
                946
            ],
            "appraisalNumber": [
                461
            ],
            "name": [
                946
            ],
            "notes": [
                946
            ],
            "type": [
                129
            ],
            "attributionChannel": [
                147
            ],
            "itemCount": [
                461
            ],
            "clients": [
                112
            ],
            "staff": [
                128
            ],
            "items": [
                524,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "appraisalItems": [
                125,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ],
                    "consigned": [
                        183
                    ]
                }
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "createdByUserId": [
                946
            ],
            "modifiedByUserId": [
                946
            ],
            "consignments": [
                265
            ],
            "valuationDate": [
                946
            ],
            "dateOfDeath": [
                946
            ],
            "instructedBy": [
                119
            ],
            "reference": [
                946
            ],
            "valuer": [
                128
            ],
            "documentSettings": [
                116
            ],
            "documents": [
                114
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalBanner": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "appraisalNumber": [
                461
            ],
            "name": [
                946
            ],
            "type": [
                129
            ],
            "mainClientId": [
                946
            ],
            "mainClientName": [
                946
            ],
            "clientNumber": [
                461
            ],
            "leadStaffId": [
                946
            ],
            "leadStaffName": [
                946
            ],
            "attributionChannelId": [
                946
            ],
            "itemCount": [
                461
            ],
            "createdTimestamp": [
                461
            ],
            "modifiedTimestamp": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalClient": {
            "userId": [
                946
            ],
            "isMain": [
                183
            ],
            "accountId": [
                946
            ],
            "user": [
                1050
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalConsignmentTargetInput": {
            "newConsignment": [
                558
            ],
            "consignmentId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalDocument": {
            "id": [
                445
            ],
            "revision": [
                461
            ],
            "type": [
                129
            ],
            "templateVersion": [
                461
            ],
            "filename": [
                946
            ],
            "generatedAt": [
                976
            ],
            "generatedBy": [
                946
            ],
            "download": [
                397
            ],
            "outdated": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalDocumentGroupBy": {},
        "AppraisalDocumentSettings": {
            "groupBy": [
                115
            ],
            "sortBy": [
                117
            ],
            "sectionTotals": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalDocumentSortBy": {},
        "AppraisalDocumentTemplate": {
            "id": [
                445
            ],
            "type": [
                129
            ],
            "version": [
                461
            ],
            "title": [
                946
            ],
            "intro": [
                946
            ],
            "preInventory": [
                946
            ],
            "summary": [
                946
            ],
            "valuerStatement": [
                946
            ],
            "terms": [
                946
            ],
            "createdAt": [
                976
            ],
            "createdBy": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalInstructedBy": {
            "name": [
                946
            ],
            "company": [
                946
            ],
            "addressLines": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalInstructedByInput": {
            "name": [
                946
            ],
            "company": [
                946
            ],
            "addressLines": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItem": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "appraisalId": [
                946
            ],
            "item": [
                469
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "description": [
                946
            ],
            "schemaId": [
                445
            ],
            "attributes": [
                527
            ],
            "creators": [
                353
            ],
            "frozen": [
                183
            ],
            "frozenAt": [
                946
            ],
            "lineNumber": [
                461
            ],
            "valuation": [
                123
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItemRefInput": {
            "appraisalId": [
                946
            ],
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItemValuation": {
            "low": [
                461
            ],
            "high": [
                461
            ],
            "currency": [
                946
            ],
            "basis": [
                130
            ],
            "room": [
                946
            ],
            "sortPosition": [
                461
            ],
            "noCommercialValue": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItemValueInput": {
            "low": [
                461
            ],
            "high": [
                461
            ],
            "currency": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItemsConnection": {
            "edges": [
                126
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalItemsEdge": {
            "cursor": [
                946
            ],
            "node": [
                121
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalLine": {
            "appraisalId": [
                445
            ],
            "appraisal": [
                110
            ],
            "lineNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalStaff": {
            "userId": [
                946
            ],
            "isLead": [
                183
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalType": {},
        "AppraisalValueBasis": {},
        "AppraisalsConnection": {
            "edges": [
                132
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "AppraisalsEdge": {
            "cursor": [
                946
            ],
            "node": [
                110
            ],
            "__typename": [
                946
            ]
        },
        "ArrBand": {
            "id": [
                445
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "rateBps": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ArrBandInput": {
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "rateBps": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ArrSettings": {
            "currency": [
                358
            ],
            "enabled": [
                183
            ],
            "thresholdAmount": [
                461
            ],
            "capAmount": [
                461
            ],
            "bands": [
                133
            ],
            "accountCode": [
                3
            ],
            "__typename": [
                946
            ]
        },
        "Asset": {
            "id": [
                946
            ],
            "url": [
                946
            ],
            "externalId": [
                946
            ],
            "on_Document": [
                392
            ],
            "on_Image": [
                451
            ],
            "on_Video": [
                1090
            ],
            "__typename": [
                946
            ]
        },
        "AssetConnection": {
            "edges": [
                138
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "AssetEdge": {
            "node": [
                136
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AssetUploadUrl": {
            "assetId": [
                946
            ],
            "uploadUrl": [
                946
            ],
            "assetUrl": [
                946
            ],
            "headers": [
                443
            ],
            "__typename": [
                946
            ]
        },
        "AssignDisplayNumbersInput": {
            "saleId": [
                946
            ],
            "startFrom": [
                461
            ],
            "itemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "AssignPhoneClerkInput": {
            "saleId": [
                946
            ],
            "assignmentId": [
                445
            ],
            "lineNumber": [
                461
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AssociateUserToAccountInput": {
            "userId": [
                946
            ],
            "email": [
                946
            ],
            "role": [
                361
            ],
            "__typename": [
                946
            ]
        },
        "AtgAggregatorIntegration": {
            "platform": [
                70
            ],
            "created": [
                946
            ],
            "verifiedAt": [
                946
            ],
            "credentialType": [
                50
            ],
            "username": [
                946
            ],
            "clientId": [
                946
            ],
            "platformCode": [
                946
            ],
            "defaultCategoryName": [
                946
            ],
            "incrementSetId": [
                946
            ],
            "timedListingType": [
                946
            ],
            "liveListingType": [
                946
            ],
            "defaultCountryCode": [
                946
            ],
            "defaultTimezone": [
                946
            ],
            "sendReserve": [
                183
            ],
            "vatRate": [
                425
            ],
            "buyersPremiumVatRate": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "AttachSaleRegistrationPoliciesInput": {
            "saleId": [
                946
            ],
            "policyIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AttributeSuggestion": {
            "key": [
                946
            ],
            "value": [
                527
            ],
            "label": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AttributesSuggestion": {
            "values": [
                145
            ],
            "__typename": [
                946
            ]
        },
        "AttributionChannel": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "selfServiceOnly": [
                183
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AttributionSource": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "public": [
                183
            ],
            "channelIds": [
                946
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AuctionNotice": {
            "kind": [
                150
            ],
            "itemId": [
                445
            ],
            "itemNumber": [
                461
            ],
            "amendment": [
                735
            ],
            "saleItem": [
                734
            ],
            "__typename": [
                946
            ]
        },
        "AuctionNoticeKind": {},
        "AuctionNotices": {
            "sale": [
                721
            ],
            "generatedAt": [
                946
            ],
            "notices": [
                149
            ],
            "__typename": [
                946
            ]
        },
        "AuctionSymbol": {
            "type": [
                154
            ],
            "glyph": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AuctionSymbolInput": {
            "type": [
                154
            ],
            "glyph": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "AuctionSymbolType": {},
        "Author": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BankAccount": {
            "on_UkBankAccount": [
                985
            ],
            "on_IbanBankAccount": [
                446
            ],
            "__typename": [
                946
            ]
        },
        "BankAccountInput": {
            "uk": [
                986
            ],
            "iban": [
                447
            ],
            "__typename": [
                946
            ]
        },
        "BankDetails": {
            "accountName": [
                946
            ],
            "account": [
                156
            ],
            "country": [
                946
            ],
            "accountNumber": [
                946
            ],
            "sortCode": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BankDetailsInput": {
            "accountName": [
                946
            ],
            "account": [
                157
            ],
            "accountNumber": [
                946
            ],
            "sortCode": [
                946
            ],
            "country": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BastaLiveStream": {
            "optionAvailable": [
                183
            ],
            "publicUrl": [
                946
            ],
            "ingestUrl": [
                946
            ],
            "channelId": [
                946
            ],
            "streamKey": [
                946
            ],
            "isLive": [
                183
            ],
            "currentViewers": [
                461
            ],
            "streamChannel": [
                945
            ],
            "__typename": [
                946
            ]
        },
        "Bid": {
            "bidId": [
                946
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "sale": [
                721
            ],
            "saleItem": [
                734
            ],
            "amount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "userId": [
                946
            ],
            "user": [
                1061
            ],
            "date": [
                946
            ],
            "bidStatus": [
                175
            ],
            "bidSequenceNumber": [
                461
            ],
            "bidderIdentifier": [
                946
            ],
            "paddle": [
                606
            ],
            "reactiveBid": [
                183
            ],
            "bidOrigin": [
                167
            ],
            "userProfile": [
                1061
            ],
            "registrationId": [
                946
            ],
            "registration": [
                761
            ],
            "__typename": [
                946
            ]
        },
        "BidErrorCode": {},
        "BidIncrementTable": {
            "rules": [
                676
            ],
            "__typename": [
                946
            ]
        },
        "BidIncrementTableInput": {
            "rules": [
                677
            ],
            "__typename": [
                946
            ]
        },
        "BidOnBehalfInput": {
            "userId": [
                946
            ],
            "amount": [
                461
            ],
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "type": [
                176
            ],
            "bidOrigin": [
                168
            ],
            "registrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BidOrderByField": {},
        "BidOrigin": {
            "on_OnlineBidOrigin": [
                591
            ],
            "on_PaddleBidOrigin": [
                607
            ],
            "on_PhoneBidOrigin": [
                625
            ],
            "on_Aggregator": [
                49
            ],
            "__typename": [
                946
            ]
        },
        "BidOriginInput": {
            "type": [
                169
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BidOriginType": {},
        "BidPlaced": {
            "on_BidPlacedSuccess": [
                172
            ],
            "on_BidPlacedError": [
                171
            ],
            "__typename": [
                946
            ]
        },
        "BidPlacedError": {
            "error": [
                946
            ],
            "errorCode": [
                162
            ],
            "__typename": [
                946
            ]
        },
        "BidPlacedSuccess": {
            "bidId": [
                946
            ],
            "amount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "date": [
                946
            ],
            "bidStatus": [
                175
            ],
            "bidType": [
                176
            ],
            "__typename": [
                946
            ]
        },
        "BidRestrictions": {
            "acceptedRegistrationRequired": [
                183
            ],
            "phoneRegistrationOpen": [
                183
            ],
            "phoneRegistrationCutoffHours": [
                461
            ],
            "phoneRegistrationClosesAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "BidRestrictionsInput": {
            "acceptedRegistrationRequired": [
                183
            ],
            "phoneRegistrationOpen": [
                183
            ],
            "phoneRegistrationCutoffHours": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "BidStatus": {},
        "BidType": {},
        "BidderToken": {
            "token": [
                946
            ],
            "expiration": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BidderTokenInput": {
            "metadata": [
                977
            ],
            "__typename": [
                946
            ]
        },
        "BidsConnection": {
            "edges": [
                180
            ],
            "pageInfo": [
                609
            ],
            "totalRecordsIsLowerBound": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "BidsEdge": {
            "cursor": [
                946
            ],
            "node": [
                161
            ],
            "__typename": [
                946
            ]
        },
        "BidsFilter": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "saleCode": [
                946
            ],
            "placedAfter": [
                946
            ],
            "placedBefore": [
                946
            ],
            "saleDateAfter": [
                946
            ],
            "saleDateBefore": [
                946
            ],
            "minAmount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "bidOrigins": [
                169
            ],
            "itemQuery": [
                946
            ],
            "itemNumber": [
                461
            ],
            "itemTypes": [
                946
            ],
            "creators": [
                946
            ],
            "clientQuery": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BlockUserInput": {
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Boolean": {},
        "BuyItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "buyerUserId": [
                946
            ],
            "expectedPrice": [
                461
            ],
            "currency": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremium": {
            "id": [
                445
            ],
            "externalId": [
                946
            ],
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "calculationType": [
                189
            ],
            "status": [
                195
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                186
            ],
            "appliesAt": [
                194
            ],
            "accountCode": [
                3
            ],
            "taxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumBand": {
            "id": [
                445
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                188
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumBandInput": {
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                188
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumBandType": {},
        "BuyerPremiumCalculationType": {},
        "BuyerPremiumConnection": {
            "edges": [
                191
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumEdge": {
            "node": [
                185
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumOptions": {
            "currency": [
                358
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumScopeInput": {
            "type": [
                196
            ],
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "BuyerPremiumScopeType": {},
        "BuyerPremiumStatus": {},
        "BuyerPremiumWriteScopeType": {},
        "CampaignReportDataPoint": {
            "campaignId": [
                445
            ],
            "eventTypeId": [
                445
            ],
            "eventType": [
                43
            ],
            "period": [
                946
            ],
            "eventCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "CancelAppointmentInput": {
            "appointmentId": [
                445
            ],
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CancelLatestBidOnItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "sequenceNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "CancelPaymentOrderInput": {
            "orderId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CanceledLatestBidOnItem": {
            "removedBids": [
                161
            ],
            "__typename": [
                946
            ]
        },
        "Card": {
            "id": [
                946
            ],
            "brand": [
                946
            ],
            "last4": [
                946
            ],
            "expMonth": [
                461
            ],
            "expYear": [
                461
            ],
            "isDefault": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CataloguingWorkflowStatus": {},
        "CataloguingWorkflowSummary": {
            "totalItems": [
                461
            ],
            "awaitingCataloguing": [
                461
            ],
            "catalogued": [
                461
            ],
            "proofed": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "Category": {
            "id": [
                445
            ],
            "accountId": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "parentId": [
                445
            ],
            "parent": [
                205
            ],
            "children": [
                206,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "createdAt": [
                946
            ],
            "updatedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CategoryConnection": {
            "edges": [
                207
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "CategoryEdge": {
            "node": [
                205
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CategoryList": {
            "categories": [
                205
            ],
            "__typename": [
                946
            ]
        },
        "CelEnum": {
            "name": [
                946
            ],
            "description": [
                946
            ],
            "values": [
                210
            ],
            "__typename": [
                946
            ]
        },
        "CelEnumValue": {
            "name": [
                946
            ],
            "number": [
                461
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CelEnvironment": {
            "variables": [
                217
            ],
            "types": [
                215
            ],
            "enums": [
                209
            ],
            "__typename": [
                946
            ]
        },
        "CelField": {
            "name": [
                946
            ],
            "kind": [
                214
            ],
            "typeName": [
                946
            ],
            "isList": [
                183
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CelIssue": {
            "message": [
                946
            ],
            "line": [
                461
            ],
            "column": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "CelKind": {},
        "CelType": {
            "name": [
                946
            ],
            "description": [
                946
            ],
            "fields": [
                212
            ],
            "__typename": [
                946
            ]
        },
        "CelValidationResult": {
            "valid": [
                183
            ],
            "issues": [
                213
            ],
            "__typename": [
                946
            ]
        },
        "CelVariable": {
            "name": [
                946
            ],
            "kind": [
                214
            ],
            "typeName": [
                946
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ChangeItemTypeFailure": {
            "itemId": [
                445
            ],
            "reason": [
                219
            ],
            "__typename": [
                946
            ]
        },
        "ChangeItemTypeFailureReason": {},
        "ChangeItemTypesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "failures": [
                218
            ],
            "__typename": [
                946
            ]
        },
        "Charge": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "basedOn": [
                225
            ],
            "frequency": [
                229
            ],
            "outcomes": [
                231
            ],
            "calculationType": [
                226
            ],
            "status": [
                234
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                222
            ],
            "appliesAt": [
                233
            ],
            "accountCode": [
                3
            ],
            "taxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "ChargeBand": {
            "id": [
                445
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                224
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ChargeBandInput": {
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                224
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ChargeBandType": {},
        "ChargeBasedOn": {},
        "ChargeCalculationType": {},
        "ChargeConnection": {
            "edges": [
                228
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ChargeEdge": {
            "node": [
                221
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ChargeFrequency": {},
        "ChargeOptions": {
            "currency": [
                358
            ],
            "__typename": [
                946
            ]
        },
        "ChargeOutcome": {},
        "ChargeScopeInput": {
            "type": [
                233
            ],
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ChargeScopeType": {},
        "ChargeStatus": {},
        "ClearItemShippingProfilesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ClearItemSiteLocationsPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ClearItemStaffLeadsPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ClearItemsAppraisalInput": {
            "appraisalId": [
                946
            ],
            "itemIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ClearItemsAppraisalPayload": {
            "appraisal": [
                110
            ],
            "count": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ClearUsersClientLeadPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ClientNumberSettings": {
            "nextClientNumber": [
                461
            ],
            "highestAssignedClientNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ClientPermission": {},
        "ClientRelationship": {
            "id": [
                445
            ],
            "type": [
                244
            ],
            "reason": [
                946
            ],
            "client": [
                1050
            ],
            "relatedClient": [
                1050
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "createdBy": [
                155
            ],
            "modifiedBy": [
                155
            ],
            "__typename": [
                946
            ]
        },
        "ClientRelationshipType": {},
        "CloseSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ClosingMethod": {},
        "ConditionReport": {
            "text": [
                527
            ],
            "images": [
                451
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportContactInput": {
            "name": [
                946
            ],
            "email": [
                946
            ],
            "phone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportReplyMethod": {},
        "ConditionReportRequest": {
            "id": [
                445
            ],
            "reference": [
                946
            ],
            "status": [
                260
            ],
            "contact": [
                253
            ],
            "clientUserId": [
                946
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "saleItem": [
                734
            ],
            "assignee": [
                251
            ],
            "messages": [
                257
            ],
            "conditionReport": [
                247
            ],
            "createdAt": [
                946
            ],
            "modifiedAt": [
                946
            ],
            "lotRequesterCount": [
                461
            ],
            "replies": [
                258
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestAssignee": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestChannel": {},
        "ConditionReportRequestContact": {
            "name": [
                946
            ],
            "email": [
                946
            ],
            "phone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestEdge": {
            "cursor": [
                946
            ],
            "node": [
                250
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestFilter": {
            "statuses": [
                260
            ],
            "assigneeUserId": [
                946
            ],
            "unassigned": [
                183
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestManualChannel": {},
        "ConditionReportRequestMessage": {
            "id": [
                445
            ],
            "reference": [
                946
            ],
            "channel": [
                252
            ],
            "message": [
                946
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestReply": {
            "method": [
                249
            ],
            "repliedBy": [
                259
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestStaffMember": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestStatus": {},
        "ConditionReportRequesterInput": {
            "clientUserId": [
                445
            ],
            "contact": [
                248
            ],
            "__typename": [
                946
            ]
        },
        "ConditionReportRequestsConnection": {
            "edges": [
                254
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ConfirmAppointmentInput": {
            "appointmentId": [
                445
            ],
            "scheduledStart": [
                976
            ],
            "scheduledEnd": [
                976
            ],
            "staffNote": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConnectShopifyToAccountInput": {
            "shopId": [
                946
            ],
            "token": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Consignment": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "accountId": [
                946
            ],
            "shortId": [
                946
            ],
            "consignmentNumber": [
                461
            ],
            "consignorUserId": [
                946
            ],
            "consignor": [
                1050
            ],
            "consignors": [
                283
            ],
            "staff": [
                279
            ],
            "name": [
                946
            ],
            "description": [
                946
            ],
            "externalId": [
                946
            ],
            "feeRules": [
                274
            ],
            "reportSeparately": [
                183
            ],
            "holdStatementsOnCreate": [
                183
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "createdByUserId": [
                946
            ],
            "modifiedByUserId": [
                946
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "contracts": [
                267
            ],
            "currentContract": [
                267
            ],
            "signedContract": [
                267
            ],
            "contractState": [
                270
            ],
            "contractNeedsResigning": [
                183
            ],
            "contractOutdated": [
                183
            ],
            "appraisals": [
                110
            ],
            "originAppraisal": [
                110
            ],
            "transport": [
                280
            ],
            "propertyReceipts": [
                666
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentBanner": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "shortId": [
                946
            ],
            "consignmentNumber": [
                461
            ],
            "name": [
                946
            ],
            "mainConsignorId": [
                946
            ],
            "mainConsignorName": [
                946
            ],
            "leadStaffId": [
                946
            ],
            "leadStaffName": [
                946
            ],
            "externalId": [
                946
            ],
            "createdTimestamp": [
                461
            ],
            "clientNumber": [
                461
            ],
            "signatureStatus": [
                278
            ],
            "itemCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentContract": {
            "id": [
                445
            ],
            "consignmentId": [
                946
            ],
            "revision": [
                461
            ],
            "status": [
                271
            ],
            "filename": [
                946
            ],
            "sha256": [
                946
            ],
            "templateVersion": [
                461
            ],
            "currency": [
                946
            ],
            "generatedAt": [
                976
            ],
            "generatedBy": [
                946
            ],
            "sentAt": [
                976
            ],
            "sentBy": [
                946
            ],
            "signedAt": [
                976
            ],
            "signatureRecordedAt": [
                976
            ],
            "signatureRecordedBy": [
                946
            ],
            "signatureNote": [
                946
            ],
            "download": [
                397
            ],
            "signingRequest": [
                268
            ],
            "signedDownload": [
                397
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentContractSigningRequest": {
            "id": [
                445
            ],
            "status": [
                269
            ],
            "recipientEmail": [
                946
            ],
            "createdAt": [
                976
            ],
            "createdBy": [
                946
            ],
            "expiresAt": [
                976
            ],
            "completedAt": [
                976
            ],
            "cancelledAt": [
                976
            ],
            "signerName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentContractSigningRequestStatus": {},
        "ConsignmentContractState": {},
        "ConsignmentContractStatus": {},
        "ConsignmentContractTemplate": {
            "id": [
                445
            ],
            "version": [
                461
            ],
            "title": [
                946
            ],
            "body": [
                946
            ],
            "createdAt": [
                976
            ],
            "createdBy": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentFeeCalculationType": {},
        "ConsignmentFeeRule": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                276
            ],
            "value": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "calculationType": [
                273
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentFeeRuleInput": {
            "name": [
                946
            ],
            "type": [
                276
            ],
            "value": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "calculationType": [
                273
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentFeeType": {},
        "ConsignmentLine": {
            "consignmentId": [
                445
            ],
            "consignment": [
                265
            ],
            "lineNumber": [
                461
            ],
            "item": [
                469
            ],
            "consignedFrom": [
                127
            ],
            "created": [
                946
            ],
            "removed": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentSignatureStatus": {},
        "ConsignmentStaff": {
            "userId": [
                946
            ],
            "isLead": [
                183
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentTransport": {
            "coordinator": [
                980
            ],
            "expectedDate": [
                946
            ],
            "courier": [
                298
            ],
            "receivingSite": [
                918
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentsConnection": {
            "edges": [
                282
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ConsignmentsEdge": {
            "cursor": [
                946
            ],
            "node": [
                265
            ],
            "__typename": [
                946
            ]
        },
        "Consignor": {
            "userId": [
                946
            ],
            "isMain": [
                183
            ],
            "accountId": [
                946
            ],
            "user": [
                1050
            ],
            "__typename": [
                946
            ]
        },
        "ContentDiff": {
            "targetKind": [
                287
            ],
            "saleId": [
                445
            ],
            "saleItemId": [
                445
            ],
            "variantId": [
                445
            ],
            "itemSchemaId": [
                445
            ],
            "targetSchemaId": [
                445
            ],
            "schemaIdMatches": [
                183
            ],
            "inSync": [
                183
            ],
            "entries": [
                285
            ],
            "removableKeys": [
                946
            ],
            "creators": [
                437
            ],
            "categories": [
                437
            ],
            "tags": [
                437
            ],
            "images": [
                437
            ],
            "templates": [
                973
            ],
            "conditionReportChanged": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "ContentDiffEntry": {
            "key": [
                946
            ],
            "status": [
                286
            ],
            "itemValue": [
                527
            ],
            "targetValue": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "ContentDiffStatus": {},
        "ContentDiffTargetKind": {},
        "ContentIssue": {
            "severity": [
                467
            ],
            "field": [
                955
            ],
            "key": [
                946
            ],
            "message": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ContentSuggestion": {
            "field": [
                955
            ],
            "value": [
                957
            ],
            "reasoning": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ContentSuggestions": {
            "suggestions": [
                289
            ],
            "imageCount": [
                461
            ],
            "templatedFields": [
                955
            ],
            "__typename": [
                946
            ]
        },
        "ContentSyncDirection": {},
        "ContinueOnboardPaymentAccountInput": {
            "returnUrl": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ContractPlaceholder": {
            "name": [
                946
            ],
            "description": [
                946
            ],
            "block": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Country": {},
        "CountryInfo": {
            "code": [
                294
            ],
            "name": [
                946
            ],
            "enabled": [
                183
            ],
            "amlRiskClass": [
                84
            ],
            "isHomeCountry": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CountryInfoConnection": {
            "edges": [
                297
            ],
            "__typename": [
                946
            ]
        },
        "CountryInfoEdge": {
            "node": [
                295
            ],
            "__typename": [
                946
            ]
        },
        "Courier": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateAccountCodeInput": {
            "code": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateAccountFeeInput": {
            "name": [
                946
            ],
            "type": [
                5
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "CreateAccountInput": {
            "name": [
                946
            ],
            "email": [
                946
            ],
            "handle": [
                946
            ],
            "description": [
                946
            ],
            "links": [
                535
            ],
            "__typename": [
                946
            ]
        },
        "CreateAffiliateInput": {
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "email": [
                946
            ],
            "token": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateAggregatorFeeInput": {
            "aggregatorId": [
                445
            ],
            "currency": [
                358
            ],
            "label": [
                946
            ],
            "calculationType": [
                53
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "vatExemptFollowsBuyer": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateAppraisalDocumentTemplateVersionInput": {
            "type": [
                129
            ],
            "title": [
                946
            ],
            "intro": [
                946
            ],
            "preInventory": [
                946
            ],
            "summary": [
                946
            ],
            "valuerStatement": [
                946
            ],
            "terms": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateAppraisalInput": {
            "clientUserIds": [
                946
            ],
            "staffUserIds": [
                946
            ],
            "name": [
                946
            ],
            "notes": [
                946
            ],
            "type": [
                129
            ],
            "attributionChannelId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateAssetUploadUrlInput": {
            "contentType": [
                946
            ],
            "filename": [
                946
            ],
            "externalId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateAtgAggregatorIntegrationInput": {
            "credentials": [
                51
            ],
            "platformCode": [
                946
            ],
            "defaultCategoryName": [
                946
            ],
            "incrementSetId": [
                946
            ],
            "timedListingType": [
                946
            ],
            "liveListingType": [
                946
            ],
            "defaultCountryCode": [
                946
            ],
            "defaultTimezone": [
                946
            ],
            "sendReserve": [
                183
            ],
            "vatRate": [
                425
            ],
            "buyersPremiumVatRate": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "CreateAttributionChannelInput": {
            "name": [
                946
            ],
            "selfServiceOnly": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateAttributionSourceInput": {
            "name": [
                946
            ],
            "public": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateBuyerPremiumInput": {
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "calculationType": [
                189
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "externalId": [
                946
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateCategoryInput": {
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "parentId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateChargeInput": {
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "basedOn": [
                225
            ],
            "frequency": [
                229
            ],
            "outcomes": [
                231
            ],
            "calculationType": [
                226
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateClientFromAggregatorWinnerInput": {
            "saleId": [
                445
            ],
            "platform": [
                70
            ],
            "platformBidderId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateClientRelationshipInput": {
            "userId": [
                445
            ],
            "relatedUserId": [
                445
            ],
            "type": [
                244
            ],
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateConditionReportRequestInput": {
            "requestId": [
                445
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "requester": [
                261
            ],
            "channel": [
                256
            ],
            "message": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateConditionReportRequestPayload": {
            "request": [
                250
            ],
            "created": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateConsignmentContractTemplateVersionInput": {
            "title": [
                946
            ],
            "body": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateConsignmentInput": {
            "consignorUserId": [
                946
            ],
            "idType": [
                1058
            ],
            "name": [
                946
            ],
            "description": [
                946
            ],
            "externalId": [
                946
            ],
            "feeRules": [
                275
            ],
            "consignorUserIds": [
                946
            ],
            "consignmentStaffUserIds": [
                946
            ],
            "reportSeparately": [
                183
            ],
            "holdStatementsOnCreate": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateCreatorInput": {
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "parentId": [
                445
            ],
            "type": [
                357
            ],
            "arr": [
                183
            ],
            "yearFrom": [
                946
            ],
            "yearTo": [
                946
            ],
            "nationality": [
                946
            ],
            "biography": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateDutchItemForSaleInput": {
            "saleId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "availableUnits": [
                461
            ],
            "openTime": [
                946
            ],
            "closingTime": [
                946
            ],
            "schedule": [
                413
            ],
            "config": [
                403
            ],
            "__typename": [
                946
            ]
        },
        "CreateDutchSaleInput": {
            "dates": [
                726
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateInvoiceInput": {
            "orderId": [
                445
            ],
            "externalID": [
                946
            ],
            "url": [
                946
            ],
            "dueDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateItemImage": {
            "itemId": [
                946
            ],
            "url": [
                946
            ],
            "order": [
                461
            ],
            "imageId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateItemInput": {
            "title": [
                946
            ],
            "description": [
                946
            ],
            "price": [
                500
            ],
            "externalId": [
                946
            ],
            "consignmentId": [
                946
            ],
            "appraisalId": [
                946
            ],
            "siteId": [
                946
            ],
            "locationId": [
                946
            ],
            "metadata": [
                487
            ],
            "tags": [
                946
            ],
            "specifications": [
                514
            ],
            "valuationAmount": [
                461
            ],
            "valuationCurrency": [
                946
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "location": [
                946
            ],
            "status": [
                480
            ],
            "staffLeadUserId": [
                946
            ],
            "citesLicenceNumber": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateItemNoteInput": {
            "itemId": [
                946
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateItemRequirementInput": {
            "name": [
                946
            ],
            "purpose": [
                504
            ],
            "glyph": [
                946
            ],
            "displayText": [
                946
            ],
            "visibility": [
                509
            ],
            "variables": [
                508
            ],
            "__typename": [
                946
            ]
        },
        "CreateItemTypeInput": {
            "name": [
                946
            ],
            "schema": [
                527
            ],
            "parentId": [
                946
            ],
            "namespace": [
                946
            ],
            "slug": [
                946
            ],
            "titleTemplate": [
                946
            ],
            "subTitleTemplate": [
                946
            ],
            "descriptionTemplate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateLocationInput": {
            "siteId": [
                946
            ],
            "parentLocationId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateNoteTypeInput": {
            "name": [
                946
            ],
            "scope": [
                564
            ],
            "__typename": [
                946
            ]
        },
        "CreateOrderInput": {
            "saleId": [
                946
            ],
            "userId": [
                946
            ],
            "title": [
                946
            ],
            "currency": [
                358
            ],
            "billingAddress": [
                545
            ],
            "shippingAddress": [
                545
            ],
            "orderLines": [
                331
            ],
            "__typename": [
                946
            ]
        },
        "CreateOrderLineForOrderInput": {
            "itemId": [
                946
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "fees": [
                335
            ],
            "__typename": [
                946
            ]
        },
        "CreateOrderLineInput": {
            "orderId": [
                445
            ],
            "itemId": [
                946
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "fees": [
                335
            ],
            "__typename": [
                946
            ]
        },
        "CreatePaymentInput": {
            "orderId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreatePaymentOrderInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "userId": [
                946
            ],
            "orderLines": [
                336
            ],
            "currency": [
                358
            ],
            "billingAddress": [
                545
            ],
            "shippingAddress": [
                545
            ],
            "__typename": [
                946
            ]
        },
        "CreatePaymentOrderLineFeeInput": {
            "description": [
                946
            ],
            "amount": [
                461
            ],
            "buyerPremiumId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreatePaymentOrderLineInput": {
            "itemId": [
                946
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "orderLineType": [
                598
            ],
            "fees": [
                335
            ],
            "__typename": [
                946
            ]
        },
        "CreatePropertyReceiptTemplateVersionInput": {
            "title": [
                946
            ],
            "body": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleFeeInput": {
            "saleId": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                423
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleInput": {
            "dates": [
                726
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "currency": [
                946
            ],
            "bidIncrementTable": [
                164
            ],
            "closingMethod": [
                246
            ],
            "closingTimeCountdown": [
                461
            ],
            "saleItemClosingSchedule": [
                737
            ],
            "reserveAutoBidMethod": [
                710
            ],
            "themeType": [
                461
            ],
            "hidden": [
                183
            ],
            "type": [
                794
            ],
            "isTestSale": [
                183
            ],
            "printedCatalogue": [
                183
            ],
            "bidRestrictions": [
                174
            ],
            "externalId": [
                946
            ],
            "location": [
                946
            ],
            "slug": [
                946
            ],
            "metafields": [
                554
            ],
            "saleGenreId": [
                445
            ],
            "siteId": [
                445
            ],
            "viewingTimes": [
                946
            ],
            "buyersNotes": [
                946
            ],
            "feesApplyInfo": [
                946
            ],
            "saleContactUserId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleItemFeeInput": {
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                423
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleItemRegistrationInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "userId": [
                946
            ],
            "type": [
                769
            ],
            "identifier": [
                946
            ],
            "status": [
                768
            ],
            "preferredPhoneNumberId": [
                445
            ],
            "alternativePhoneNumberIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleRegistrationInput": {
            "saleId": [
                946
            ],
            "userId": [
                946
            ],
            "type": [
                769
            ],
            "identifier": [
                946
            ],
            "status": [
                768
            ],
            "preferredPhoneNumberId": [
                445
            ],
            "alternativePhoneNumberIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateSaleRegistrationPolicyInput": {
            "code": [
                946
            ],
            "description": [
                946
            ],
            "rule": [
                946
            ],
            "isDefault": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreateSendGridNotificationIntegrationInput": {
            "apiKey": [
                946
            ],
            "fromEmail": [
                946
            ],
            "fromName": [
                946
            ],
            "replyToEmail": [
                946
            ],
            "accountNotificationEmail": [
                946
            ],
            "timezone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateShippingProfileInput": {
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "defaultWeightGrams": [
                461
            ],
            "maxWeightGrams": [
                461
            ],
            "maxValue": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "CreateShippingZoneInput": {
            "name": [
                946
            ],
            "countries": [
                294
            ],
            "__typename": [
                946
            ]
        },
        "CreateSiteInput": {
            "name": [
                946
            ],
            "addressLine1": [
                946
            ],
            "addressLine2": [
                946
            ],
            "addressCity": [
                946
            ],
            "addressPostalCode": [
                946
            ],
            "addressCountryIso": [
                946
            ],
            "addressState": [
                946
            ],
            "phone": [
                946
            ],
            "email": [
                946
            ],
            "openingHours": [
                946
            ],
            "collectionInstructions": [
                946
            ],
            "appointmentRequired": [
                183
            ],
            "timezone": [
                946
            ],
            "bookingHours": [
                920
            ],
            "__typename": [
                946
            ]
        },
        "CreateStaffProfileInput": {
            "name": [
                946
            ],
            "attributes": [
                527
            ],
            "departmentIds": [
                445
            ],
            "itemTypeIds": [
                445
            ],
            "dashboardUserId": [
                946
            ],
            "public": [
                183
            ],
            "isPhoneClerk": [
                183
            ],
            "phoneClerkNotes": [
                946
            ],
            "biography": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateStreamChannelInput": {
            "name": [
                946
            ],
            "location": [
                946
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateTaxCodeInput": {
            "name": [
                946
            ],
            "application": [
                965
            ],
            "rateBps": [
                461
            ],
            "effectiveFrom": [
                946
            ],
            "effectiveTo": [
                946
            ],
            "accountCodeId": [
                445
            ],
            "replacesTaxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "CreateTwilioNotificationIntegrationInput": {
            "accountSid": [
                946
            ],
            "authToken": [
                946
            ],
            "messagingServiceSid": [
                946
            ],
            "timezone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreateUploadUrlInput": {
            "imageTypes": [
                456
            ],
            "contentType": [
                946
            ],
            "order": [
                461
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "externalId": [
                946
            ],
            "marketplaceEntityId": [
                946
            ],
            "staffProfileId": [
                946
            ],
            "kind": [
                454
            ],
            "private": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Creator": {
            "id": [
                445
            ],
            "accountId": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "parentId": [
                445
            ],
            "parent": [
                353
            ],
            "children": [
                353
            ],
            "type": [
                357
            ],
            "arr": [
                183
            ],
            "yearFrom": [
                946
            ],
            "yearTo": [
                946
            ],
            "nationality": [
                946
            ],
            "biography": [
                946
            ],
            "createdAt": [
                946
            ],
            "updatedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreatorConnection": {
            "creators": [
                353
            ],
            "hasNextPage": [
                183
            ],
            "endCursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "CreatorList": {
            "creators": [
                353
            ],
            "__typename": [
                946
            ]
        },
        "CreatorSettings": {
            "allowNested": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "CreatorType": {},
        "Currency": {},
        "CurrentUser": {
            "userId": [
                946
            ],
            "roles": [
                361
            ],
            "permissions": [
                623
            ],
            "__typename": [
                946
            ]
        },
        "DashboardMember": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "roles": [
                362
            ],
            "staffProfile": [
                925
            ],
            "__typename": [
                946
            ]
        },
        "DashboardUserRole": {},
        "DashboardUserRoleAssignment": {
            "role": [
                361
            ],
            "assignedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteAccountFeeInput": {
            "id": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteActionHookSubscriptionInput": {
            "id": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteAggregatorFeeAtScopeInput": {
            "aggregatorFeeId": [
                445
            ],
            "scope": [
                56
            ],
            "__typename": [
                946
            ]
        },
        "DeleteBuyerPremiumAtScopeInput": {
            "buyerPremiumId": [
                445
            ],
            "scope": [
                193
            ],
            "__typename": [
                946
            ]
        },
        "DeleteChargeAtScopeInput": {
            "chargeId": [
                445
            ],
            "scope": [
                232
            ],
            "__typename": [
                946
            ]
        },
        "DeleteImageInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "imageId": [
                946
            ],
            "imageTypes": [
                456
            ],
            "staffProfileId": [
                946
            ],
            "kind": [
                454
            ],
            "__typename": [
                946
            ]
        },
        "DeleteItemImageInput": {
            "itemId": [
                946
            ],
            "imageId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteItemInput": {
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteLiveStreamFromSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteMetafieldInput": {
            "entityType": [
                553
            ],
            "entityId": [
                946
            ],
            "key": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteOrderLineInput": {
            "orderId": [
                445
            ],
            "orderLineId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeletePaymentOrderInput": {
            "orderId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSaleFeeInput": {
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSaleInput": {
            "saleId": [
                946
            ],
            "confirmationSaleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSaleItemFeeInput": {
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSaleItemRegistrationInput": {
            "itemRegistrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSalePayload": {
            "saleId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteSaleRegistrationInput": {
            "registrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteTaxCodesInput": {
            "itemTypeIds": [
                445
            ],
            "itemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "DeleteUserAddressInput": {
            "userId": [
                946
            ],
            "idType": [
                1058
            ],
            "addressId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DeleteUserPhoneInput": {
            "userId": [
                946
            ],
            "idType": [
                1058
            ],
            "phoneId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Department": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DepartmentConnection": {
            "edges": [
                386
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "DepartmentEdge": {
            "node": [
                384
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DetachSaleRegistrationPoliciesInput": {
            "saleId": [
                946
            ],
            "policyIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DirectSell": {
            "accountId": [
                946
            ],
            "buyerId": [
                946
            ],
            "buyer": [
                1061
            ],
            "amount": [
                461
            ],
            "currency": [
                946
            ],
            "source": [
                389
            ],
            "referenceId": [
                946
            ],
            "timestamp": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DirectSellSource": {},
        "DisassociateUserFromAccountInput": {
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DisplayNumberAssignmentInput": {
            "itemId": [
                445
            ],
            "displayNumber": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Document": {
            "id": [
                946
            ],
            "accountId": [
                946
            ],
            "url": [
                946
            ],
            "contentType": [
                946
            ],
            "size": [
                461
            ],
            "filename": [
                946
            ],
            "externalId": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DocumentBranding": {
            "logoAssetId": [
                946
            ],
            "accentColor": [
                946
            ],
            "secondaryColor": [
                946
            ],
            "hideAccountName": [
                183
            ],
            "company": [
                394
            ],
            "__typename": [
                946
            ]
        },
        "DocumentBrandingCompany": {
            "legalName": [
                946
            ],
            "addressLines": [
                946
            ],
            "registrationLabel": [
                946
            ],
            "registrationNumber": [
                946
            ],
            "taxLabel": [
                946
            ],
            "taxNumber": [
                946
            ],
            "email": [
                946
            ],
            "phone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DocumentBrandingCompanyInput": {
            "legalName": [
                946
            ],
            "addressLines": [
                946
            ],
            "registrationLabel": [
                946
            ],
            "registrationNumber": [
                946
            ],
            "taxLabel": [
                946
            ],
            "taxNumber": [
                946
            ],
            "email": [
                946
            ],
            "phone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DocumentBrandingInput": {
            "logoAssetId": [
                946
            ],
            "accentColor": [
                946
            ],
            "secondaryColor": [
                946
            ],
            "hideAccountName": [
                183
            ],
            "company": [
                395
            ],
            "__typename": [
                946
            ]
        },
        "DocumentDownload": {
            "url": [
                946
            ],
            "expiresAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "DraftItemInput": {
            "itemTypeId": [
                445
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "description": [
                946
            ],
            "tags": [
                946
            ],
            "attributes": [
                527
            ],
            "imageUrls": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DutchBid": {
            "id": [
                445
            ],
            "userId": [
                946
            ],
            "amount": [
                461
            ],
            "quantityRequested": [
                461
            ],
            "quantityAllocated": [
                461
            ],
            "placedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "DutchBidConnection": {
            "edges": [
                401
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "DutchBidEdge": {
            "cursor": [
                946
            ],
            "node": [
                399
            ],
            "__typename": [
                946
            ]
        },
        "DutchItemConfig": {
            "pricingMode": [
                407
            ],
            "maxBidsPerBidder": [
                461
            ],
            "maxUnitsPerBidder": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "DutchItemConfigInput": {
            "pricingMode": [
                407
            ],
            "maxBidsPerBidder": [
                461
            ],
            "maxUnitsPerBidder": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "DutchItemStatus": {},
        "DutchPriceDrop": {
            "at": [
                946
            ],
            "price": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "DutchPriceDropInput": {
            "at": [
                946
            ],
            "price": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "DutchPricingMode": {},
        "DutchSale": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "currency": [
                946
            ],
            "status": [
                793
            ],
            "dates": [
                725
            ],
            "saleFormat": [
                728
            ],
            "images": [
                451
            ],
            "items": [
                410,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "DutchSaleItem": {
            "id": [
                445
            ],
            "saleId": [
                946
            ],
            "status": [
                404
            ],
            "availableUnits": [
                461
            ],
            "openTime": [
                946
            ],
            "endTime": [
                946
            ],
            "schedule": [
                412
            ],
            "config": [
                402
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "images": [
                451
            ],
            "bids": [
                400,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "DutchSaleItemConnection": {
            "edges": [
                411
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "DutchSaleItemEdge": {
            "cursor": [
                946
            ],
            "node": [
                409
            ],
            "__typename": [
                946
            ]
        },
        "DutchSchedule": {
            "startingAmount": [
                461
            ],
            "drops": [
                405
            ],
            "__typename": [
                946
            ]
        },
        "DutchScheduleInput": {
            "startingAmount": [
                461
            ],
            "drops": [
                406
            ],
            "__typename": [
                946
            ]
        },
        "EntityNumberSettings": {
            "nextNumber": [
                461
            ],
            "highestAssignedNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "Estimate": {
            "low": [
                461
            ],
            "high": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ExternalLiveStream": {
            "url": [
                946
            ],
            "type": [
                540
            ],
            "created": [
                946
            ],
            "updated": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "FacetCount": {
            "fieldName": [
                946
            ],
            "counts": [
                419
            ],
            "stats": [
                418
            ],
            "__typename": [
                946
            ]
        },
        "FacetStats": {
            "avg": [
                425
            ],
            "max": [
                425
            ],
            "min": [
                425
            ],
            "sum": [
                425
            ],
            "totalValues": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "FacetValue": {
            "value": [
                946
            ],
            "count": [
                461
            ],
            "highlighted": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "FeeCalculationType": {},
        "FeeRule": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                423
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "source": [
                422
            ],
            "__typename": [
                946
            ]
        },
        "FeeRuleSource": {},
        "FeeRuleType": {},
        "FieldChange": {
            "field": [
                946
            ],
            "oldValue": [
                527
            ],
            "newValue": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "Float": {},
        "GenerateConsignmentContractInput": {
            "consignmentId": [
                946
            ],
            "currency": [
                358
            ],
            "__typename": [
                946
            ]
        },
        "GeneratePostsaleAdvicesInput": {
            "saleId": [
                946
            ],
            "consignorUserIds": [
                946
            ],
            "consignmentId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "GeneratePostsaleAdvicesResult": {
            "advices": [
                645
            ],
            "skipped": [
                654
            ],
            "__typename": [
                946
            ]
        },
        "GeneratePresaleAdvicesInput": {
            "saleId": [
                946
            ],
            "consignorUserIds": [
                946
            ],
            "consignmentId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "GeneratePresaleAdvicesResult": {
            "advices": [
                650
            ],
            "skipped": [
                654
            ],
            "__typename": [
                946
            ]
        },
        "GeneratePropertyReceiptInput": {
            "consignmentId": [
                946
            ],
            "itemIds": [
                946
            ],
            "location": [
                669
            ],
            "__typename": [
                946
            ]
        },
        "GeoLocation": {
            "countryIsoCode": [
                946
            ],
            "countryName": [
                946
            ],
            "cityName": [
                946
            ],
            "latitude": [
                425
            ],
            "longitude": [
                425
            ],
            "timezone": [
                946
            ],
            "found": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "GetItemInput": {
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "GetItemsInput": {
            "userId": [
                946
            ],
            "first": [
                461
            ],
            "after": [
                946
            ],
            "direction": [
                610
            ],
            "itemsFilter": [
                526
            ],
            "__typename": [
                946
            ]
        },
        "GetMetafieldInput": {
            "key": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "GetMetafieldsInput": {
            "keys": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "GroupSyncDiff": {
            "resulting": [
                946
            ],
            "added": [
                946
            ],
            "removed": [
                946
            ],
            "inSync": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "HideItemsFromSaleInput": {
            "saleId": [
                946
            ],
            "includingAndFromItemNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "HighestBidInfo": {
            "bidId": [
                946
            ],
            "itemId": [
                946
            ],
            "currentAmount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "HighlightedSaleItemConnection": {
            "edges": [
                441
            ],
            "__typename": [
                946
            ]
        },
        "HighlightedSaleItemEdge": {
            "node": [
                734
            ],
            "position": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "HoldStatementInput": {
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "HttpHeader": {
            "key": [
                946
            ],
            "value": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "HttpHeaderInput": {
            "key": [
                946
            ],
            "value": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ID": {},
        "IbanBankAccount": {
            "iban": [
                946
            ],
            "bic": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "IbanBankAccountInput": {
            "iban": [
                946
            ],
            "bic": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "IdVerificationState": {},
        "IdentityVerificationProvider": {
            "on_StripeIdentityProviderSettings": [
                950
            ],
            "__typename": [
                946
            ]
        },
        "IdentityVerificationProviderInput": {
            "stripeIdentity": [
                949
            ],
            "__typename": [
                946
            ]
        },
        "Image": {
            "id": [
                946
            ],
            "url": [
                946
            ],
            "order": [
                461
            ],
            "externalId": [
                946
            ],
            "private": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "ImageAssociation": {
            "on_SaleItemImageAssociation": [
                740
            ],
            "on_ItemImageAssociation": [
                479
            ],
            "on_SaleImageAssociation": [
                733
            ],
            "on_AccountImageAssociation": [
                6
            ],
            "__typename": [
                946
            ]
        },
        "ImageIdType": {},
        "ImageKind": {},
        "ImageOrderInput": {
            "imageId": [
                946
            ],
            "order": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ImageType": {},
        "ImageWithAssociations": {
            "image": [
                451
            ],
            "associations": [
                452
            ],
            "__typename": [
                946
            ]
        },
        "ImportAggregatorSaleResultsInput": {
            "saleId": [
                445
            ],
            "platform": [
                70
            ],
            "files": [
                71
            ],
            "__typename": [
                946
            ]
        },
        "InstantNotificationConfiguration": {
            "channel": [
                569
            ],
            "status": [
                571
            ],
            "templates": [
                578
            ],
            "sender": [
                572
            ],
            "replyToEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "InstantNotificationConfigurationInput": {
            "templates": [
                579
            ],
            "sender": [
                573
            ],
            "replyToEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Int": {},
        "InventoryNumberSettings": {
            "nextNumber": [
                461
            ],
            "highestAssignedNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "Invoice": {
            "invoiceId": [
                445
            ],
            "externalID": [
                946
            ],
            "dueDate": [
                946
            ],
            "url": [
                946
            ],
            "revision": [
                461
            ],
            "issuedAt": [
                946
            ],
            "download": [
                397
            ],
            "__typename": [
                946
            ]
        },
        "InvoiceBanner": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "invoiceNumber": [
                946
            ],
            "invoiceSequence": [
                461
            ],
            "title": [
                946
            ],
            "status": [
                603
            ],
            "paymentProgress": [
                465
            ],
            "saleId": [
                946
            ],
            "currency": [
                358
            ],
            "clientUserId": [
                946
            ],
            "clientName": [
                946
            ],
            "clientNumber": [
                461
            ],
            "clientEmail": [
                946
            ],
            "billingName": [
                946
            ],
            "invoiceEmail": [
                946
            ],
            "companies": [
                946
            ],
            "externalId": [
                946
            ],
            "lineCount": [
                461
            ],
            "itemNumbers": [
                461
            ],
            "requirementPurposes": [
                504
            ],
            "total": [
                461
            ],
            "amountPaid": [
                461
            ],
            "amountRefunded": [
                461
            ],
            "amountDue": [
                461
            ],
            "paymentMethods": [
                601
            ],
            "createdTimestamp": [
                461
            ],
            "publishedTimestamp": [
                461
            ],
            "issuedTimestamp": [
                461
            ],
            "dueTimestamp": [
                461
            ],
            "lastPaymentTimestamp": [
                461
            ],
            "cancelledTimestamp": [
                461
            ],
            "modifiedTimestamp": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "InvoicePaymentProgress": {},
        "InvoiceSettings": {
            "paymentTermsDays": [
                461
            ],
            "paymentInstructions": [
                946
            ],
            "footerText": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "IssueSeverity": {},
        "IssuesSuggestion": {
            "issues": [
                288
            ],
            "__typename": [
                946
            ]
        },
        "Item": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "conditionReport": [
                247
            ],
            "accountId": [
                946
            ],
            "description": [
                946
            ],
            "titleTemplateOverride": [
                946
            ],
            "subTitleTemplateOverride": [
                946
            ],
            "descriptionTemplateOverride": [
                946
            ],
            "price": [
                499
            ],
            "images": [
                451
            ],
            "externalId": [
                946
            ],
            "tags": [
                946
            ],
            "metadata": [
                486
            ],
            "itemType": [
                518
            ],
            "effectiveSchema": [
                527
            ],
            "attributes": [
                527
            ],
            "type": [
                518
            ],
            "schema": [
                527
            ],
            "itemNotes": [
                489,
                {
                    "take": [
                        461
                    ],
                    "cursor": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "notes": [
                561,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "alerts": [
                560
            ],
            "specifications": [
                513
            ],
            "specificationsV2": [
                513
            ],
            "packaging": [
                497
            ],
            "estimates": [
                415
            ],
            "valuationAmount": [
                461
            ],
            "valuationCurrency": [
                946
            ],
            "saleId": [
                946
            ],
            "location": [
                946
            ],
            "metafields": [
                552,
                {
                    "input": [
                        436,
                        "GetMetafieldsInput!"
                    ]
                }
            ],
            "metafield": [
                552,
                {
                    "input": [
                        435,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "consignment": [
                265
            ],
            "appraisal": [
                110
            ],
            "appraisals": [
                110
            ],
            "appraisalLines": [
                127
            ],
            "consignmentLineNumber": [
                461
            ],
            "consignedFrom": [
                127
            ],
            "site": [
                918
            ],
            "siteLocation": [
                541
            ],
            "locationStatus": [
                484
            ],
            "inTransitSince": [
                976
            ],
            "propertyReceipt": [
                670
            ],
            "categories": [
                205
            ],
            "creators": [
                353
            ],
            "arr": [
                183
            ],
            "arrOverride": [
                183
            ],
            "productVariants": [
                663,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "offerConfig": [
                493
            ],
            "offers": [
                586,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "status": [
                        585
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "contentDrift": [
                284,
                {
                    "targetKind": [
                        287
                    ]
                }
            ],
            "links": [
                482
            ],
            "lifecycleStatus": [
                480
            ],
            "cataloguingWorkflowStatus": [
                203
            ],
            "photographyWorkflowStatus": [
                642
            ],
            "staffLead": [
                360
            ],
            "shippingProfile": [
                911
            ],
            "citesLicenceNumber": [
                946
            ],
            "requirements": [
                502
            ],
            "inventoryNumber": [
                461
            ],
            "created": [
                946
            ],
            "hammerTaxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "ItemBanner": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "images": [
                451
            ],
            "price": [
                499
            ],
            "externalId": [
                946
            ],
            "location": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemBuyNowConfig": {
            "itemId": [
                946
            ],
            "accountId": [
                946
            ],
            "enabled": [
                183
            ],
            "price": [
                461
            ],
            "currency": [
                946
            ],
            "setAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemCataloguingReadiness": {
            "noItemType": [
                183
            ],
            "missingRequiredFields": [
                556
            ],
            "__typename": [
                946
            ]
        },
        "ItemDates": {
            "openDate": [
                946
            ],
            "closingStart": [
                946
            ],
            "closingEnd": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemFairWarningNotification": {
            "id": [
                946
            ],
            "date": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemFilter": {
            "title": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemHighlight": {
            "enabled": [
                183
            ],
            "position": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ItemHighlightInput": {
            "enabled": [
                183
            ],
            "position": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ItemIdsFilter": {
            "itemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ItemImageAssociation": {
            "itemId": [
                946
            ],
            "kind": [
                454
            ],
            "__typename": [
                946
            ]
        },
        "ItemLifecycleStatus": {},
        "ItemLink": {
            "on_SaleItemLink": [
                742
            ],
            "on_ProductVariantLink": [
                665
            ],
            "__typename": [
                946
            ]
        },
        "ItemLinkConnection": {
            "edges": [
                483
            ],
            "__typename": [
                946
            ]
        },
        "ItemLinkEdge": {
            "node": [
                481
            ],
            "__typename": [
                946
            ]
        },
        "ItemLocationStatus": {},
        "ItemMessageNotification": {
            "id": [
                946
            ],
            "message": [
                946
            ],
            "date": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemMetadata": {
            "data": [
                527
            ],
            "schema": [
                527
            ],
            "schemaId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ItemMetadataInput": {
            "data": [
                527
            ],
            "schemaId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ItemNote": {
            "id": [
                445
            ],
            "note": [
                946
            ],
            "userId": [
                946
            ],
            "user": [
                1061
            ],
            "created": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemNoteConnection": {
            "edges": [
                490
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ItemNoteEdge": {
            "cursor": [
                946
            ],
            "node": [
                488
            ],
            "__typename": [
                946
            ]
        },
        "ItemNotification": {
            "on_ItemMessageNotification": [
                485
            ],
            "on_ItemFairWarningNotification": [
                474
            ],
            "on_ItemOfferPlacedNotification": [
                494
            ],
            "on_ItemSoldNotification": [
                512
            ],
            "__typename": [
                946
            ]
        },
        "ItemNumberChangeInput": {
            "itemId": [
                946
            ],
            "itemNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ItemOfferConfig": {
            "itemId": [
                946
            ],
            "accountId": [
                946
            ],
            "enabled": [
                183
            ],
            "autoAcceptAmount": [
                461
            ],
            "autoAcceptCurrency": [
                946
            ],
            "offerTtlSeconds": [
                461
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemOfferPlacedNotification": {
            "id": [
                946
            ],
            "amount": [
                461
            ],
            "currency": [
                946
            ],
            "buyerId": [
                946
            ],
            "referenceId": [
                946
            ],
            "date": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemOrderField": {},
        "ItemOrderInput": {
            "field": [
                495
            ],
            "direction": [
                610
            ],
            "__typename": [
                946
            ]
        },
        "ItemPackaging": {
            "id": [
                946
            ],
            "quantity": [
                461
            ],
            "boxedHeight": [
                425
            ],
            "boxedLength": [
                425
            ],
            "boxedDepth": [
                425
            ],
            "boxedMeasurementUnit": [
                551
            ],
            "boxedWeight": [
                425
            ],
            "boxedWeightUnit": [
                1093
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemPackagingInput": {
            "quantity": [
                461
            ],
            "boxedHeight": [
                425
            ],
            "boxedLength": [
                425
            ],
            "boxedDepth": [
                425
            ],
            "boxedMeasurementUnit": [
                551
            ],
            "boxedWeight": [
                425
            ],
            "boxedWeightUnit": [
                1093
            ],
            "__typename": [
                946
            ]
        },
        "ItemPrice": {
            "currency": [
                358
            ],
            "reserve": [
                461
            ],
            "startingBid": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "reserveType": [
                712
            ],
            "__typename": [
                946
            ]
        },
        "ItemPriceInput": {
            "currency": [
                358
            ],
            "reserve": [
                461
            ],
            "startingBid": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "reserveType": [
                712
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirement": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "purpose": [
                504
            ],
            "glyph": [
                946
            ],
            "displayText": [
                946
            ],
            "visibility": [
                509
            ],
            "variables": [
                507
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementAssignment": {
            "requirement": [
                501
            ],
            "values": [
                505
            ],
            "computed": [
                183
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementAssignmentInput": {
            "requirementId": [
                946
            ],
            "values": [
                506
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementPurpose": {},
        "ItemRequirementValue": {
            "variableId": [
                445
            ],
            "label": [
                946
            ],
            "value": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementValueInput": {
            "variableId": [
                946
            ],
            "value": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementVariable": {
            "id": [
                445
            ],
            "label": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementVariableInput": {
            "id": [
                946
            ],
            "label": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemRequirementVisibility": {},
        "ItemResult": {},
        "ItemSchema": {
            "schema": [
                527
            ],
            "metadataSchema": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "ItemSoldNotification": {
            "id": [
                946
            ],
            "amount": [
                461
            ],
            "currency": [
                946
            ],
            "source": [
                389
            ],
            "buyerId": [
                946
            ],
            "referenceId": [
                946
            ],
            "date": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemSpecifications": {
            "id": [
                946
            ],
            "type": [
                924
            ],
            "subType": [
                923
            ],
            "height": [
                425
            ],
            "length": [
                425
            ],
            "depth": [
                425
            ],
            "diameter": [
                425
            ],
            "measurementUnit": [
                551
            ],
            "weight": [
                425
            ],
            "weightUnit": [
                1093
            ],
            "quantity": [
                461
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemSpecificationsInput": {
            "type": [
                924
            ],
            "subType": [
                923
            ],
            "height": [
                425
            ],
            "length": [
                425
            ],
            "depth": [
                425
            ],
            "diameter": [
                425
            ],
            "measurementUnit": [
                551
            ],
            "weight": [
                425
            ],
            "weightUnit": [
                1093
            ],
            "quantity": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ItemStatus": {},
        "ItemTaxCodeInput": {
            "itemId": [
                445
            ],
            "hammerTaxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ItemTaxCodesSet": {
            "items": [
                469
            ],
            "__typename": [
                946
            ]
        },
        "ItemType": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "namespace": [
                946
            ],
            "slug": [
                946
            ],
            "schema": [
                527
            ],
            "parentId": [
                946
            ],
            "createdAt": [
                946
            ],
            "modifiedAt": [
                946
            ],
            "effectiveSchema": [
                527
            ],
            "titleTemplate": [
                946
            ],
            "subTitleTemplate": [
                946
            ],
            "descriptionTemplate": [
                946
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "buyerPremiums": [
                190,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        192
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "ItemTypeEdge": {
            "node": [
                518
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ItemTypeTaxCodesInput": {
            "itemTypeId": [
                445
            ],
            "hammerTaxCodeId": [
                445
            ],
            "chargeTaxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ItemTypeTaxCodesSet": {
            "itemTypes": [
                522
            ],
            "__typename": [
                946
            ]
        },
        "ItemTypeTaxDefault": {
            "itemTypeId": [
                445
            ],
            "hammerTaxCode": [
                967
            ],
            "chargeTaxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "ItemTypesConnection": {
            "edges": [
                519
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ItemsConnection": {
            "edges": [
                525
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ItemsEdge": {
            "cursor": [
                946
            ],
            "node": [
                469
            ],
            "__typename": [
                946
            ]
        },
        "ItemsFilter": {
            "onlyMyItems": [
                183
            ],
            "title": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "JSON": {},
        "LadderBand": {
            "id": [
                445
            ],
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                530
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "LadderBandInput": {
            "lowerLimit": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "type": [
                530
            ],
            "value": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "LadderBandType": {},
        "Link": {
            "type": [
                536
            ],
            "url": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "LinkAggregatorToAccountInput": {
            "aggregatorId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "LinkImageByExternalIdInput": {
            "externalId": [
                946
            ],
            "imageTypes": [
                456
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "order": [
                461
            ],
            "kind": [
                454
            ],
            "private": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "LinkImageByIdInput": {
            "imageId": [
                946
            ],
            "imageTypes": [
                456
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "order": [
                461
            ],
            "kind": [
                454
            ],
            "private": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "LinkInput": {
            "type": [
                536
            ],
            "url": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "LinkType": {},
        "LiveItem": {
            "item": [
                734
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "LiveStream": {
            "on_ExternalLiveStream": [
                416
            ],
            "on_BastaLiveStream": [
                160
            ],
            "__typename": [
                946
            ]
        },
        "LiveStreamInput": {
            "url": [
                946
            ],
            "type": [
                540
            ],
            "__typename": [
                946
            ]
        },
        "LiveStreamType": {},
        "Location": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "site": [
                918
            ],
            "parent": [
                541
            ],
            "children": [
                541
            ],
            "name": [
                946
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "createdByUserId": [
                946
            ],
            "modifiedByUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "LocationConnection": {
            "edges": [
                543
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "LocationEdge": {
            "cursor": [
                946
            ],
            "node": [
                541
            ],
            "__typename": [
                946
            ]
        },
        "MailingAddress": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "company": [
                946
            ],
            "phone": [
                946
            ],
            "line1": [
                946
            ],
            "line2": [
                946
            ],
            "city": [
                946
            ],
            "state": [
                946
            ],
            "postalCode": [
                946
            ],
            "country": [
                294
            ],
            "isPrimary": [
                183
            ],
            "addressType": [
                39
            ],
            "label": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "MailingAddressInput": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "company": [
                946
            ],
            "phone": [
                946
            ],
            "line1": [
                946
            ],
            "line2": [
                946
            ],
            "city": [
                946
            ],
            "state": [
                946
            ],
            "postalCode": [
                946
            ],
            "country": [
                294
            ],
            "isPrimary": [
                183
            ],
            "addressType": [
                39
            ],
            "label": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "MarkConsignmentContractSentInput": {
            "consignmentId": [
                946
            ],
            "contractId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "MarketingConsent": {
            "consented": [
                183
            ],
            "decidedAt": [
                976
            ],
            "recordedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "MarketingConsentInput": {
            "consented": [
                183
            ],
            "decidedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "MarketplaceCurrencyCode": {},
        "MaxBidOnBehalfInput": {
            "userId": [
                946
            ],
            "maxAmount": [
                461
            ],
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "bidOrigin": [
                168
            ],
            "registrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "MeasurementUnit": {},
        "Metafield": {
            "id": [
                946
            ],
            "key": [
                946
            ],
            "value": [
                946
            ],
            "valueType": [
                555
            ],
            "entityType": [
                553
            ],
            "__typename": [
                946
            ]
        },
        "MetafieldEntityType": {},
        "MetafieldInput": {
            "key": [
                946
            ],
            "value": [
                946
            ],
            "valueType": [
                555
            ],
            "__typename": [
                946
            ]
        },
        "MetafieldValueType": {},
        "MissingRequiredField": {
            "name": [
                946
            ],
            "title": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Mutation": {
            "updateAccount": [
                2,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        991,
                        "UpdateAccountInput!"
                    ]
                }
            ],
            "setAccountCountriesEnabled": [
                295,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "codes": [
                        294,
                        "[Country!]!"
                    ],
                    "enabled": [
                        183,
                        "Boolean!"
                    ]
                }
            ],
            "linkAggregatorToAccount": [
                49,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        532,
                        "LinkAggregatorToAccountInput!"
                    ]
                }
            ],
            "setAccountCountryAmlRiskClass": [
                295,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "code": [
                        294,
                        "Country!"
                    ],
                    "amlRiskClass": [
                        84,
                        "AmlRiskClass!"
                    ]
                }
            ],
            "setAuctionSymbols": [
                2,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        153,
                        "[AuctionSymbolInput!]!"
                    ]
                }
            ],
            "createItemRequirement": [
                501,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        326,
                        "CreateItemRequirementInput!"
                    ]
                }
            ],
            "updateItemRequirement": [
                501,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1017,
                        "UpdateItemRequirementInput!"
                    ]
                }
            ],
            "archiveItemRequirement": [
                501,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "restoreItemRequirement": [
                501,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createShippingProfile": [
                911,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        345,
                        "CreateShippingProfileInput!"
                    ]
                }
            ],
            "updateShippingProfile": [
                911,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1034,
                        "UpdateShippingProfileInput!"
                    ]
                }
            ],
            "archiveShippingProfile": [
                911,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "restoreShippingProfile": [
                911,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createShippingZone": [
                915,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        346,
                        "CreateShippingZoneInput!"
                    ]
                }
            ],
            "updateShippingZone": [
                915,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1035,
                        "UpdateShippingZoneInput!"
                    ]
                }
            ],
            "deleteShippingZone": [
                445,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setShippingRate": [
                915,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        892,
                        "SetShippingRateInput!"
                    ]
                }
            ],
            "removeShippingRate": [
                915,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "zoneId": [
                        445,
                        "ID!"
                    ],
                    "profileId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setItemRequirements": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        503,
                        "[ItemRequirementAssignmentInput!]!"
                    ]
                }
            ],
            "updateDocumentBranding": [
                2,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        396,
                        "DocumentBrandingInput!"
                    ]
                }
            ],
            "createConsignmentContractTemplateVersion": [
                272,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        317,
                        "CreateConsignmentContractTemplateVersionInput!"
                    ]
                }
            ],
            "setNextClientNumber": [
                241,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "nextClientNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "setNextSaleNumber": [
                759,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "nextSaleNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "setIdentityVerificationProvider": [
                449,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "enabled": [
                        183,
                        "Boolean!"
                    ],
                    "provider": [
                        450,
                        "IdentityVerificationProviderInput!"
                    ]
                }
            ],
            "createSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        339,
                        "CreateSaleInput!"
                    ]
                }
            ],
            "createDutchSale": [
                408,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        321,
                        "CreateDutchSaleInput!"
                    ]
                }
            ],
            "updateDutchSale": [
                408,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1010,
                        "UpdateDutchSaleInput!"
                    ]
                }
            ],
            "updateSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1029,
                        "UpdateSaleInput!"
                    ]
                }
            ],
            "addSaleDepartments": [
                721,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "departmentIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "removeSaleDepartment": [
                721,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "departmentId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createDepartment": [
                384,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ],
                    "slug": [
                        946
                    ]
                }
            ],
            "updateDepartment": [
                384,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteDepartment": [
                384,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "restoreDepartment": [
                384,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createSaleGenre": [
                729,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ],
                    "slug": [
                        946
                    ],
                    "isPublic": [
                        183
                    ]
                }
            ],
            "updateSaleGenre": [
                729,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ],
                    "isPublic": [
                        183
                    ]
                }
            ],
            "archiveSaleGenre": [
                729,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "restoreSaleGenre": [
                729,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "deleteSaleGenre": [
                729,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setSectionMarker": [
                721,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        891,
                        "SetSectionMarkerInput!"
                    ]
                }
            ],
            "removeSectionMarker": [
                721,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setSaleSlug": [
                773,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        889,
                        "SetSaleSlugInput!"
                    ]
                }
            ],
            "setSaleItemSlug": [
                750,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        883,
                        "SetSaleItemSlugInput!"
                    ]
                }
            ],
            "openSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        592,
                        "OpenSaleInput!"
                    ]
                }
            ],
            "closeSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        245,
                        "CloseSaleInput!"
                    ]
                }
            ],
            "setSaleStatus": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        890,
                        "SetSaleStatusInput!"
                    ]
                }
            ],
            "startClosingSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        930,
                        "StartClosingSaleInput!"
                    ]
                }
            ],
            "forceOpenSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        592,
                        "OpenSaleInput!"
                    ]
                }
            ],
            "forceCloseSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        245,
                        "CloseSaleInput!"
                    ]
                }
            ],
            "forceStartClosingSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        930,
                        "StartClosingSaleInput!"
                    ]
                }
            ],
            "publishSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        674,
                        "PublishSaleInput!"
                    ]
                }
            ],
            "previewSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        659,
                        "PreviewSaleInput!"
                    ]
                }
            ],
            "setSaleItemsPreview": [
                461,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        887,
                        "SetSaleItemsPreviewInput!"
                    ]
                }
            ],
            "deleteSale": [
                379,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        376,
                        "DeleteSaleInput!"
                    ]
                }
            ],
            "createItem": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        324,
                        "CreateItemInput!"
                    ]
                }
            ],
            "updateItem": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1015,
                        "UpdateItemInput!"
                    ]
                }
            ],
            "setItemStatus": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        863,
                        "SetItemStatusInput!"
                    ]
                }
            ],
            "setItemStatuses": [
                864,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "status": [
                        480,
                        "ItemLifecycleStatus!"
                    ]
                }
            ],
            "setCataloguingWorkflowStatus": [
                844,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemId": [
                        445,
                        "ID!"
                    ],
                    "status": [
                        203,
                        "CataloguingWorkflowStatus!"
                    ]
                }
            ],
            "setPhotographyWorkflowStatus": [
                875,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemId": [
                        445,
                        "ID!"
                    ],
                    "status": [
                        642,
                        "PhotographyWorkflowStatus!"
                    ]
                }
            ],
            "setPhotographyWorkflowStatuses": [
                876,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "status": [
                        642,
                        "PhotographyWorkflowStatus!"
                    ]
                }
            ],
            "setCataloguingWorkflowStatuses": [
                845,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "status": [
                        203,
                        "CataloguingWorkflowStatus!"
                    ]
                }
            ],
            "setItemStaffLeads": [
                862,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "staffLeadUserId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "clearItemStaffLeads": [
                237,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "changeItemTypes": [
                220,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "itemTypeId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "addSpecifications": [
                513,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        32,
                        "AddSpecificationsInput!"
                    ]
                }
            ],
            "createConsignment": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        318,
                        "CreateConsignmentInput!"
                    ]
                }
            ],
            "updateConsignment": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1007,
                        "UpdateConsignmentInput!"
                    ]
                }
            ],
            "deleteConsignment": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignmentId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setItemConsignment": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        856,
                        "SetItemConsignmentInput!"
                    ]
                }
            ],
            "clearItemConsignment": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createSite": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        347,
                        "CreateSiteInput!"
                    ]
                }
            ],
            "updateSite": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1036,
                        "UpdateSiteInput!"
                    ]
                }
            ],
            "archiveSite": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "siteId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "unarchiveSite": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "siteId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteSite": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "siteId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createLocation": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        328,
                        "CreateLocationInput!"
                    ]
                }
            ],
            "updateLocation": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1019,
                        "UpdateLocationInput!"
                    ]
                }
            ],
            "archiveLocation": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "locationId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "unarchiveLocation": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "locationId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteLocation": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "locationId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setItemSiteLocation": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        860,
                        "SetItemSiteLocationInput!"
                    ]
                }
            ],
            "clearItemSiteLocation": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setItemSiteLocations": [
                861,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "siteId": [
                        445,
                        "ID!"
                    ],
                    "locationId": [
                        445
                    ]
                }
            ],
            "clearItemSiteLocations": [
                236,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "setItemShippingProfiles": [
                859,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ],
                    "shippingProfileId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "clearItemShippingProfiles": [
                235,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "addConsignors": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        19,
                        "AddConsignorsInput!"
                    ]
                }
            ],
            "removeConsignors": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        691,
                        "RemoveConsignorsInput!"
                    ]
                }
            ],
            "setMainConsignor": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        870,
                        "SetMainConsignorInput!"
                    ]
                }
            ],
            "addConsignmentStaff": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        18,
                        "AddConsignmentStaffInput!"
                    ]
                }
            ],
            "setConsignmentTransport": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        850,
                        "SetConsignmentTransportInput!"
                    ]
                }
            ],
            "removeConsignmentStaff": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        690,
                        "RemoveConsignmentStaffInput!"
                    ]
                }
            ],
            "setConsignmentStaffLead": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        849,
                        "SetConsignmentStaffLeadInput!"
                    ]
                }
            ],
            "createAppraisal": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        305,
                        "CreateAppraisalInput!"
                    ]
                }
            ],
            "updateAppraisal": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        998,
                        "UpdateAppraisalInput!"
                    ]
                }
            ],
            "deleteAppraisal": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appraisalId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "transferAppraisalItemsToConsignment": [
                979,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        978,
                        "TransferAppraisalItemsToConsignmentInput!"
                    ]
                }
            ],
            "setItemsAppraisal": [
                868,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        867,
                        "SetItemsAppraisalInput!"
                    ]
                }
            ],
            "clearItemsAppraisal": [
                239,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        238,
                        "ClearItemsAppraisalInput!"
                    ]
                }
            ],
            "updateAppraisalItem": [
                121,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        999,
                        "UpdateAppraisalItemInput!"
                    ]
                }
            ],
            "addAppraisalClients": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        16,
                        "AddAppraisalClientsInput!"
                    ]
                }
            ],
            "removeAppraisalClients": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        688,
                        "RemoveAppraisalClientsInput!"
                    ]
                }
            ],
            "setMainAppraisalClient": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        869,
                        "SetMainAppraisalClientInput!"
                    ]
                }
            ],
            "addAppraisalStaff": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        17,
                        "AddAppraisalStaffInput!"
                    ]
                }
            ],
            "removeAppraisalStaff": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        689,
                        "RemoveAppraisalStaffInput!"
                    ]
                }
            ],
            "setAppraisalStaffLead": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        836,
                        "SetAppraisalStaffLeadInput!"
                    ]
                }
            ],
            "updateAppraisalItemValuation": [
                121,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1000,
                        "UpdateAppraisalItemValuationInput!"
                    ]
                }
            ],
            "updateAppraisalDocumentDetails": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        997,
                        "UpdateAppraisalDocumentDetailsInput!"
                    ]
                }
            ],
            "generateAppraisalDocument": [
                114,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appraisalId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "generatePropertyReceipt": [
                666,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        431,
                        "GeneratePropertyReceiptInput!"
                    ]
                }
            ],
            "sendPropertyReceipt": [
                666,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        829,
                        "SendPropertyReceiptInput!"
                    ]
                }
            ],
            "createAppraisalDocumentTemplateVersion": [
                118,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        304,
                        "CreateAppraisalDocumentTemplateVersionInput!"
                    ]
                }
            ],
            "createPropertyReceiptTemplateVersion": [
                672,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        337,
                        "CreatePropertyReceiptTemplateVersionInput!"
                    ]
                }
            ],
            "setValuationRequestSettings": [
                1086,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        903,
                        "SetValuationRequestSettingsInput!"
                    ]
                }
            ],
            "setValuationRequestStatus": [
                1081,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "status": [
                        1088,
                        "ValuationRequestStatus!"
                    ]
                }
            ],
            "setValuationRequestAssignee": [
                1081,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "assigneeUserId": [
                        946
                    ]
                }
            ],
            "deleteValuationRequest": [
                1081,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setConditionReportRequestAssignee": [
                250,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "userId": [
                        946
                    ]
                }
            ],
            "createConditionReportRequest": [
                316,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        315,
                        "CreateConditionReportRequestInput!"
                    ]
                }
            ],
            "setConditionReportRequestsStatus": [
                250,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "ids": [
                        445,
                        "[ID!]!"
                    ],
                    "status": [
                        260,
                        "ConditionReportRequestStatus!"
                    ]
                }
            ],
            "replyToConditionReportRequests": [
                250,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "replyId": [
                        445,
                        "ID!"
                    ],
                    "ids": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "setAppointmentSettings": [
                106,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        834,
                        "SetAppointmentSettingsInput!"
                    ]
                }
            ],
            "confirmAppointment": [
                98,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        263,
                        "ConfirmAppointmentInput!"
                    ]
                }
            ],
            "cancelAppointment": [
                98,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        198,
                        "CancelAppointmentInput!"
                    ]
                }
            ],
            "completeAppointment": [
                98,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appointmentId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setAppointmentStaffNote": [
                98,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        835,
                        "SetAppointmentStaffNoteInput!"
                    ]
                }
            ],
            "setNextEntityNumber": [
                414,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "nextNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "setNextInventoryNumber": [
                462,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "nextNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "generateConsignmentContract": [
                267,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        426,
                        "GenerateConsignmentContractInput!"
                    ]
                }
            ],
            "previewConsignmentContract": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        658,
                        "PreviewConsignmentContractInput!"
                    ]
                }
            ],
            "markConsignmentContractSent": [
                267,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        546,
                        "MarkConsignmentContractSentInput!"
                    ]
                }
            ],
            "sendConsignmentContract": [
                267,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        823,
                        "SendConsignmentContractInput!"
                    ]
                }
            ],
            "recordConsignmentContractSignature": [
                267,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        682,
                        "RecordConsignmentContractSignatureInput!"
                    ]
                }
            ],
            "previewPresaleAdvice": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "consignorUserId": [
                        946,
                        "String!"
                    ],
                    "consignmentId": [
                        946
                    ]
                }
            ],
            "generatePresaleAdvices": [
                430,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        429,
                        "GeneratePresaleAdvicesInput!"
                    ]
                }
            ],
            "sendPresaleAdvices": [
                828,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        827,
                        "SendPresaleAdvicesInput!"
                    ]
                }
            ],
            "previewPostsaleAdvice": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "consignorUserId": [
                        946,
                        "String!"
                    ],
                    "consignmentId": [
                        946
                    ]
                }
            ],
            "generatePostsaleAdvices": [
                428,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        427,
                        "GeneratePostsaleAdvicesInput!"
                    ]
                }
            ],
            "sendPostsaleAdvices": [
                826,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        825,
                        "SendPostsaleAdvicesInput!"
                    ]
                }
            ],
            "setItemOfferConfig": [
                493,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        858,
                        "SetItemOfferConfigInput!"
                    ]
                }
            ],
            "setItemBuyNowConfig": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        854,
                        "SetItemBuyNowConfigInput!"
                    ]
                }
            ],
            "buyItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        184,
                        "BuyItemInput!"
                    ]
                }
            ],
            "revertDirectSell": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        716,
                        "RevertDirectSellInput!"
                    ]
                }
            ],
            "acceptOffer": [
                581,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "offerId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "rejectOffer": [
                581,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "offerId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "counterOffer": [
                581,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "offerId": [
                        946,
                        "String!"
                    ],
                    "amount": [
                        461,
                        "Int!"
                    ],
                    "currency": [
                        946,
                        "String!"
                    ],
                    "message": [
                        946
                    ]
                }
            ],
            "addPackaging": [
                497,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        30,
                        "AddPackagingInput!"
                    ]
                }
            ],
            "updateSpecification": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1037,
                        "UpdateSpecificationInput!"
                    ]
                }
            ],
            "updatePackaging": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1025,
                        "UpdatePackagingInput!"
                    ]
                }
            ],
            "removeSpecifications": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        696,
                        "RemoveSpecificationsInput!"
                    ]
                }
            ],
            "removePackaging": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        693,
                        "RemovePackagingInput!"
                    ]
                }
            ],
            "updateItemNumbers": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1016,
                        "UpdateItemNumbersInput!"
                    ]
                }
            ],
            "assignDisplayNumbers": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        140,
                        "AssignDisplayNumbersInput!"
                    ]
                }
            ],
            "setDisplayNumbers": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        851,
                        "SetDisplayNumbersInput!"
                    ]
                }
            ],
            "unlotSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createItemForSale": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        741,
                        "SaleItemInput!"
                    ]
                }
            ],
            "createDutchItemForSale": [
                409,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        320,
                        "CreateDutchItemForSaleInput!"
                    ]
                }
            ],
            "updateDutchSaleItem": [
                409,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1011,
                        "UpdateDutchSaleItemInput!"
                    ]
                }
            ],
            "addItemToSale": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        23,
                        "AddItemToSaleInput!"
                    ]
                }
            ],
            "addItemsToSale": [
                27,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        25,
                        "AddItemsToSaleInput!"
                    ]
                }
            ],
            "updateItemForSale": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1031,
                        "UpdateSaleItemInput!"
                    ]
                }
            ],
            "syncContent": [
                284,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        959,
                        "SyncContentInput!"
                    ]
                }
            ],
            "syncSchemaDataToSaleItem": [
                284,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        962,
                        "SyncSchemaDataToSaleItemInput!"
                    ]
                }
            ],
            "syncSchemaDataFromSaleItem": [
                284,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        960,
                        "SyncSchemaDataFromSaleItemInput!"
                    ]
                }
            ],
            "syncSchemaDataToProductVariant": [
                284,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        961,
                        "SyncSchemaDataToProductVariantInput!"
                    ]
                }
            ],
            "setSaleItemsHighlight": [
                886,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        885,
                        "SetSaleItemsHighlightInput!"
                    ]
                }
            ],
            "reorderHighlightedItems": [
                440,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        707,
                        "ReorderHighlightedItemsInput!"
                    ]
                }
            ],
            "setItemWinner": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        866,
                        "SetItemWinnerInput!"
                    ]
                }
            ],
            "setSaleItemStatus": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        884,
                        "SetSaleItemStatusInput!"
                    ]
                }
            ],
            "setSaleItemAmendment": [
                734,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        879,
                        "SetSaleItemAmendmentInput!"
                    ]
                }
            ],
            "removeItemFromSale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        695,
                        "RemoveSaleItemInput!"
                    ]
                }
            ],
            "createApiKey": [
                87,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        89,
                        "ApiKeyInput!"
                    ]
                }
            ],
            "revokeApiKey": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        717,
                        "RevokeApiKeyInput!"
                    ]
                }
            ],
            "createApiToken": [
                93,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        94,
                        "ApiTokenInput!"
                    ]
                }
            ],
            "revokeApiToken": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        718,
                        "RevokeApiTokenInput!"
                    ]
                }
            ],
            "bidOnBehalf": [
                161,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        165,
                        "BidOnBehalfInput!"
                    ]
                }
            ],
            "maxBidOnBehalf": [
                161,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        550,
                        "MaxBidOnBehalfInput!"
                    ]
                }
            ],
            "cancelLatestBidOnItem": [
                201,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        199,
                        "CancelLatestBidOnItemInput!"
                    ]
                }
            ],
            "setUserIdOnBid": [
                161,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        899,
                        "SetUserIdOnBidInput!"
                    ]
                }
            ],
            "createBidderToken": [
                177,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        178,
                        "BidderTokenInput!"
                    ]
                }
            ],
            "createUserTokenV2": [
                1078,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1079,
                        "UserTokenInput!"
                    ]
                }
            ],
            "addActionHookSubscription": [
                12,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        13,
                        "ActionHookSubscriptionInput!"
                    ]
                }
            ],
            "updateActionHookSubscription": [
                12,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        992,
                        "UpdateActionHookSubscriptionInput!"
                    ]
                }
            ],
            "deleteActionHookSubscription": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        364,
                        "DeleteActionHookSubscriptionInput!"
                    ]
                }
            ],
            "retryActionHook": [
                8,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        715,
                        "RetryActionHookInput!"
                    ]
                }
            ],
            "testActionHook": [
                974,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        13,
                        "ActionHookSubscriptionInput!"
                    ]
                }
            ],
            "onboardPaymentAccount": [
                590,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        589,
                        "OnboardPaymentAccountInput!"
                    ]
                }
            ],
            "continueOnboardPaymentAccount": [
                590,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        292,
                        "ContinueOnboardPaymentAccountInput!"
                    ]
                }
            ],
            "acceptTerms": [
                946,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createItemImage": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        323,
                        "CreateItemImage!"
                    ]
                }
            ],
            "reorderItemImages": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        709,
                        "ReorderItemImages!"
                    ]
                }
            ],
            "reorderImages": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        708,
                        "ReorderImagesInput!"
                    ]
                }
            ],
            "deleteItemImage": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        369,
                        "DeleteItemImageInput!"
                    ]
                }
            ],
            "deleteImage": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        368,
                        "DeleteImageInput!"
                    ]
                }
            ],
            "addPaddleToSale": [
                606,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        31,
                        "AddPaddleToSaleInput!"
                    ]
                }
            ],
            "removePaddleFromSale": [
                606,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        694,
                        "RemovePaddleFromSaleInput!"
                    ]
                }
            ],
            "registerUserPaddle": [
                606,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        685,
                        "RegisterUserPaddleInput!"
                    ]
                }
            ],
            "updateUser": [
                1061,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1041,
                        "UpdateUserInput!"
                    ]
                }
            ],
            "deleteBankDetails": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        946,
                        "String!"
                    ],
                    "idType": [
                        1058,
                        "UserIdType!"
                    ]
                }
            ],
            "setUserNotificationPreferences": [
                1063,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        946,
                        "String!"
                    ],
                    "preferences": [
                        1064,
                        "[UserNotificationPreferenceInput!]!"
                    ]
                }
            ],
            "upsertUserAddress": [
                544,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1048,
                        "UpsertUserAddressInput!"
                    ]
                }
            ],
            "upsertUserPhone": [
                624,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1049,
                        "UpsertUserPhoneInput!"
                    ]
                }
            ],
            "deleteUserAddress": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        382,
                        "DeleteUserAddressInput!"
                    ]
                }
            ],
            "deleteUserPhone": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        383,
                        "DeleteUserPhoneInput!"
                    ]
                }
            ],
            "addMessageNotificationToItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        29,
                        "AddMessageNotificationToItemInput!"
                    ]
                }
            ],
            "addFairWarningNotificationToItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        21,
                        "AddFairWarningNotificationToItemInput!"
                    ]
                }
            ],
            "addLiveStreamToSale": [
                538,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        28,
                        "AddLiveStreamToSaleInput!"
                    ]
                }
            ],
            "deleteLiveStreamFromSale": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        371,
                        "DeleteLiveStreamFromSaleInput!"
                    ]
                }
            ],
            "createStreamChannel": [
                945,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        349,
                        "CreateStreamChannelInput!"
                    ]
                }
            ],
            "updateStreamChannel": [
                945,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "channelId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1039,
                        "UpdateStreamChannelInput!"
                    ]
                }
            ],
            "deleteStreamChannel": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "channelId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "addTagToItem": [
                963,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        34,
                        "AddTagToItemInput!"
                    ]
                }
            ],
            "removeTagFromItem": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        698,
                        "RemoveTagFromItemInput!"
                    ]
                }
            ],
            "addTagToSaleItem": [
                963,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        35,
                        "AddTagToSaleItemInput!"
                    ]
                }
            ],
            "removeTagFromSaleItem": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        699,
                        "RemoveTagFromSaleItemInput!"
                    ]
                }
            ],
            "addTagToUser": [
                963,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        36,
                        "AddTagToUserInput!"
                    ]
                }
            ],
            "removeTagFromUser": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        700,
                        "RemoveTagFromUserInput!"
                    ]
                }
            ],
            "setUsersTrustLevel": [
                901,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ],
                    "trustLevel": [
                        981,
                        "TrustLevel!"
                    ]
                }
            ],
            "setUsersVip": [
                902,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ],
                    "vip": [
                        183,
                        "Boolean!"
                    ]
                }
            ],
            "setUsersClientLead": [
                900,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ],
                    "clientLeadId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "clearUsersClientLead": [
                240,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "addTagToUsers": [
                37,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ]
                }
            ],
            "removeTagFromUsers": [
                701,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "userIds": [
                        445,
                        "[ID!]!"
                    ],
                    "name": [
                        946,
                        "String!"
                    ]
                }
            ],
            "blockUser": [
                1050,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        182,
                        "BlockUserInput!"
                    ]
                }
            ],
            "unblockUser": [
                1050,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        987,
                        "UnblockUserInput!"
                    ]
                }
            ],
            "setUserExternalId": [
                1050,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        898,
                        "SetUserExternalIdInput!"
                    ]
                }
            ],
            "createItemNote": [
                488,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        325,
                        "CreateItemNoteInput!"
                    ]
                }
            ],
            "createUploadUrl": [
                1044,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        352,
                        "CreateUploadUrlInput!"
                    ]
                }
            ],
            "createAssetUploadUrl": [
                139,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        306,
                        "CreateAssetUploadUrlInput!"
                    ]
                }
            ],
            "linkImageById": [
                457,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        534,
                        "LinkImageByIdInput!"
                    ]
                }
            ],
            "setImagePrivate": [
                451,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        852,
                        "SetImagePrivateInput!"
                    ]
                }
            ],
            "linkImageByExternalId": [
                457,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        533,
                        "LinkImageByExternalIdInput!"
                    ]
                }
            ],
            "createItemType": [
                518,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        327,
                        "CreateItemTypeInput!"
                    ]
                }
            ],
            "updateItemType": [
                518,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemTypeId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1018,
                        "UpdateItemTypeInput!"
                    ]
                }
            ],
            "reorderItemTypes": [
                518,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "parentId": [
                        445
                    ],
                    "itemTypeIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "deleteItemType": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemTypeId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createSchema": [
                518,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        327,
                        "CreateItemTypeInput!"
                    ]
                }
            ],
            "updateSchema": [
                518,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "schemaId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1018,
                        "UpdateItemTypeInput!"
                    ]
                }
            ],
            "updateGlobalIncrementTable": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1014,
                        "UpdateGlobalIncrementTableInput!"
                    ]
                }
            ],
            "updateGlobalDates": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1013,
                        "UpdateGlobalDatesInput!"
                    ]
                }
            ],
            "updateGlobalClosingTimeCountdown": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1012,
                        "UpdateGlobalClosingTimeCountdownInput!"
                    ]
                }
            ],
            "passLiveItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        614,
                        "PassLiveItemInput!"
                    ]
                }
            ],
            "sellLiveItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        815,
                        "SellLiveItemInput!"
                    ]
                }
            ],
            "sellLiveItemToBid": [
                819,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        818,
                        "SellLiveItemToBidInput!"
                    ]
                }
            ],
            "hideItemsFromSale": [
                461,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        438,
                        "HideItemsFromSaleInput!"
                    ]
                }
            ],
            "unhideItemsFromSale": [
                461,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        988,
                        "UnhideItemsFromSaleInput!"
                    ]
                }
            ],
            "connectShopifyToAccount": [
                917,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        264,
                        "ConnectShopifyToAccountInput!"
                    ]
                }
            ],
            "createPaymentOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        334,
                        "CreatePaymentOrderInput!"
                    ]
                }
            ],
            "createOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        330,
                        "CreateOrderInput!"
                    ]
                }
            ],
            "createOrderLine": [
                595,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        332,
                        "CreateOrderLineInput!"
                    ]
                }
            ],
            "updateOrderLine": [
                595,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1024,
                        "UpdateOrderLineInput!"
                    ]
                }
            ],
            "deleteOrderLine": [
                595,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        373,
                        "DeleteOrderLineInput!"
                    ]
                }
            ],
            "updatePaymentOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1026,
                        "UpdatePaymentOrderInput!"
                    ]
                }
            ],
            "updateOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1022,
                        "UpdateOrderInput!"
                    ]
                }
            ],
            "deletePaymentOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        374,
                        "DeletePaymentOrderInput!"
                    ]
                }
            ],
            "cancelPaymentOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        200,
                        "CancelPaymentOrderInput!"
                    ]
                }
            ],
            "publishPaymentOrder": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        673,
                        "PublishPaymentOrderInput!"
                    ]
                }
            ],
            "reopenOrder": [
                619,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "orderId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "recalculateOrder": [
                619,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "orderId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        678,
                        "RecalculateOrderInput!"
                    ]
                }
            ],
            "recalculateOrders": [
                680,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        679,
                        "RecalculateOrdersInput!"
                    ]
                }
            ],
            "createInvoice": [
                463,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        322,
                        "CreateInvoiceInput!"
                    ]
                }
            ],
            "createPayment": [
                615,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        333,
                        "CreatePaymentInput!"
                    ]
                }
            ],
            "createAccountFee": [
                4,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        300,
                        "CreateAccountFeeInput!"
                    ]
                }
            ],
            "updateAccountFee": [
                4,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        990,
                        "UpdateAccountFeeInput!"
                    ]
                }
            ],
            "deleteAccountFee": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        363,
                        "DeleteAccountFeeInput!"
                    ]
                }
            ],
            "createSaleFee": [
                421,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        338,
                        "CreateSaleFeeInput!"
                    ]
                }
            ],
            "updateSaleFee": [
                421,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1028,
                        "UpdateSaleFeeInput!"
                    ]
                }
            ],
            "deleteSaleFee": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        375,
                        "DeleteSaleFeeInput!"
                    ]
                }
            ],
            "resetSaleFees": [
                421,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        713,
                        "ResetSaleFeesInput!"
                    ]
                }
            ],
            "createSaleItemFee": [
                421,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        340,
                        "CreateSaleItemFeeInput!"
                    ]
                }
            ],
            "updateSaleItemFee": [
                421,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1030,
                        "UpdateSaleItemFeeInput!"
                    ]
                }
            ],
            "deleteSaleItemFee": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        377,
                        "DeleteSaleItemFeeInput!"
                    ]
                }
            ],
            "createSaleRegistration": [
                761,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        342,
                        "CreateSaleRegistrationInput!"
                    ]
                }
            ],
            "acceptSaleRegistration": [
                761,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1,
                        "AcceptSaleRegistrationInput!"
                    ]
                }
            ],
            "rejectSaleRegistration": [
                761,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        686,
                        "RejectSaleRegistrationInput!"
                    ]
                }
            ],
            "deleteSaleRegistration": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        380,
                        "DeleteSaleRegistrationInput!"
                    ]
                }
            ],
            "createSaleItemRegistration": [
                745,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        341,
                        "CreateSaleItemRegistrationInput!"
                    ]
                }
            ],
            "deleteSaleItemRegistration": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        378,
                        "DeleteSaleItemRegistrationInput!"
                    ]
                }
            ],
            "createSaleRegistrationPolicy": [
                764,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        343,
                        "CreateSaleRegistrationPolicyInput!"
                    ]
                }
            ],
            "updateSaleRegistrationPolicy": [
                764,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1032,
                        "UpdateSaleRegistrationPolicyInput!"
                    ]
                }
            ],
            "attachSaleRegistrationPolicies": [
                764,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        144,
                        "AttachSaleRegistrationPoliciesInput!"
                    ]
                }
            ],
            "detachSaleRegistrationPolicies": [
                764,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        387,
                        "DetachSaleRegistrationPoliciesInput!"
                    ]
                }
            ],
            "setMetafields": [
                552,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "metafields": [
                        871,
                        "[SetMetafieldInput!]!"
                    ]
                }
            ],
            "deleteMetafield": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        372,
                        "DeleteMetafieldInput!"
                    ]
                }
            ],
            "createUserPaymentProviderSession": [
                1068,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1069,
                        "UserPaymentProviderSessionInput!"
                    ]
                }
            ],
            "setUserDefaultPaymentMethod": [
                618,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        897,
                        "SetUserDefaultPaymentMethodInput!"
                    ]
                }
            ],
            "removeUserPaymentMethod": [
                703,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        702,
                        "RemoveUserPaymentMethodInput!"
                    ]
                }
            ],
            "createPaymentProviderSession": [
                621,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "addDashboardUserRole": [
                362,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        20,
                        "AddDashboardUserRoleInput!"
                    ]
                }
            ],
            "removeDashboardUserRole": [
                362,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        692,
                        "RemoveDashboardUserRoleInput!"
                    ]
                }
            ],
            "associateUserToAccount": [
                360,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        142,
                        "AssociateUserToAccountInput!"
                    ]
                }
            ],
            "disassociateUserFromAccount": [
                183,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        390,
                        "DisassociateUserFromAccountInput!"
                    ]
                }
            ],
            "createCategory": [
                205,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        311,
                        "CreateCategoryInput!"
                    ]
                }
            ],
            "updateCategory": [
                205,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1004,
                        "UpdateCategoryInput!"
                    ]
                }
            ],
            "deleteCategory": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "categoryId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setItemCategories": [
                208,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        855,
                        "SetItemCategoriesInput!"
                    ]
                }
            ],
            "setSaleCategories": [
                208,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        878,
                        "SetSaleCategoriesInput!"
                    ]
                }
            ],
            "setSaleItemCategories": [
                208,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        881,
                        "SetSaleItemCategoriesInput!"
                    ]
                }
            ],
            "createCreator": [
                353,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        319,
                        "CreateCreatorInput!"
                    ]
                }
            ],
            "updateCreator": [
                353,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1008,
                        "UpdateCreatorInput!"
                    ]
                }
            ],
            "deleteCreator": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "creatorId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createStaffProfile": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        348,
                        "CreateStaffProfileInput!"
                    ]
                }
            ],
            "updateStaffProfile": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1038,
                        "UpdateStaffProfileInput!"
                    ]
                }
            ],
            "deleteStaffProfile": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setStaffProfileDepartments": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ],
                    "departmentIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "setStaffProfilePhoto": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ],
                    "imageId": [
                        946
                    ]
                }
            ],
            "setStaffProfileItemTypes": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ],
                    "itemTypeIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "setStaffProfileDashboardMember": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ],
                    "userId": [
                        946
                    ]
                }
            ],
            "updateStaffProfileSchema": [
                527,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "definition": [
                        527,
                        "JSON!"
                    ]
                }
            ],
            "updateCreatorSettings": [
                356,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1009,
                        "UpdateCreatorSettingsInput!"
                    ]
                }
            ],
            "setItemCreators": [
                355,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        857,
                        "SetItemCreatorsInput!"
                    ]
                }
            ],
            "setSaleItemCreators": [
                355,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        882,
                        "SetSaleItemCreatorsInput!"
                    ]
                }
            ],
            "updateArrSettings": [
                135,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1001,
                        "UpdateArrSettingsInput!"
                    ]
                }
            ],
            "setArrBands": [
                135,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        837,
                        "SetArrBandsInput!"
                    ]
                }
            ],
            "deleteArrSettings": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "currency": [
                        358,
                        "Currency!"
                    ]
                }
            ],
            "createCharge": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        312,
                        "CreateChargeInput!"
                    ]
                }
            ],
            "updateCharge": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1005,
                        "UpdateChargeInput!"
                    ]
                }
            ],
            "setChargeStatus": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        848,
                        "SetChargeStatusInput!"
                    ]
                }
            ],
            "setChargeBands": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        847,
                        "SetChargeBandsInput!"
                    ]
                }
            ],
            "setChargeAtScope": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        846,
                        "SetChargeAtScopeInput!"
                    ]
                }
            ],
            "deleteChargeAtScope": [
                221,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        367,
                        "DeleteChargeAtScopeInput!"
                    ]
                }
            ],
            "createBuyerPremium": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        310,
                        "CreateBuyerPremiumInput!"
                    ]
                }
            ],
            "updateBuyerPremium": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1003,
                        "UpdateBuyerPremiumInput!"
                    ]
                }
            ],
            "setBuyerPremiumStatus": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        843,
                        "SetBuyerPremiumStatusInput!"
                    ]
                }
            ],
            "setBuyerPremiumBands": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        842,
                        "SetBuyerPremiumBandsInput!"
                    ]
                }
            ],
            "setBuyerPremiumAtScope": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        841,
                        "SetBuyerPremiumAtScopeInput!"
                    ]
                }
            ],
            "deleteBuyerPremiumAtScope": [
                185,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        366,
                        "DeleteBuyerPremiumAtScopeInput!"
                    ]
                }
            ],
            "createAggregatorFee": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        303,
                        "CreateAggregatorFeeInput!"
                    ]
                }
            ],
            "updateAggregatorFee": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        994,
                        "UpdateAggregatorFeeInput!"
                    ]
                }
            ],
            "setAggregatorFeeStatus": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        832,
                        "SetAggregatorFeeStatusInput!"
                    ]
                }
            ],
            "setAggregatorFeeBands": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        831,
                        "SetAggregatorFeeBandsInput!"
                    ]
                }
            ],
            "setAggregatorFeeAtScope": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        830,
                        "SetAggregatorFeeAtScopeInput!"
                    ]
                }
            ],
            "deleteAggregatorFeeAtScope": [
                52,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        365,
                        "DeleteAggregatorFeeAtScopeInput!"
                    ]
                }
            ],
            "createAccountCode": [
                3,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        299,
                        "CreateAccountCodeInput!"
                    ]
                }
            ],
            "updateAccountCode": [
                3,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        989,
                        "UpdateAccountCodeInput!"
                    ]
                }
            ],
            "deleteAccountCode": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "accountCodeId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "createTaxCode": [
                967,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        350,
                        "CreateTaxCodeInput!"
                    ]
                }
            ],
            "updateTaxCode": [
                967,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1040,
                        "UpdateTaxCodeInput!"
                    ]
                }
            ],
            "upsertTaxSettings": [
                1047,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1046,
                        "UpsertTaxSettingsInput!"
                    ]
                }
            ],
            "setTaxCodes": [
                969,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        896,
                        "SetTaxCodesInput!"
                    ]
                }
            ],
            "setItemTypeTaxDefault": [
                522,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        865,
                        "SetItemTypeTaxDefaultInput!"
                    ]
                }
            ],
            "deleteItemTypeTaxDefault": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemTypeId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "deleteTaxCodes": [
                183,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        381,
                        "DeleteTaxCodesInput!"
                    ]
                }
            ],
            "issueStatement": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setStatementAddress": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "addressId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "setStatementChargeAmount": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        893,
                        "SetStatementChargeAmountInput!"
                    ]
                }
            ],
            "addStatementCharge": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        33,
                        "AddStatementChargeInput!"
                    ]
                }
            ],
            "removeStatementCharge": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        697,
                        "RemoveStatementChargeInput!"
                    ]
                }
            ],
            "setStatementLineHammer": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        895,
                        "SetStatementLineHammerInput!"
                    ]
                }
            ],
            "setStatementLineDescription": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        894,
                        "SetStatementLineDescriptionInput!"
                    ]
                }
            ],
            "holdStatement": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        442,
                        "HoldStatementInput!"
                    ]
                }
            ],
            "releaseStatementHold": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        442,
                        "HoldStatementInput!"
                    ]
                }
            ],
            "recordStatementPayout": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        684,
                        "RecordStatementPayoutInput!"
                    ]
                }
            ],
            "voidStatementPayout": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "payoutId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1091,
                        "VoidStatementPayoutInput!"
                    ]
                }
            ],
            "recordOrderPayment": [
                619,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "orderId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        683,
                        "RecordOrderPaymentInput!"
                    ]
                }
            ],
            "deleteOrderPayment": [
                619,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "orderId": [
                        445,
                        "ID!"
                    ],
                    "paymentId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "upsertInvoiceSettings": [
                466,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1045,
                        "UpsertInvoiceSettingsInput!"
                    ]
                }
            ],
            "setItemArr": [
                469,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        853,
                        "SetItemArrInput!"
                    ]
                }
            ],
            "setSaleItemArr": [
                734,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        880,
                        "SetSaleItemArrInput!"
                    ]
                }
            ],
            "createSendGridNotificationIntegration": [
                824,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        344,
                        "CreateSendGridNotificationIntegrationInput!"
                    ]
                }
            ],
            "updateSendGridNotificationIntegration": [
                824,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1033,
                        "UpdateSendGridNotificationIntegrationInput!"
                    ]
                }
            ],
            "rotateSendGridNotificationIntegrationApiKey": [
                824,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        720,
                        "RotateSendGridNotificationIntegrationApiKeyInput!"
                    ]
                }
            ],
            "createTwilioNotificationIntegration": [
                984,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        351,
                        "CreateTwilioNotificationIntegrationInput!"
                    ]
                }
            ],
            "createAtgAggregatorIntegration": [
                143,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        307,
                        "CreateAtgAggregatorIntegrationInput!"
                    ]
                }
            ],
            "updateAtgAggregatorIntegration": [
                143,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1002,
                        "UpdateAtgAggregatorIntegrationInput!"
                    ]
                }
            ],
            "rotateAtgAggregatorIntegrationCredentials": [
                143,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        719,
                        "RotateAtgAggregatorIntegrationCredentialsInput!"
                    ]
                }
            ],
            "setSaleAggregatorSync": [
                74,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        877,
                        "SetSaleAggregatorSyncInput!"
                    ]
                }
            ],
            "resyncSaleAggregator": [
                74,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        714,
                        "ResyncSaleAggregatorInput!"
                    ]
                }
            ],
            "setAggregatorWinnerClient": [
                76,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        833,
                        "SetAggregatorWinnerClientInput!"
                    ]
                }
            ],
            "createClientFromAggregatorWinner": [
                76,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        313,
                        "CreateClientFromAggregatorWinnerInput!"
                    ]
                }
            ],
            "importAggregatorSaleResults": [
                72,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        458,
                        "ImportAggregatorSaleResultsInput!"
                    ]
                }
            ],
            "setNotificationConfiguration": [
                568,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        872,
                        "SetNotificationConfigurationInput!"
                    ]
                }
            ],
            "setNotificationConfigurationStatus": [
                568,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        873,
                        "SetNotificationConfigurationStatusInput!"
                    ]
                }
            ],
            "createAttributionChannel": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        308,
                        "CreateAttributionChannelInput!"
                    ]
                }
            ],
            "renameAttributionChannel": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        704,
                        "RenameAttributionChannelInput!"
                    ]
                }
            ],
            "archiveAttributionChannel": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "unarchiveAttributionChannel": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteAttributionChannel": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "createAttributionSource": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        309,
                        "CreateAttributionSourceInput!"
                    ]
                }
            ],
            "renameAttributionSource": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        705,
                        "RenameAttributionSourceInput!"
                    ]
                }
            ],
            "archiveAttributionSource": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "unarchiveAttributionSource": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteAttributionSource": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setAttributionChannelSelfServiceOnly": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        838,
                        "SetAttributionChannelSelfServiceOnlyInput!"
                    ]
                }
            ],
            "setAttributionSourcePublic": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        840,
                        "SetAttributionSourcePublicInput!"
                    ]
                }
            ],
            "setAttributionSourceChannels": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        839,
                        "SetAttributionSourceChannelsInput!"
                    ]
                }
            ],
            "createNoteType": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        329,
                        "CreateNoteTypeInput!"
                    ]
                }
            ],
            "renameNoteType": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        706,
                        "RenameNoteTypeInput!"
                    ]
                }
            ],
            "updateNoteTypeScope": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1021,
                        "UpdateNoteTypeScopeInput!"
                    ]
                }
            ],
            "archiveNoteType": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "unarchiveNoteType": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "deleteNoteType": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "addItemNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        22,
                        "AddItemNoteInput!"
                    ]
                }
            ],
            "updateItemNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1020,
                        "UpdateNoteInput!"
                    ]
                }
            ],
            "deleteItemNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setItemNoteAlert": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ],
                    "isAlert": [
                        183,
                        "Boolean!"
                    ]
                }
            ],
            "createClientRelationship": [
                243,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        314,
                        "CreateClientRelationshipInput!"
                    ]
                }
            ],
            "updateClientRelationship": [
                243,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1006,
                        "UpdateClientRelationshipInput!"
                    ]
                }
            ],
            "deleteClientRelationship": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "addUserNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        38,
                        "AddUserNoteInput!"
                    ]
                }
            ],
            "updateUserNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        1020,
                        "UpdateNoteInput!"
                    ]
                }
            ],
            "deleteUserNote": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "setUserNoteAlert": [
                560,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ],
                    "isAlert": [
                        183,
                        "Boolean!"
                    ]
                }
            ],
            "setWorkflowScheduleOffsets": [
                1100,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        904,
                        "SetWorkflowScheduleOffsetsInput!"
                    ]
                }
            ],
            "updateWorkflowSettings": [
                1043,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        1042,
                        "UpdateWorkflowSettingsInput!"
                    ]
                }
            ],
            "updateAiAssistantSettings": [
                996,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        995,
                        "UpdateAiAssistantSettingsInput!"
                    ]
                }
            ],
            "setSaleWorkflowDateOverride": [
                721,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "dateType": [
                        1094,
                        "WorkflowDateType!"
                    ],
                    "overrideDate": [
                        976
                    ]
                }
            ],
            "assignPhoneClerksToSale": [
                639,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "staffProfileIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "removePhoneClerkFromSale": [
                639,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "reorderSalePhoneClerks": [
                639,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "staffProfileIds": [
                        445,
                        "[ID!]!"
                    ]
                }
            ],
            "setSalePhoneLineCount": [
                639,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "count": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "setSalePhoneClerkConfig": [
                760,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        888,
                        "SetSalePhoneClerkConfigInput!"
                    ]
                }
            ],
            "setPhoneClerkOverride": [
                630,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        874,
                        "SetPhoneClerkOverrideInput!"
                    ]
                }
            ],
            "deletePhoneClerkOverride": [
                445,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "generatePhoneClerkPlan": [
                631,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "force": [
                        183
                    ]
                }
            ],
            "assignPhoneClerk": [
                626,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        141,
                        "AssignPhoneClerkInput!"
                    ]
                }
            ],
            "acceptPhoneClerkSuggestion": [
                626,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        0,
                        "AcceptPhoneClerkSuggestionInput!"
                    ]
                }
            ],
            "lockPhoneClerkPlan": [
                631,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "planId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "generatePhoneBidSummarySheet": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "generatePhoneClerkSheet": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "lineNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "generateAuctioneersBook": [
                397,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "excludeWithdrawn": [
                        183
                    ]
                }
            ],
            "createAffiliate": [
                40,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        302,
                        "CreateAffiliateInput!"
                    ]
                }
            ],
            "updateAffiliate": [
                40,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "affiliateId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        993,
                        "UpdateAffiliateInput!"
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "NewConsignmentFromAppraisalInput": {
            "name": [
                946
            ],
            "description": [
                946
            ],
            "feeRules": [
                275
            ],
            "externalId": [
                946
            ],
            "reportSeparately": [
                183
            ],
            "holdStatementsOnCreate": [
                183
            ],
            "staffUserIds": [
                946
            ],
            "reuseAppraisalNumber": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Node": {
            "id": [
                445
            ],
            "on_AccountFee": [
                4
            ],
            "on_ActionHookLog": [
                8
            ],
            "on_ApiKey": [
                85
            ],
            "on_ApiToken": [
                91
            ],
            "on_Appointment": [
                98
            ],
            "on_Appraisal": [
                110
            ],
            "on_Category": [
                205
            ],
            "on_ConditionReportRequest": [
                250
            ],
            "on_Consignment": [
                265
            ],
            "on_Department": [
                384
            ],
            "on_DutchSale": [
                408
            ],
            "on_FeeRule": [
                421
            ],
            "on_Item": [
                469
            ],
            "on_Location": [
                541
            ],
            "on_Offer": [
                581
            ],
            "on_PaymentOrder": [
                619
            ],
            "on_Sale": [
                721
            ],
            "on_SaleGenre": [
                729
            ],
            "on_SaleItemRegistration": [
                745
            ],
            "on_SaleItemWatchlistEntry": [
                753
            ],
            "on_SaleRegistration": [
                761
            ],
            "on_SaleRegistrationPolicy": [
                764
            ],
            "on_SaleWatchlistEntry": [
                800
            ],
            "on_SectionMarker": [
                814
            ],
            "on_Site": [
                918
            ],
            "on_StaffProfile": [
                925
            ],
            "on_User": [
                1050
            ],
            "on_ValuationRequest": [
                1081
            ],
            "__typename": [
                946
            ]
        },
        "Note": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "entityId": [
                946
            ],
            "noteType": [
                563
            ],
            "noteTypeId": [
                946
            ],
            "authorId": [
                946
            ],
            "author": [
                155
            ],
            "note": [
                946
            ],
            "isAlert": [
                183
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NoteConnection": {
            "edges": [
                562
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "NoteEdge": {
            "cursor": [
                946
            ],
            "node": [
                560
            ],
            "__typename": [
                946
            ]
        },
        "NoteType": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "scope": [
                564
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NoteTypeScope": {},
        "NotificationAudience": {},
        "NotificationAudienceGroup": {},
        "NotificationCatalog": {
            "entries": [
                568
            ],
            "__typename": [
                946
            ]
        },
        "NotificationCatalogEntry": {
            "event": [
                574
            ],
            "audience": [
                565
            ],
            "displayName": [
                946
            ],
            "timing": [
                580
            ],
            "supportedChannels": [
                569
            ],
            "saleTypeVarying": [
                183
            ],
            "configurations": [
                570
            ],
            "__typename": [
                946
            ]
        },
        "NotificationChannel": {},
        "NotificationConfiguration": {
            "channel": [
                569
            ],
            "status": [
                571
            ],
            "on_InstantNotificationConfiguration": [
                459
            ],
            "on_ScheduledNotificationConfiguration": [
                805
            ],
            "__typename": [
                946
            ]
        },
        "NotificationConfigurationStatus": {},
        "NotificationEmailSender": {
            "fromEmail": [
                946
            ],
            "fromName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NotificationEmailSenderInput": {
            "fromEmail": [
                946
            ],
            "fromName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NotificationEvent": {},
        "NotificationIntegration": {
            "channel": [
                569
            ],
            "created": [
                946
            ],
            "timezone": [
                946
            ],
            "on_SendGridNotificationIntegration": [
                824
            ],
            "on_TwilioNotificationIntegration": [
                984
            ],
            "__typename": [
                946
            ]
        },
        "NotificationLeadTime": {
            "minutesBefore": [
                461
            ],
            "templates": [
                578
            ],
            "__typename": [
                946
            ]
        },
        "NotificationLeadTimeInput": {
            "minutesBefore": [
                461
            ],
            "templates": [
                579
            ],
            "__typename": [
                946
            ]
        },
        "NotificationTemplate": {
            "saleType": [
                794
            ],
            "templateId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NotificationTemplateInput": {
            "saleType": [
                794
            ],
            "templateId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "NotificationTiming": {},
        "Offer": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "accountId": [
                946
            ],
            "itemId": [
                946
            ],
            "item": [
                470
            ],
            "buyerUserId": [
                946
            ],
            "buyer": [
                1061
            ],
            "amount": [
                461
            ],
            "currency": [
                946
            ],
            "status": [
                585
            ],
            "message": [
                946
            ],
            "decidedByUserId": [
                946
            ],
            "decidedByActor": [
                582
            ],
            "awaitingParty": [
                584
            ],
            "counters": [
                583
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "expiresAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OfferActor": {},
        "OfferCounter": {
            "id": [
                445
            ],
            "party": [
                584
            ],
            "amount": [
                461
            ],
            "currency": [
                946
            ],
            "message": [
                946
            ],
            "createdByUserId": [
                946
            ],
            "created": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OfferParty": {},
        "OfferStatus": {},
        "OffersConnection": {
            "edges": [
                587
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "OffersEdge": {
            "cursor": [
                946
            ],
            "node": [
                581
            ],
            "__typename": [
                946
            ]
        },
        "OffersFilter": {
            "statuses": [
                585
            ],
            "itemId": [
                946
            ],
            "buyerUserId": [
                946
            ],
            "consignorUserId": [
                946
            ],
            "minAmount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "createdAfter": [
                946
            ],
            "createdBefore": [
                946
            ],
            "query": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OnboardPaymentAccountInput": {
            "sellerLocation": [
                821
            ],
            "type": [
                616
            ],
            "returnUrl": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OnboardPaymentAccountResponse": {
            "onboardingUrl": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OnlineBidOrigin": {
            "type": [
                169
            ],
            "__typename": [
                946
            ]
        },
        "OpenSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OrderConnection": {
            "edges": [
                594
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "OrderEdge": {
            "cursor": [
                946
            ],
            "node": [
                619
            ],
            "__typename": [
                946
            ]
        },
        "OrderLine": {
            "orderLineId": [
                445
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "orderLineType": [
                598
            ],
            "fees": [
                596
            ],
            "sellerFees": [
                596
            ],
            "platformFees": [
                597
            ],
            "item": [
                743
            ],
            "itemRequirements": [
                502
            ],
            "tax": [
                97
            ],
            "__typename": [
                946
            ]
        },
        "OrderLineFee": {
            "id": [
                445
            ],
            "description": [
                946
            ],
            "name": [
                946
            ],
            "amount": [
                461
            ],
            "isSystemDefined": [
                183
            ],
            "buyerPremiumId": [
                445
            ],
            "tax": [
                97
            ],
            "__typename": [
                946
            ]
        },
        "OrderLinePlatformFee": {
            "name": [
                946
            ],
            "amount": [
                461
            ],
            "chargedTo": [
                644
            ],
            "__typename": [
                946
            ]
        },
        "OrderLineType": {},
        "OrderPayment": {
            "id": [
                445
            ],
            "amount": [
                461
            ],
            "kind": [
                600
            ],
            "method": [
                601
            ],
            "status": [
                602
            ],
            "receivedOn": [
                946
            ],
            "reference": [
                946
            ],
            "createdAt": [
                946
            ],
            "recordedByHand": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "OrderPaymentKind": {},
        "OrderPaymentMethod": {},
        "OrderPaymentStatus": {},
        "OrderStatus": {},
        "OrganisationDetails": {
            "legalName": [
                946
            ],
            "registrationNumber": [
                946
            ],
            "vatNumber": [
                946
            ],
            "addressLine1": [
                946
            ],
            "addressLine2": [
                946
            ],
            "city": [
                946
            ],
            "region": [
                946
            ],
            "postalCode": [
                946
            ],
            "countryName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "OrganisationDetailsInput": {
            "legalName": [
                946
            ],
            "registrationNumber": [
                946
            ],
            "vatNumber": [
                946
            ],
            "addressLine1": [
                946
            ],
            "addressLine2": [
                946
            ],
            "city": [
                946
            ],
            "region": [
                946
            ],
            "postalCode": [
                946
            ],
            "countryName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Paddle": {
            "identifier": [
                946
            ],
            "userId": [
                946
            ],
            "user": [
                1061
            ],
            "type": [
                608
            ],
            "created": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PaddleBidOrigin": {
            "type": [
                169
            ],
            "__typename": [
                946
            ]
        },
        "PaddleType": {},
        "PageInfo": {
            "startCursor": [
                445
            ],
            "endCursor": [
                445
            ],
            "hasNextPage": [
                183
            ],
            "hasPreviousPage": [
                183
            ],
            "totalRecords": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "PaginationDirection": {},
        "Participant": {
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ParticipantsConnection": {
            "edges": [
                613
            ],
            "totalCount": [
                461
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ParticipantsEdge": {
            "cursor": [
                946
            ],
            "node": [
                611
            ],
            "__typename": [
                946
            ]
        },
        "PassLiveItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "transitionToUpcomingLot": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Payment": {
            "paymentId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "PaymentAccountType": {},
        "PaymentDetails": {
            "paymentProviderAccountId": [
                946
            ],
            "status": [
                622
            ],
            "accountFees": [
                4
            ],
            "__typename": [
                946
            ]
        },
        "PaymentMethod": {
            "on_Card": [
                202
            ],
            "__typename": [
                946
            ]
        },
        "PaymentOrder": {
            "id": [
                445
            ],
            "orderId": [
                445
            ],
            "title": [
                946
            ],
            "currency": [
                358
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "invoiceId": [
                946
            ],
            "invoiceNumber": [
                946
            ],
            "invoice": [
                463
            ],
            "dueAt": [
                946
            ],
            "paymentTermsDays": [
                461
            ],
            "total": [
                461
            ],
            "hammerTotal": [
                461
            ],
            "feesTotal": [
                461
            ],
            "buyersPremiumTotal": [
                461
            ],
            "taxTotal": [
                461
            ],
            "taxBands": [
                966
            ],
            "taxInLieuTotal": [
                461
            ],
            "marginScheme": [
                183
            ],
            "taxedAt": [
                976
            ],
            "taxProblem": [
                946
            ],
            "taxStale": [
                183
            ],
            "taxStaleReason": [
                946
            ],
            "amountPaid": [
                461
            ],
            "amountDue": [
                461
            ],
            "amountRefunded": [
                461
            ],
            "payments": [
                599
            ],
            "paymentId": [
                946
            ],
            "userId": [
                946
            ],
            "orderLines": [
                595
            ],
            "user": [
                1061
            ],
            "billingAddress": [
                544
            ],
            "shippingAddress": [
                544
            ],
            "buyerAddresses": [
                544
            ],
            "status": [
                603
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PaymentProviderCustomerInput": {
            "stripe": [
                948
            ],
            "stripeApp": [
                947
            ],
            "__typename": [
                946
            ]
        },
        "PaymentProviderSession": {
            "on_StripePaymentProviderSession": [
                951
            ],
            "__typename": [
                946
            ]
        },
        "PaymentProviderStatus": {},
        "Permission": {},
        "PhoneAddress": {
            "id": [
                946
            ],
            "phoneType": [
                641
            ],
            "phoneNumber": [
                946
            ],
            "label": [
                946
            ],
            "isPrimary": [
                183
            ],
            "verifiedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "PhoneBidOrigin": {
            "type": [
                169
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkAssignment": {
            "id": [
                445
            ],
            "itemId": [
                946
            ],
            "itemNumber": [
                461
            ],
            "saleRegistrationId": [
                445
            ],
            "saleRegistration": [
                761
            ],
            "saleItemRegistrationId": [
                445
            ],
            "bidderUserId": [
                946
            ],
            "lineNumber": [
                461
            ],
            "clerkName": [
                946
            ],
            "source": [
                627
            ],
            "reason": [
                636
            ],
            "suggestion": [
                638
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkAssignmentSource": {},
        "PhoneClerkHistoryEntry": {
            "bidderUserId": [
                946
            ],
            "staffProfileId": [
                445
            ],
            "clerkName": [
                946
            ],
            "saleId": [
                946
            ],
            "lastItemNumber": [
                461
            ],
            "lockedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkItemAssignments": {
            "itemId": [
                946
            ],
            "itemNumber": [
                461
            ],
            "assignments": [
                626
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkOverride": {
            "id": [
                445
            ],
            "bidderUserId": [
                946
            ],
            "itemId": [
                946
            ],
            "lineNumber": [
                461
            ],
            "note": [
                946
            ],
            "createdBy": [
                946
            ],
            "createdAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkPlan": {
            "id": [
                445
            ],
            "saleId": [
                946
            ],
            "version": [
                461
            ],
            "status": [
                635
            ],
            "generator": [
                632
            ],
            "model": [
                946
            ],
            "error": [
                946
            ],
            "staleness": [
                634
            ],
            "issues": [
                633
            ],
            "createdBy": [
                946
            ],
            "createdAt": [
                976
            ],
            "lockedBy": [
                946
            ],
            "lockedAt": [
                976
            ],
            "assignments": [
                626
            ],
            "byItem": [
                629
            ],
            "byLine": [
                640
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkPlanGenerator": {},
        "PhoneClerkPlanIssue": {
            "code": [
                946
            ],
            "message": [
                946
            ],
            "saleItemRegistrationIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkPlanStaleness": {
            "isStale": [
                183
            ],
            "uncoveredRegistrationCount": [
                461
            ],
            "removedRegistrationCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkPlanStatus": {},
        "PhoneClerkReason": {
            "code": [
                637
            ],
            "explanation": [
                946
            ],
            "evidenceAssignmentId": [
                445
            ],
            "evidenceSaleId": [
                946
            ],
            "rewritten": [
                183
            ],
            "actorUserId": [
                946
            ],
            "at": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "PhoneClerkReasonCode": {},
        "PhoneClerkSuggestion": {
            "lineNumber": [
                461
            ],
            "reason": [
                636
            ],
            "conflictingSaleItemRegistrationIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "PhoneLine": {
            "lineNumber": [
                461
            ],
            "label": [
                946
            ],
            "clerk": [
                925
            ],
            "displayName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PhoneLineAssignments": {
            "line": [
                639
            ],
            "assignments": [
                626
            ],
            "__typename": [
                946
            ]
        },
        "PhoneType": {},
        "PhotographyWorkflowStatus": {},
        "PhotographyWorkflowSummary": {
            "totalItems": [
                461
            ],
            "toPhotograph": [
                461
            ],
            "photographed": [
                461
            ],
            "uploaded": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "PlatformFeeChargedTo": {},
        "PostsaleAdvice": {
            "id": [
                445
            ],
            "saleId": [
                946
            ],
            "consignor": [
                283
            ],
            "consignments": [
                265
            ],
            "reportedSeparately": [
                183
            ],
            "revision": [
                461
            ],
            "status": [
                655
            ],
            "filename": [
                946
            ],
            "generatedAt": [
                976
            ],
            "generatedBy": [
                946
            ],
            "sentAt": [
                976
            ],
            "sentBy": [
                946
            ],
            "sentToEmail": [
                946
            ],
            "download": [
                397
            ],
            "__typename": [
                946
            ]
        },
        "PostsaleAdviceList": {
            "advices": [
                645
            ],
            "skipped": [
                654
            ],
            "__typename": [
                946
            ]
        },
        "PostsaleAdviceSendResult": {
            "postsaleAdviceId": [
                946
            ],
            "sent": [
                183
            ],
            "error": [
                946
            ],
            "advice": [
                645
            ],
            "__typename": [
                946
            ]
        },
        "PostsaleAdvicesConnection": {
            "edges": [
                649
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "PostsaleAdvicesEdge": {
            "cursor": [
                946
            ],
            "node": [
                645
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdvice": {
            "id": [
                445
            ],
            "saleId": [
                946
            ],
            "consignor": [
                283
            ],
            "consignments": [
                265
            ],
            "reportedSeparately": [
                183
            ],
            "revision": [
                461
            ],
            "status": [
                655
            ],
            "filename": [
                946
            ],
            "generatedAt": [
                976
            ],
            "generatedBy": [
                946
            ],
            "sentAt": [
                976
            ],
            "sentBy": [
                946
            ],
            "sentToEmail": [
                946
            ],
            "download": [
                397
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdviceList": {
            "advices": [
                650
            ],
            "skipped": [
                654
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdviceSendResult": {
            "presaleAdviceId": [
                946
            ],
            "sent": [
                183
            ],
            "error": [
                946
            ],
            "advice": [
                650
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdviceSkipReason": {},
        "PresaleAdviceSkippedItem": {
            "itemId": [
                946
            ],
            "reason": [
                653
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdviceStatus": {},
        "PresaleAdvicesConnection": {
            "edges": [
                657
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "PresaleAdvicesEdge": {
            "cursor": [
                946
            ],
            "node": [
                650
            ],
            "__typename": [
                946
            ]
        },
        "PreviewConsignmentContractInput": {
            "consignmentId": [
                946
            ],
            "currency": [
                358
            ],
            "__typename": [
                946
            ]
        },
        "PreviewSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Principal": {
            "id": [
                445
            ],
            "type": [
                661
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PrincipalType": {},
        "ProductVariant": {
            "id": [
                445
            ],
            "productId": [
                445
            ],
            "name": [
                946
            ],
            "sku": [
                946
            ],
            "price": [
                461
            ],
            "currencyCode": [
                549
            ],
            "stockOnHand": [
                461
            ],
            "enabled": [
                183
            ],
            "itemId": [
                445
            ],
            "itemType": [
                518
            ],
            "effectiveSchema": [
                527
            ],
            "type": [
                518
            ],
            "schema": [
                527
            ],
            "schemaId": [
                445
            ],
            "schemaData": [
                527
            ],
            "attributes": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "ProductVariantConnection": {
            "edges": [
                664
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ProductVariantEdge": {
            "cursor": [
                946
            ],
            "node": [
                662
            ],
            "__typename": [
                946
            ]
        },
        "ProductVariantLink": {
            "variantId": [
                445
            ],
            "productId": [
                445
            ],
            "productName": [
                946
            ],
            "variantName": [
                946
            ],
            "sku": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceipt": {
            "id": [
                445
            ],
            "consignmentId": [
                946
            ],
            "number": [
                946
            ],
            "items": [
                668
            ],
            "custody": [
                667
            ],
            "site": [
                918
            ],
            "siteLocation": [
                541
            ],
            "templateVersion": [
                461
            ],
            "filename": [
                946
            ],
            "issuedAt": [
                976
            ],
            "issuedBy": [
                946
            ],
            "lastSentAt": [
                976
            ],
            "lastSentBy": [
                946
            ],
            "lastSentTo": [
                946
            ],
            "sendCount": [
                461
            ],
            "download": [
                397
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceiptCustody": {},
        "PropertyReceiptItem": {
            "itemId": [
                946
            ],
            "lineNumber": [
                461
            ],
            "item": [
                469
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceiptLocationInput": {
            "inTransit": [
                183
            ],
            "site": [
                671
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceiptRef": {
            "id": [
                445
            ],
            "number": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceiptSiteInput": {
            "siteId": [
                946
            ],
            "locationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PropertyReceiptTemplate": {
            "id": [
                445
            ],
            "version": [
                461
            ],
            "title": [
                946
            ],
            "body": [
                946
            ],
            "createdAt": [
                976
            ],
            "createdBy": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "PublishPaymentOrderInput": {
            "orderId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "PublishSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Query": {
            "account": [
                2,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "supportedAggregators": [
                958
            ],
            "saleStatsDataCoverage": [
                779,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "saleStatsYoyGmv": [
                792,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "yearA": [
                        461,
                        "Int!"
                    ],
                    "yearB": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsMomGmv": [
                787,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "yearA": [
                        461,
                        "Int!"
                    ],
                    "monthA": [
                        461,
                        "Int!"
                    ],
                    "yearB": [
                        461,
                        "Int!"
                    ],
                    "monthB": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsSellThrough": [
                789,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsBidderEngagement": [
                776,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsDistinctWinners": [
                780,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsLotOutcomeSummary": [
                786,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsHammerVsEstimate": [
                783,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsClosingDayProfile": [
                777,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "saleStatsTopSales": [
                791,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "year": [
                        461,
                        "Int!"
                    ],
                    "limit": [
                        461
                    ]
                }
            ],
            "accounts": [
                2
            ],
            "countries": [
                295,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "accountCountries": [
                296,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "sales": [
                724,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        727
                    ]
                }
            ],
            "sale": [
                721,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "saleIdType": [
                        732
                    ]
                }
            ],
            "saleV2": [
                795,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ],
                    "saleIdType": [
                        732
                    ]
                }
            ],
            "salesV2": [
                796,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        727
                    ]
                }
            ],
            "departments": [
                385,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "saleGenres": [
                730,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "saleItem": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "saleItemByExternalId": [
                734,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "externalId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "apiKeys": [
                86,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "searchKey": [
                808,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "apiTokens": [
                92,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "actionHookSubscriptions": [
                12,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "attributionChannels": [
                147,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "attributionSources": [
                148,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "noteTypes": [
                563,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "itemRequirements": [
                501,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "shippingProfiles": [
                911,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "shippingZones": [
                915,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "shippingEstimate": [
                906,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        907,
                        "ShippingEstimateInput!"
                    ]
                }
            ],
            "notificationIntegrations": [
                575,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "aggregatorIntegrations": [
                62,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "atgIncrementSets": [
                60,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "saleAggregatorSync": [
                74,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "platform": [
                        70,
                        "AggregatorPlatform!"
                    ]
                }
            ],
            "revealSendGridNotificationIntegrationApiKey": [
                946,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "notificationCatalog": [
                567,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "workflowScheduleOffsets": [
                1100,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "cataloguingWorkflowSummaryForSale": [
                204,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "auctionNotices": [
                151,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "photographyWorkflowSummaryForSale": [
                643,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "itemCataloguingReadiness": [
                472,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "itemId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "saleItemsRequiredFieldStatus": [
                749,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "itemIds": [
                        445,
                        "[ID!]"
                    ]
                }
            ],
            "actionHookLogs": [
                9,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        7
                    ]
                }
            ],
            "item": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "itemByExternalId": [
                469,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "externalId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "items": [
                524,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "itemsFilter": [
                        526,
                        "ItemsFilter!"
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "consignment": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignmentId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "couriers": [
                298,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "query": [
                        946
                    ],
                    "first": [
                        461
                    ]
                }
            ],
            "consignmentByShortId": [
                265,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "shortId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignmentLine": [
                277,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignmentNumber": [
                        461,
                        "Int!"
                    ],
                    "lineNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "entityNumberSettings": [
                414,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "inventoryNumberSettings": [
                462,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "consignmentContract": [
                267,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "contractId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "presaleAdvices": [
                651,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignorPresaleAdvices": [
                656,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignorUserId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "postsaleAdvices": [
                646,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignorPostsaleAdvices": [
                648,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignorUserId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "consignmentContractPlaceholders": [
                293,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignmentContractTemplateStarter": [
                946,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignmentContractTemplateVersion": [
                272,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ]
                }
            ],
            "consignments": [
                281,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "appraisal": [
                110,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appraisalId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "appraisalItem": [
                121,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appraisalId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "appraisalLine": [
                121,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "appraisalNumber": [
                        461,
                        "Int!"
                    ],
                    "lineNumber": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "suggestContent": [
                290,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "input": [
                        953,
                        "SuggestContentInput!"
                    ]
                }
            ],
            "appraisals": [
                131,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "appraisalDocumentTemplate": [
                118,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "type": [
                        129,
                        "AppraisalType!"
                    ]
                }
            ],
            "appraisalDocumentTemplateVersions": [
                118,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "type": [
                        129,
                        "AppraisalType!"
                    ]
                }
            ],
            "appraisalDocumentPlaceholders": [
                293,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "propertyReceiptTemplate": [
                672,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "propertyReceiptTemplateVersions": [
                672,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "propertyReceiptTemplateVersion": [
                672,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "version": [
                        461,
                        "Int!"
                    ]
                }
            ],
            "propertyReceiptPlaceholders": [
                293,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "propertyReceipt": [
                666,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "receiptId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "valuationRequestSettings": [
                1086,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "valuationRequests": [
                1089,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        1084
                    ]
                }
            ],
            "valuationRequest": [
                1081,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "conditionReportRequests": [
                262,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        255
                    ]
                }
            ],
            "conditionReportRequest": [
                250,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "appointmentSettings": [
                106,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "appointments": [
                109,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        104
                    ],
                    "order": [
                        105
                    ]
                }
            ],
            "appointment": [
                98,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "site": [
                918,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "siteId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "sites": [
                921,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "location": [
                541,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "locationId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "locations": [
                542,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "siteId": [
                        946
                    ],
                    "includeArchived": [
                        183
                    ]
                }
            ],
            "consignorItems": [
                524,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignorUserId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "itemOfferConfig": [
                493,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "offer": [
                581,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "offerId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "itemOffers": [
                586,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "itemId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "status": [
                        585
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "offers": [
                586,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "filter": [
                        588
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "bids": [
                179,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "filter": [
                        181
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "salesAggregate": [
                802,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "userBidActivity": [
                1054,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        1056
                    ],
                    "direction": [
                        610
                    ],
                    "orderBy": [
                        166
                    ]
                }
            ],
            "user": [
                1050,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        946,
                        "String!"
                    ],
                    "idType": [
                        1058,
                        "UserIdType!"
                    ]
                }
            ],
            "clientNumberSettings": [
                241,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "saleNumberSettings": [
                759,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "orders": [
                593,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "before": [
                        946
                    ],
                    "last": [
                        461
                    ]
                }
            ],
            "order": [
                619,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "orderId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "userOrders": [
                593,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userID": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "before": [
                        946
                    ],
                    "last": [
                        461
                    ]
                }
            ],
            "statements": [
                932,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "filter": [
                        935
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "statement": [
                931,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "invoiceSettings": [
                466,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "saleRegistrations": [
                770,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        772
                    ],
                    "direction": [
                        610
                    ],
                    "sortByField": [
                        767
                    ]
                }
            ],
            "image": [
                457,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        946,
                        "String!"
                    ],
                    "idType": [
                        453,
                        "ImageIdType!"
                    ]
                }
            ],
            "asset": [
                136,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "assetId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "assets": [
                137,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "contentTypes": [
                        946,
                        "[String!]"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "users": [
                1080,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "consignorFollowers": [
                1080,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignorId": [
                        445,
                        "ID!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "userFollowing": [
                1080,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        445,
                        "ID!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "consignorFollowerCount": [
                461,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "consignorId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "saleRegistrationPolicies": [
                763,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "last": [
                        461
                    ],
                    "before": [
                        946
                    ]
                }
            ],
            "saleRegistrationPolicySchema": [
                211,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "validateSaleRegistrationPolicyRule": [
                216,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "rule": [
                        946,
                        "String!"
                    ]
                }
            ],
            "search": [
                810,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "type": [
                        813,
                        "SearchType!"
                    ],
                    "query": [
                        946,
                        "String!"
                    ],
                    "first": [
                        461
                    ],
                    "page": [
                        461
                    ],
                    "queryBy": [
                        946,
                        "[String!]"
                    ],
                    "orderBy": [
                        946
                    ],
                    "filterBy": [
                        946
                    ]
                }
            ],
            "geoLookup": [
                432,
                {
                    "ip": [
                        946
                    ]
                }
            ],
            "dashboardMembers": [
                360,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "dashboardUserRoles": [
                362,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "userId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "currentUser": [
                359,
                {
                    "accountId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "category": [
                205,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "categoryId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "categories": [
                206,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "parentId": [
                        445
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "itemTypes": [
                523,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "parentId": [
                        445
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "schemas": [
                523,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "parentId": [
                        445
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "schemaNamespaces": [
                807,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "creator": [
                353,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "creatorId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "creators": [
                354,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "parentId": [
                        445
                    ],
                    "includeChildren": [
                        183
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "staffProfile": [
                925,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "staffProfileId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "staffProfiles": [
                926,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "departmentId": [
                        445
                    ],
                    "itemTypeId": [
                        445
                    ],
                    "isPhoneClerk": [
                        183
                    ]
                }
            ],
            "staffProfileSchema": [
                527,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "suggestPhoneClerk": [
                638,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleItemRegistrationId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "phoneClerkPlan": [
                631,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "id": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "phoneClerkHistory": [
                628,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "bidderUserId": [
                        946,
                        "String!"
                    ]
                }
            ],
            "affiliate": [
                40,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "affiliateId": [
                        445,
                        "ID!"
                    ]
                }
            ],
            "affiliates": [
                41,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        48
                    ]
                }
            ],
            "affiliateReport": [
                44,
                {
                    "accountId": [
                        445,
                        "ID!"
                    ],
                    "input": [
                        46,
                        "AffiliateReportInput!"
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "RangeRule": {
            "highRange": [
                461
            ],
            "lowRange": [
                461
            ],
            "step": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "RangeRuleInput": {
            "highRange": [
                461
            ],
            "lowRange": [
                461
            ],
            "step": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "RecalculateOrderInput": {
            "tax": [
                183
            ],
            "fees": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "RecalculateOrdersInput": {
            "saleId": [
                445
            ],
            "tax": [
                183
            ],
            "fees": [
                183
            ],
            "after": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RecalculateOrdersResult": {
            "examined": [
                461
            ],
            "computed": [
                461
            ],
            "unresolved": [
                461
            ],
            "skippedLocked": [
                461
            ],
            "failed": [
                461
            ],
            "problems": [
                681
            ],
            "next": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RecalculateProblem": {
            "orderId": [
                445
            ],
            "problem": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RecordConsignmentContractSignatureInput": {
            "consignmentId": [
                946
            ],
            "contractId": [
                946
            ],
            "signedAt": [
                976
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RecordOrderPaymentInput": {
            "amount": [
                461
            ],
            "receivedOn": [
                946
            ],
            "reference": [
                946
            ],
            "method": [
                601
            ],
            "__typename": [
                946
            ]
        },
        "RecordStatementPayoutInput": {
            "expectedAmount": [
                461
            ],
            "paidOn": [
                946
            ],
            "reference": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RegisterUserPaddleInput": {
            "saleId": [
                946
            ],
            "paddleIdentifier": [
                946
            ],
            "type": [
                608
            ],
            "email": [
                946
            ],
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RejectSaleRegistrationInput": {
            "registrationId": [
                946
            ],
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RelatedParty": {
            "party": [
                1050
            ],
            "partyHoldsRole": [
                183
            ],
            "relationship": [
                243
            ],
            "__typename": [
                946
            ]
        },
        "RemoveAppraisalClientsInput": {
            "appraisalId": [
                946
            ],
            "clientUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveAppraisalStaffInput": {
            "appraisalId": [
                946
            ],
            "staffUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveConsignmentStaffInput": {
            "consignmentId": [
                946
            ],
            "consignmentStaffUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveConsignorsInput": {
            "consignmentId": [
                946
            ],
            "consignorUserIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveDashboardUserRoleInput": {
            "userId": [
                946
            ],
            "role": [
                361
            ],
            "__typename": [
                946
            ]
        },
        "RemovePackagingInput": {
            "itemId": [
                946
            ],
            "packagingIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemovePaddleFromSaleInput": {
            "saleId": [
                946
            ],
            "paddleIdentifier": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveSaleItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveSpecificationsInput": {
            "itemId": [
                946
            ],
            "specificationIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveStatementChargeInput": {
            "lineChargeId": [
                445
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveTagFromItemInput": {
            "itemId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveTagFromSaleItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveTagFromUserInput": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveTagFromUsersPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "failures": [
                1076
            ],
            "__typename": [
                946
            ]
        },
        "RemoveUserPaymentMethodInput": {
            "userId": [
                946
            ],
            "paymentMethodId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RemoveUserPaymentMethodPayload": {
            "removedPaymentMethodId": [
                946
            ],
            "paymentMethods": [
                618
            ],
            "defaultPaymentMethod": [
                618
            ],
            "__typename": [
                946
            ]
        },
        "RenameAttributionChannelInput": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RenameAttributionSourceInput": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RenameNoteTypeInput": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ReorderHighlightedItemsInput": {
            "saleId": [
                946
            ],
            "itemIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ReorderImagesInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "imageType": [
                456
            ],
            "imageOrderChanges": [
                455
            ],
            "kind": [
                454
            ],
            "__typename": [
                946
            ]
        },
        "ReorderItemImages": {
            "itemId": [
                946
            ],
            "imageOrderChanges": [
                455
            ],
            "__typename": [
                946
            ]
        },
        "ReserveAutoBidMethod": {},
        "ReserveStatus": {},
        "ReserveType": {},
        "ResetSaleFeesInput": {
            "saleId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ResyncSaleAggregatorInput": {
            "saleId": [
                445
            ],
            "platform": [
                70
            ],
            "__typename": [
                946
            ]
        },
        "RetryActionHookInput": {
            "id": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "RevertDirectSellInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "buyerUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RevokeApiKeyInput": {
            "apiKeyId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RevokeApiTokenInput": {
            "apiTokenId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "RotateAtgAggregatorIntegrationCredentialsInput": {
            "credentials": [
                51
            ],
            "__typename": [
                946
            ]
        },
        "RotateSendGridNotificationIntegrationApiKeyInput": {
            "apiKey": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Sale": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "type": [
                794
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "currency": [
                946
            ],
            "status": [
                793
            ],
            "saleFormat": [
                728
            ],
            "items": [
                755,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        739
                    ],
                    "order": [
                        496
                    ]
                }
            ],
            "incrementTable": [
                163
            ],
            "dates": [
                725
            ],
            "participants": [
                612,
                {
                    "take": [
                        461
                    ],
                    "cursor": [
                        946
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "sequenceNumber": [
                461
            ],
            "saleNumber": [
                461
            ],
            "saleCode": [
                946
            ],
            "closingMethod": [
                246
            ],
            "closingTimeCountdown": [
                461
            ],
            "images": [
                451
            ],
            "themeType": [
                461
            ],
            "slug": [
                946
            ],
            "websiteUrl": [
                946
            ],
            "reserveAutoBidMethod": [
                710
            ],
            "isTestSale": [
                183
            ],
            "printedCatalogue": [
                183
            ],
            "workflowSchedule": [
                1097
            ],
            "bastaBidClient": [
                183
            ],
            "hidden": [
                183
            ],
            "paddles": [
                606
            ],
            "liveStream": [
                416
            ],
            "liveVideoStream": [
                538
            ],
            "liveItem": [
                537,
                {
                    "itemOrderInput": [
                        496
                    ]
                }
            ],
            "saleBidsCounts": [
                461
            ],
            "sumOfHighestBids": [
                461
            ],
            "statistics": [
                775
            ],
            "bidRestrictions": [
                173
            ],
            "registrations": [
                770,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        771
                    ],
                    "direction": [
                        610
                    ],
                    "sortByField": [
                        767
                    ]
                }
            ],
            "registrationPolicies": [
                763,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "last": [
                        461
                    ],
                    "before": [
                        946
                    ]
                }
            ],
            "orders": [
                593,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "before": [
                        946
                    ],
                    "last": [
                        461
                    ]
                }
            ],
            "externalId": [
                946
            ],
            "location": [
                946
            ],
            "metafields": [
                552,
                {
                    "input": [
                        436,
                        "GetMetafieldsInput!"
                    ]
                }
            ],
            "metafield": [
                552,
                {
                    "input": [
                        435,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "highlighted": [
                440
            ],
            "saleItemClosingSchedule": [
                736
            ],
            "feeRules": [
                421
            ],
            "hasDefaultSaleFees": [
                183
            ],
            "buyerPremiums": [
                190,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        192
                    ]
                }
            ],
            "watchlist": [
                798,
                {
                    "input": [
                        801
                    ]
                }
            ],
            "categories": [
                205
            ],
            "departments": [
                384
            ],
            "saleGenre": [
                729
            ],
            "site": [
                918
            ],
            "viewingTimes": [
                946
            ],
            "buyersNotes": [
                946
            ],
            "feesApplyInfo": [
                946
            ],
            "saleContact": [
                360
            ],
            "sectionMarkers": [
                814
            ],
            "itemsMissingDisplayNumberCount": [
                461
            ],
            "phoneClerks": [
                639
            ],
            "phoneClerkConfig": [
                760
            ],
            "phoneClerkPlan": [
                631
            ],
            "lockedPhoneClerkPlan": [
                631
            ],
            "phoneClerkOverrides": [
                630
            ],
            "__typename": [
                946
            ]
        },
        "SaleActivity": {
            "on_Sale": [
                721
            ],
            "on_SaleItem": [
                734
            ],
            "on_SaleLiveStreamUpdate": [
                757
            ],
            "on_Node": [
                559
            ],
            "on_SaleV2": [
                795
            ],
            "__typename": [
                946
            ]
        },
        "SaleBanner": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "status": [
                793
            ],
            "type": [
                794
            ],
            "currency": [
                946
            ],
            "closingMethod": [
                246
            ],
            "dates": [
                725
            ],
            "hidden": [
                183
            ],
            "slug": [
                946
            ],
            "createdTimestamp": [
                461
            ],
            "reserveAutoBidMethod": [
                710
            ],
            "bastaBidClient": [
                183
            ],
            "images": [
                451
            ],
            "externalId": [
                946
            ],
            "location": [
                946
            ],
            "isTestSale": [
                183
            ],
            "saleNumber": [
                461
            ],
            "saleCode": [
                946
            ],
            "statistics": [
                775
            ],
            "__typename": [
                946
            ]
        },
        "SaleConnection": {
            "edges": [
                804
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleDates": {
            "closingDate": [
                946
            ],
            "openDate": [
                946
            ],
            "liveDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleDatesInput": {
            "closingDate": [
                946
            ],
            "openDate": [
                946
            ],
            "liveDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleFilter": {
            "statuses": [
                793
            ],
            "showTestSales": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SaleFormat": {},
        "SaleGenre": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "archivedAt": [
                946
            ],
            "isPublic": [
                183
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "buyerPremiums": [
                190,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        192
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "SaleGenreConnection": {
            "edges": [
                731
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleGenreEdge": {
            "node": [
                729
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleIDType": {},
        "SaleImageAssociation": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItem": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "conditionReport": [
                247
            ],
            "conditionReportRequesterCount": [
                461
            ],
            "amendment": [
                735
            ],
            "totalBids": [
                461
            ],
            "description": [
                946
            ],
            "cataloguingWorkflowStatus": [
                203
            ],
            "photographyWorkflowStatus": [
                642
            ],
            "titleTemplateOverride": [
                946
            ],
            "subTitleTemplateOverride": [
                946
            ],
            "descriptionTemplateOverride": [
                946
            ],
            "currentBid": [
                461
            ],
            "currentMaxBid": [
                461
            ],
            "currency": [
                946
            ],
            "leaderId": [
                946
            ],
            "saleId": [
                946
            ],
            "bids": [
                161,
                {
                    "collapseSequentialUserBids": [
                        183
                    ]
                }
            ],
            "reserve": [
                461
            ],
            "startingBid": [
                461
            ],
            "incrementTable": [
                163
            ],
            "status": [
                515
            ],
            "estimates": [
                415
            ],
            "itemNumber": [
                461
            ],
            "dates": [
                473
            ],
            "allowedBidTypes": [
                176
            ],
            "images": [
                451
            ],
            "slug": [
                946
            ],
            "websiteUrl": [
                946
            ],
            "paymentOrder": [
                619
            ],
            "paymentOrders": [
                619
            ],
            "hidden": [
                183
            ],
            "preview": [
                183
            ],
            "nextAsks": [
                461,
                {
                    "iterations": [
                        461
                    ]
                }
            ],
            "reserveMet": [
                183
            ],
            "notifications": [
                491
            ],
            "tags": [
                946
            ],
            "tagsV2": [
                963
            ],
            "reserveStatus": [
                711
            ],
            "itemResult": [
                510
            ],
            "reserveType": [
                712
            ],
            "externalId": [
                946
            ],
            "displayNumber": [
                946
            ],
            "highlight": [
                476
            ],
            "metadata": [
                486
            ],
            "itemType": [
                518
            ],
            "effectiveSchema": [
                527
            ],
            "type": [
                518
            ],
            "schema": [
                527
            ],
            "schemaId": [
                445
            ],
            "schemaData": [
                527
            ],
            "attributes": [
                527
            ],
            "closingTimeCountdown": [
                461
            ],
            "specifications": [
                513
            ],
            "specificationsV2": [
                513
            ],
            "packaging": [
                497
            ],
            "registrations": [
                748,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "filter": [
                        747
                    ]
                }
            ],
            "feeRules": [
                421
            ],
            "location": [
                946
            ],
            "site": [
                918
            ],
            "siteLocation": [
                541
            ],
            "consignment": [
                265
            ],
            "metafields": [
                552,
                {
                    "input": [
                        436,
                        "GetMetafieldsInput!"
                    ]
                }
            ],
            "metafield": [
                552,
                {
                    "input": [
                        435,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "watchlist": [
                751,
                {
                    "input": [
                        754
                    ]
                }
            ],
            "watcherCount": [
                461
            ],
            "categories": [
                205
            ],
            "creators": [
                353
            ],
            "arr": [
                183
            ],
            "requirements": [
                502
            ],
            "requirementsLockedAt": [
                946
            ],
            "offerConfig": [
                493
            ],
            "offers": [
                586,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "status": [
                        585
                    ],
                    "direction": [
                        610
                    ]
                }
            ],
            "buyNowConfig": [
                471
            ],
            "offerEnabled": [
                183
            ],
            "buyNowEnabled": [
                183
            ],
            "directSell": [
                388
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "buyerPremiums": [
                190,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        192
                    ]
                }
            ],
            "buyerPremiumsFixedAt": [
                976
            ],
            "hammerTaxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemAmendment": {
            "amendment": [
                946
            ],
            "updated": [
                946
            ],
            "updatedBy": [
                155
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemClosingSchedule": {
            "type": [
                738
            ],
            "staggered": [
                928
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemClosingScheduleInput": {
            "type": [
                738
            ],
            "staggered": [
                929
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemClosingScheduleType": {},
        "SaleItemFilter": {
            "statuses": [
                515
            ],
            "showHiddenItems": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemImageAssociation": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "kind": [
                454
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemInput": {
            "saleId": [
                946
            ],
            "bidIncrementTable": [
                164
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "startingBid": [
                461
            ],
            "valuationAmount": [
                461
            ],
            "valuationCurrency": [
                946
            ],
            "reserve": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "ItemNumber": [
                461
            ],
            "allowedBidTypes": [
                176
            ],
            "openDate": [
                946
            ],
            "closingDate": [
                946
            ],
            "slug": [
                946
            ],
            "closingTimeCountdown": [
                461
            ],
            "hidden": [
                183
            ],
            "tags": [
                946
            ],
            "specifications": [
                514
            ],
            "externalId": [
                946
            ],
            "displayNumber": [
                946
            ],
            "highlight": [
                477
            ],
            "metafields": [
                554
            ],
            "reserveType": [
                712
            ],
            "schemaId": [
                445
            ],
            "schemaData": [
                527
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemLink": {
            "saleId": [
                445
            ],
            "saleItemId": [
                445
            ],
            "saleTitle": [
                946
            ],
            "saleStatus": [
                793
            ],
            "itemNumber": [
                461
            ],
            "displayNumber": [
                946
            ],
            "saleItemStatus": [
                515
            ],
            "saleItemTitle": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemOrItem": {
            "on_SaleItem": [
                734
            ],
            "on_Item": [
                469
            ],
            "on_Node": [
                559
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRefInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRegistration": {
            "id": [
                445
            ],
            "saleRegistration": [
                761
            ],
            "saleItem": [
                734
            ],
            "createdAt": [
                946
            ],
            "preferredPhoneNumber": [
                624
            ],
            "alternativePhoneNumbers": [
                624
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRegistrationEdge": {
            "node": [
                745
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRegistrationFilter": {
            "types": [
                769
            ],
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRegistrationsConnection": {
            "edges": [
                746
            ],
            "pageInfo": [
                609
            ],
            "totalCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemRequiredFieldStatus": {
            "itemId": [
                445
            ],
            "found": [
                183
            ],
            "noItemType": [
                183
            ],
            "missingRequiredFields": [
                556
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemSlug": {
            "id": [
                445
            ],
            "slug": [
                946
            ],
            "accountHandle": [
                946
            ],
            "accountId": [
                946
            ],
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "sale": [
                721
            ],
            "saleItem": [
                734
            ],
            "account": [
                2
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemWatchlistConnection": {
            "edges": [
                752
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemWatchlistEdge": {
            "cursor": [
                946
            ],
            "node": [
                753
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemWatchlistEntry": {
            "id": [
                445
            ],
            "userId": [
                946
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemWatchlistInput": {
            "first": [
                461
            ],
            "after": [
                946
            ],
            "direction": [
                610
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemsConnection": {
            "edges": [
                756
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleItemsEdge": {
            "cursor": [
                946
            ],
            "node": [
                734
            ],
            "__typename": [
                946
            ]
        },
        "SaleLiveStreamUpdate": {
            "currentViewers": [
                461
            ],
            "observedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleMetrics": {
            "totalItems": [
                461
            ],
            "itemsOverReserve": [
                461
            ],
            "itemsWithBids": [
                461
            ],
            "totalBids": [
                461
            ],
            "uniqueBidders": [
                461
            ],
            "highEstimateSum": [
                461
            ],
            "lowEstimateSum": [
                461
            ],
            "currentBidOverReserveTotal": [
                461
            ],
            "currentBidTotal": [
                461
            ],
            "soldHammerTotal": [
                461
            ],
            "expectedHammerTotal": [
                461
            ],
            "maxBidsTotal": [
                461
            ],
            "itemsOverReservePercentage": [
                425
            ],
            "itemsWithBidsPercentage": [
                425
            ],
            "averageBidsPerItem": [
                425
            ],
            "hiddenItems": [
                461
            ],
            "highestBid": [
                439
            ],
            "bidderEngagement": [
                425
            ],
            "dailyBidCounts": [
                774
            ],
            "calculatedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleNumberSettings": {
            "nextSaleNumber": [
                461
            ],
            "highestAssignedSaleNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SalePhoneClerkConfig": {
            "itemGap": [
                461
            ],
            "planningNotes": [
                946
            ],
            "updatedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistration": {
            "id": [
                445
            ],
            "account": [
                2
            ],
            "sale": [
                721
            ],
            "userId": [
                946
            ],
            "type": [
                769
            ],
            "identifier": [
                946
            ],
            "status": [
                768
            ],
            "rejectedReason": [
                946
            ],
            "createdAt": [
                946
            ],
            "userProfile": [
                1061
            ],
            "policyResults": [
                766
            ],
            "preferredPhoneNumber": [
                624
            ],
            "alternativePhoneNumbers": [
                624
            ],
            "itemRegistrations": [
                748
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationEdge": {
            "node": [
                761
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationPoliciesConnection": {
            "edges": [
                765
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationPolicy": {
            "id": [
                445
            ],
            "code": [
                946
            ],
            "description": [
                946
            ],
            "rule": [
                946
            ],
            "isDefault": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationPolicyEdge": {
            "node": [
                764
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationPolicyResult": {
            "code": [
                946
            ],
            "passed": [
                183
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationSortByField": {},
        "SaleRegistrationStatus": {},
        "SaleRegistrationType": {},
        "SaleRegistrationsConnection": {
            "edges": [
                762
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationsForSaleFilter": {
            "types": [
                769
            ],
            "statuses": [
                768
            ],
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleRegistrationsQueryFilter": {
            "saleIds": [
                946
            ],
            "userIds": [
                946
            ],
            "types": [
                769
            ],
            "statuses": [
                768
            ],
            "__typename": [
                946
            ]
        },
        "SaleSlug": {
            "id": [
                445
            ],
            "slug": [
                946
            ],
            "accountHandle": [
                946
            ],
            "accountId": [
                946
            ],
            "saleId": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "sale": [
                721
            ],
            "account": [
                2
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatisticBidCounts": {
            "date": [
                946
            ],
            "bidCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatistics": {
            "saleMetrics": [
                758
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsBidderEngagement": {
            "lotCount": [
                461
            ],
            "avgUniqueBiddersPerLot": [
                425
            ],
            "maxUniqueBiddersPerLot": [
                461
            ],
            "avgBidsPerLot": [
                425
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsClosingDayProfile": {
            "rows": [
                778
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsClosingDayRow": {
            "dayOfWeek": [
                461
            ],
            "lotCount": [
                461
            ],
            "avgBidsPerLot": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsDataCoverage": {
            "hasData": [
                183
            ],
            "minDateKey": [
                461
            ],
            "maxDateKey": [
                461
            ],
            "lotCount": [
                461
            ],
            "distinctCurrencies": [
                461
            ],
            "lastProjectedAt": [
                946
            ],
            "backfillDone": [
                183
            ],
            "caveats": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsDistinctWinners": {
            "rows": [
                781
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsDistinctWinnersRow": {
            "currency": [
                946
            ],
            "distinctWinners": [
                461
            ],
            "repeatWinners": [
                461
            ],
            "repeatBuyerShare": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsGmvPoint": {
            "currency": [
                946
            ],
            "year": [
                461
            ],
            "gmv": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsHammerVsEstimate": {
            "rows": [
                784
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsHammerVsEstimateRow": {
            "currency": [
                946
            ],
            "scoredLots": [
                461
            ],
            "totalHammer": [
                461
            ],
            "totalMidEstimate": [
                461
            ],
            "avgHammerToMidRatio": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsLotOutcomeRow": {
            "currency": [
                946
            ],
            "sold": [
                461
            ],
            "unsold": [
                461
            ],
            "total": [
                461
            ],
            "sellThrough": [
                425
            ],
            "reserveMetRate": [
                425
            ],
            "soldViaAuction": [
                461
            ],
            "soldViaOffer": [
                461
            ],
            "soldViaBuyNow": [
                461
            ],
            "auctionShare": [
                425
            ],
            "offerShare": [
                425
            ],
            "buyNowShare": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsLotOutcomeSummary": {
            "rows": [
                785
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsMomGmv": {
            "rows": [
                788
            ],
            "caveats": [
                946
            ],
            "dayOfMonthCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsMonthlyGmvPoint": {
            "currency": [
                946
            ],
            "year": [
                461
            ],
            "month": [
                461
            ],
            "gmv": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsSellThrough": {
            "sold": [
                461
            ],
            "total": [
                461
            ],
            "sellThrough": [
                425
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsTopSaleRow": {
            "currency": [
                946
            ],
            "rank": [
                461
            ],
            "saleId": [
                445
            ],
            "title": [
                946
            ],
            "gmv": [
                461
            ],
            "sold": [
                461
            ],
            "total": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsTopSales": {
            "rows": [
                790
            ],
            "caveats": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatsYoyGmv": {
            "rows": [
                782
            ],
            "caveats": [
                946
            ],
            "dayOfYearCutoff": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SaleStatus": {},
        "SaleType": {},
        "SaleV2": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "currency": [
                946
            ],
            "status": [
                793
            ],
            "dates": [
                725
            ],
            "saleFormat": [
                728
            ],
            "on_DutchSale": [
                408
            ],
            "on_Sale": [
                721
            ],
            "__typename": [
                946
            ]
        },
        "SaleV2Connection": {
            "edges": [
                797
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleV2Edge": {
            "cursor": [
                946
            ],
            "node": [
                795
            ],
            "__typename": [
                946
            ]
        },
        "SaleWatchlistConnection": {
            "edges": [
                799
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SaleWatchlistEdge": {
            "cursor": [
                946
            ],
            "node": [
                800
            ],
            "__typename": [
                946
            ]
        },
        "SaleWatchlistEntry": {
            "id": [
                445
            ],
            "userId": [
                946
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SaleWatchlistInput": {
            "first": [
                461
            ],
            "after": [
                946
            ],
            "direction": [
                610
            ],
            "__typename": [
                946
            ]
        },
        "SalesAggregate": {
            "open": [
                461
            ],
            "closing": [
                461
            ],
            "closed": [
                461
            ],
            "published": [
                461
            ],
            "unpublished": [
                461
            ],
            "preview": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SalesAggregateInput": {
            "accountId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SalesEdge": {
            "cursor": [
                946
            ],
            "node": [
                721
            ],
            "__typename": [
                946
            ]
        },
        "ScheduledNotificationConfiguration": {
            "channel": [
                569
            ],
            "status": [
                571
            ],
            "audienceGroups": [
                566
            ],
            "leadTimes": [
                576
            ],
            "sender": [
                572
            ],
            "replyToEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ScheduledNotificationConfigurationInput": {
            "audienceGroups": [
                566
            ],
            "leadTimes": [
                577
            ],
            "sender": [
                573
            ],
            "replyToEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SchemaNamespace": {
            "namespace": [
                946
            ],
            "accountId": [
                946
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SearchKey": {
            "key": [
                946
            ],
            "collections": [
                946
            ],
            "expiration": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SearchPageInfo": {
            "currentPage": [
                461
            ],
            "perPage": [
                461
            ],
            "totalPages": [
                461
            ],
            "totalCount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SearchResultConnection": {
            "edges": [
                811
            ],
            "pageInfo": [
                809
            ],
            "resultCount": [
                461
            ],
            "facets": [
                417
            ],
            "__typename": [
                946
            ]
        },
        "SearchResultEdge": {
            "node": [
                812
            ],
            "__typename": [
                946
            ]
        },
        "SearchResultItem": {
            "on_User": [
                1050
            ],
            "on_SaleRegistration": [
                761
            ],
            "on_SaleItem": [
                734
            ],
            "on_SaleBanner": [
                723
            ],
            "on_Item": [
                469
            ],
            "on_Offer": [
                581
            ],
            "on_Image": [
                451
            ],
            "on_Video": [
                1090
            ],
            "on_Document": [
                392
            ],
            "on_Activity": [
                15
            ],
            "on_ConsignmentBanner": [
                266
            ],
            "on_AppraisalBanner": [
                111
            ],
            "on_InvoiceBanner": [
                464
            ],
            "on_Node": [
                559
            ],
            "on_Asset": [
                136
            ],
            "__typename": [
                946
            ]
        },
        "SearchType": {},
        "SectionMarker": {
            "id": [
                445
            ],
            "title": [
                946
            ],
            "summary": [
                946
            ],
            "fromItemNumber": [
                461
            ],
            "toItemNumber": [
                461
            ],
            "imageAssetId": [
                946
            ],
            "imageUrl": [
                946
            ],
            "isFeaturedSelection": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SellLiveItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "transitionToUpcomingLot": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SellLiveItemToBidError": {
            "error": [
                946
            ],
            "errorCode": [
                817
            ],
            "__typename": [
                946
            ]
        },
        "SellLiveItemToBidErrorCode": {},
        "SellLiveItemToBidInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "bidId": [
                946
            ],
            "transitionToUpcomingLot": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SellLiveItemToBidResult": {
            "on_SellLiveItemToBidSuccess": [
                820
            ],
            "on_SellLiveItemToBidError": [
                816
            ],
            "__typename": [
                946
            ]
        },
        "SellLiveItemToBidSuccess": {
            "saleItem": [
                734
            ],
            "__typename": [
                946
            ]
        },
        "SellerLocation": {},
        "SellerTerms": {
            "accepted_by": [
                946
            ],
            "accepted_date": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SendConsignmentContractInput": {
            "consignmentId": [
                946
            ],
            "contractId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SendGridNotificationIntegration": {
            "channel": [
                569
            ],
            "created": [
                946
            ],
            "timezone": [
                946
            ],
            "fromEmail": [
                946
            ],
            "fromName": [
                946
            ],
            "replyToEmail": [
                946
            ],
            "accountNotificationEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SendPostsaleAdvicesInput": {
            "postsaleAdviceIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SendPostsaleAdvicesResult": {
            "results": [
                647
            ],
            "__typename": [
                946
            ]
        },
        "SendPresaleAdvicesInput": {
            "presaleAdviceIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SendPresaleAdvicesResult": {
            "results": [
                652
            ],
            "__typename": [
                946
            ]
        },
        "SendPropertyReceiptInput": {
            "receiptId": [
                946
            ],
            "recipientEmail": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetAggregatorFeeAtScopeInput": {
            "aggregatorFeeId": [
                445
            ],
            "scope": [
                56
            ],
            "status": [
                59
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                529
            ],
            "__typename": [
                946
            ]
        },
        "SetAggregatorFeeBandsInput": {
            "aggregatorFeeId": [
                445
            ],
            "bands": [
                529
            ],
            "__typename": [
                946
            ]
        },
        "SetAggregatorFeeStatusInput": {
            "aggregatorFeeId": [
                445
            ],
            "status": [
                59
            ],
            "__typename": [
                946
            ]
        },
        "SetAggregatorWinnerClientInput": {
            "saleId": [
                445
            ],
            "platform": [
                70
            ],
            "platformBidderId": [
                946
            ],
            "clientUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetAppointmentSettingsInput": {
            "enabled": [
                183
            ],
            "recipientEmails": [
                946
            ],
            "minLeadHours": [
                461
            ],
            "maxDaysAhead": [
                461
            ],
            "maxActivePerClient": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SetAppointmentStaffNoteInput": {
            "appointmentId": [
                445
            ],
            "staffNote": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetAppraisalStaffLeadInput": {
            "appraisalId": [
                946
            ],
            "staffUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetArrBandsInput": {
            "currency": [
                358
            ],
            "bands": [
                134
            ],
            "__typename": [
                946
            ]
        },
        "SetAttributionChannelSelfServiceOnlyInput": {
            "id": [
                946
            ],
            "selfServiceOnly": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetAttributionSourceChannelsInput": {
            "sourceId": [
                946
            ],
            "channelIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetAttributionSourcePublicInput": {
            "id": [
                946
            ],
            "public": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetBuyerPremiumAtScopeInput": {
            "buyerPremiumId": [
                445
            ],
            "scope": [
                193
            ],
            "calculationType": [
                189
            ],
            "status": [
                195
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                187
            ],
            "__typename": [
                946
            ]
        },
        "SetBuyerPremiumBandsInput": {
            "buyerPremiumId": [
                445
            ],
            "bands": [
                187
            ],
            "__typename": [
                946
            ]
        },
        "SetBuyerPremiumStatusInput": {
            "buyerPremiumId": [
                445
            ],
            "status": [
                195
            ],
            "__typename": [
                946
            ]
        },
        "SetCataloguingWorkflowStatusPayload": {
            "item": [
                469
            ],
            "__typename": [
                946
            ]
        },
        "SetCataloguingWorkflowStatusesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetChargeAtScopeInput": {
            "chargeId": [
                445
            ],
            "scope": [
                232
            ],
            "basedOn": [
                225
            ],
            "frequency": [
                229
            ],
            "calculationType": [
                226
            ],
            "status": [
                234
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "bands": [
                223
            ],
            "__typename": [
                946
            ]
        },
        "SetChargeBandsInput": {
            "chargeId": [
                445
            ],
            "bands": [
                223
            ],
            "__typename": [
                946
            ]
        },
        "SetChargeStatusInput": {
            "chargeId": [
                445
            ],
            "status": [
                234
            ],
            "__typename": [
                946
            ]
        },
        "SetConsignmentStaffLeadInput": {
            "consignmentId": [
                946
            ],
            "consignmentStaffUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetConsignmentTransportInput": {
            "consignmentId": [
                946
            ],
            "coordinatorUserId": [
                946
            ],
            "expectedDate": [
                946
            ],
            "courierName": [
                946
            ],
            "receivingSiteId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetDisplayNumbersInput": {
            "saleId": [
                946
            ],
            "assignments": [
                391
            ],
            "__typename": [
                946
            ]
        },
        "SetImagePrivateInput": {
            "imageId": [
                946
            ],
            "imageType": [
                456
            ],
            "kind": [
                454
            ],
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "private": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetItemArrInput": {
            "itemId": [
                445
            ],
            "arr": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetItemBuyNowConfigInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "enabled": [
                183
            ],
            "price": [
                461
            ],
            "currency": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetItemCategoriesInput": {
            "itemId": [
                445
            ],
            "categoryIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemConsignmentInput": {
            "itemId": [
                946
            ],
            "consignmentId": [
                946
            ],
            "reassign": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetItemCreatorsInput": {
            "itemId": [
                445
            ],
            "creatorIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemOfferConfigInput": {
            "itemId": [
                946
            ],
            "enabled": [
                183
            ],
            "autoAcceptAmount": [
                461
            ],
            "autoAcceptCurrency": [
                946
            ],
            "clearAutoAccept": [
                183
            ],
            "offerTtlSeconds": [
                461
            ],
            "clearOfferTtl": [
                183
            ],
            "cancelPendingOffers": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetItemShippingProfilesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemSiteLocationInput": {
            "itemId": [
                946
            ],
            "siteId": [
                946
            ],
            "locationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetItemSiteLocationsPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemStaffLeadsPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemStatusInput": {
            "itemId": [
                946
            ],
            "status": [
                480
            ],
            "__typename": [
                946
            ]
        },
        "SetItemStatusesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemTypeTaxDefaultInput": {
            "itemTypeId": [
                445
            ],
            "hammerTaxCodeId": [
                445
            ],
            "chargeTaxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetItemWinnerInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "bidId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetItemsAppraisalInput": {
            "appraisalId": [
                946
            ],
            "itemIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetItemsAppraisalPayload": {
            "appraisal": [
                110
            ],
            "count": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "SetMainAppraisalClientInput": {
            "appraisalId": [
                946
            ],
            "clientUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetMainConsignorInput": {
            "consignmentId": [
                946
            ],
            "consignorUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetMetafieldInput": {
            "entityType": [
                553
            ],
            "entityId": [
                946
            ],
            "key": [
                946
            ],
            "value": [
                946
            ],
            "valueType": [
                555
            ],
            "__typename": [
                946
            ]
        },
        "SetNotificationConfigurationInput": {
            "event": [
                574
            ],
            "audience": [
                565
            ],
            "channel": [
                569
            ],
            "instant": [
                460
            ],
            "scheduled": [
                806
            ],
            "__typename": [
                946
            ]
        },
        "SetNotificationConfigurationStatusInput": {
            "event": [
                574
            ],
            "audience": [
                565
            ],
            "channel": [
                569
            ],
            "status": [
                571
            ],
            "__typename": [
                946
            ]
        },
        "SetPhoneClerkOverrideInput": {
            "saleId": [
                946
            ],
            "bidderUserId": [
                946
            ],
            "itemId": [
                946
            ],
            "lineNumber": [
                461
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetPhotographyWorkflowStatusPayload": {
            "item": [
                469
            ],
            "__typename": [
                946
            ]
        },
        "SetPhotographyWorkflowStatusesPayload": {
            "items": [
                469
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleAggregatorSyncInput": {
            "saleId": [
                445
            ],
            "platform": [
                70
            ],
            "enabled": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleCategoriesInput": {
            "saleId": [
                445
            ],
            "categoryIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemAmendmentInput": {
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "amendment": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemArrInput": {
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "arr": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemCategoriesInput": {
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "categoryIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemCreatorsInput": {
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "creatorIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemSlugInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "slug": [
                946
            ],
            "overrideOnConflict": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemStatusInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "status": [
                515
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemsHighlightInput": {
            "saleId": [
                946
            ],
            "itemIds": [
                946
            ],
            "highlighted": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemsHighlightPayload": {
            "highlighted": [
                440
            ],
            "skippedItemIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleItemsPreviewInput": {
            "saleId": [
                946
            ],
            "itemIds": [
                946
            ],
            "preview": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSalePhoneClerkConfigInput": {
            "saleId": [
                946
            ],
            "itemGap": [
                461
            ],
            "planningNotes": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleSlugInput": {
            "saleId": [
                946
            ],
            "slug": [
                946
            ],
            "overrideOnConflict": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetSaleStatusInput": {
            "saleId": [
                946
            ],
            "status": [
                793
            ],
            "__typename": [
                946
            ]
        },
        "SetSectionMarkerInput": {
            "id": [
                445
            ],
            "title": [
                946
            ],
            "summary": [
                946
            ],
            "fromItemNumber": [
                461
            ],
            "toItemNumber": [
                461
            ],
            "imageAssetId": [
                946
            ],
            "isFeaturedSelection": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SetShippingRateInput": {
            "zoneId": [
                445
            ],
            "profileId": [
                445
            ],
            "firstItemAmount": [
                461
            ],
            "additionalItemAmount": [
                461
            ],
            "carrierService": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetStatementChargeAmountInput": {
            "lineChargeId": [
                445
            ],
            "amount": [
                461
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetStatementLineDescriptionInput": {
            "lineId": [
                445
            ],
            "description": [
                946
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetStatementLineHammerInput": {
            "lineId": [
                445
            ],
            "hammer": [
                461
            ],
            "note": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetTaxCodesInput": {
            "itemTypes": [
                520
            ],
            "items": [
                516
            ],
            "__typename": [
                946
            ]
        },
        "SetUserDefaultPaymentMethodInput": {
            "userId": [
                946
            ],
            "paymentMethodId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetUserExternalIdInput": {
            "id": [
                946
            ],
            "externalId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetUserIdOnBidInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "bidId": [
                946
            ],
            "userId": [
                946
            ],
            "bidOrigin": [
                168
            ],
            "registrationId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetUsersClientLeadPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetUsersTrustLevelPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetUsersVipPayload": {
            "changedUserIds": [
                445
            ],
            "unchangedUserIds": [
                445
            ],
            "skippedUserIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "SetValuationRequestSettingsInput": {
            "enabled": [
                183
            ],
            "requiredPhotoCount": [
                461
            ],
            "recipientEmails": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SetWorkflowScheduleOffsetsInput": {
            "rows": [
                1102
            ],
            "__typename": [
                946
            ]
        },
        "ShippingChargeBasis": {},
        "ShippingEstimate": {
            "zone": [
                909
            ],
            "currency": [
                358
            ],
            "total": [
                461
            ],
            "lines": [
                908
            ],
            "shipments": [
                913
            ],
            "skippedItemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ShippingEstimateInput": {
            "saleId": [
                445
            ],
            "country": [
                294
            ],
            "itemIds": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "ShippingEstimateLine": {
            "itemId": [
                445
            ],
            "eligible": [
                183
            ],
            "reason": [
                910
            ],
            "amount": [
                461
            ],
            "basis": [
                905
            ],
            "carrierService": [
                946
            ],
            "value": [
                461
            ],
            "valueBasis": [
                914
            ],
            "weightGrams": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ShippingEstimateZone": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ShippingIneligibleReason": {},
        "ShippingProfile": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "currency": [
                358
            ],
            "defaultWeightGrams": [
                461
            ],
            "maxWeightGrams": [
                461
            ],
            "maxValue": [
                461
            ],
            "archived": [
                183
            ],
            "itemCount": [
                461
            ],
            "created": [
                976
            ],
            "modified": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "ShippingRate": {
            "profile": [
                911
            ],
            "firstItemAmount": [
                461
            ],
            "additionalItemAmount": [
                461
            ],
            "carrierService": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ShippingShipment": {
            "carrierService": [
                946
            ],
            "itemIds": [
                445
            ],
            "amount": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "ShippingValueBasis": {},
        "ShippingZone": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "countries": [
                294
            ],
            "rates": [
                912
            ],
            "modified": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "ShopifyConfiguration": {
            "shopId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ShopifyConnection": {
            "accountId": [
                946
            ],
            "shopId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Site": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "name": [
                946
            ],
            "addressLine1": [
                946
            ],
            "addressLine2": [
                946
            ],
            "addressCity": [
                946
            ],
            "addressPostalCode": [
                946
            ],
            "addressCountryIso": [
                946
            ],
            "addressState": [
                946
            ],
            "phone": [
                946
            ],
            "email": [
                946
            ],
            "openingHours": [
                946
            ],
            "collectionInstructions": [
                946
            ],
            "appointmentRequired": [
                183
            ],
            "timezone": [
                946
            ],
            "bookingHours": [
                919
            ],
            "archivedAt": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "createdByUserId": [
                946
            ],
            "modifiedByUserId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SiteBookingHours": {
            "weekdays": [
                1092
            ],
            "opens": [
                946
            ],
            "closes": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SiteBookingHoursInput": {
            "weekdays": [
                1092
            ],
            "opens": [
                946
            ],
            "closes": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SiteConnection": {
            "edges": [
                922
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "SiteEdge": {
            "cursor": [
                946
            ],
            "node": [
                918
            ],
            "__typename": [
                946
            ]
        },
        "SpecificationSubType": {},
        "SpecificationType": {},
        "StaffProfile": {
            "id": [
                445
            ],
            "accountId": [
                445
            ],
            "name": [
                946
            ],
            "photo": [
                451
            ],
            "departments": [
                384
            ],
            "itemTypes": [
                518
            ],
            "dashboardMember": [
                360
            ],
            "attributes": [
                527
            ],
            "effectiveSchema": [
                527
            ],
            "schemaId": [
                445
            ],
            "public": [
                183
            ],
            "isPhoneClerk": [
                183
            ],
            "phoneClerkNotes": [
                946
            ],
            "biography": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StaffProfileConnection": {
            "edges": [
                927
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "StaffProfileEdge": {
            "node": [
                925
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StaggeredSaleItemScheduleConfiguration": {
            "firstItemClosingDate": [
                946
            ],
            "spacingMs": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "StaggeredSaleItemScheduleConfigurationInput": {
            "firstItemClosingDate": [
                946
            ],
            "spacingMs": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "StartClosingSaleInput": {
            "saleId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Statement": {
            "id": [
                445
            ],
            "number": [
                946
            ],
            "status": [
                944
            ],
            "consignor": [
                933
            ],
            "saleId": [
                445
            ],
            "currency": [
                358
            ],
            "title": [
                946
            ],
            "total": [
                461
            ],
            "hammerTotal": [
                461
            ],
            "chargesTotal": [
                461
            ],
            "taxTotal": [
                461
            ],
            "taxBands": [
                966
            ],
            "taxInLieuTotal": [
                461
            ],
            "marginScheme": [
                183
            ],
            "issuedAt": [
                946
            ],
            "createdAt": [
                946
            ],
            "lines": [
                939
            ],
            "download": [
                397
            ],
            "hold": [
                937
            ],
            "holdHistory": [
                937
            ],
            "heldLinesTotal": [
                461
            ],
            "payableAmount": [
                461
            ],
            "paidTotal": [
                461
            ],
            "statementChargesTotal": [
                461
            ],
            "statementChargesOutstanding": [
                461
            ],
            "payoutReversed": [
                183
            ],
            "payouts": [
                942
            ],
            "__typename": [
                946
            ]
        },
        "StatementConnection": {
            "edges": [
                934
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "StatementConsignor": {
            "userId": [
                445
            ],
            "address": [
                544
            ],
            "addressId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "StatementEdge": {
            "node": [
                931
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StatementFilter": {
            "saleId": [
                445
            ],
            "saleIds": [
                445
            ],
            "consignorId": [
                445
            ],
            "status": [
                944
            ],
            "query": [
                946
            ],
            "minTotal": [
                461
            ],
            "maxTotal": [
                461
            ],
            "createdAfter": [
                946
            ],
            "createdBefore": [
                946
            ],
            "itemNumber": [
                946
            ],
            "onHold": [
                183
            ],
            "payoutReversed": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "StatementHoldAction": {},
        "StatementHoldEvent": {
            "id": [
                445
            ],
            "action": [
                936
            ],
            "source": [
                938
            ],
            "reason": [
                946
            ],
            "userId": [
                445
            ],
            "consignmentId": [
                445
            ],
            "createdAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StatementHoldSource": {},
        "StatementLine": {
            "id": [
                445
            ],
            "itemId": [
                445
            ],
            "lotNumber": [
                946
            ],
            "hammer": [
                461
            ],
            "description": [
                946
            ],
            "charges": [
                940
            ],
            "total": [
                461
            ],
            "chargesTotal": [
                461
            ],
            "taxTotal": [
                461
            ],
            "onHold": [
                183
            ],
            "holdReason": [
                941
            ],
            "payoutId": [
                445
            ],
            "payoutReversed": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "StatementLineCharge": {
            "id": [
                445
            ],
            "chargeId": [
                445
            ],
            "description": [
                946
            ],
            "amount": [
                461
            ],
            "tax": [
                97
            ],
            "__typename": [
                946
            ]
        },
        "StatementLineHoldReason": {},
        "StatementPayout": {
            "id": [
                445
            ],
            "method": [
                943
            ],
            "amount": [
                461
            ],
            "linesTotal": [
                461
            ],
            "statementChargesApplied": [
                461
            ],
            "paidOn": [
                946
            ],
            "reference": [
                946
            ],
            "recordedBy": [
                445
            ],
            "createdAt": [
                946
            ],
            "lineIds": [
                445
            ],
            "voidedAt": [
                946
            ],
            "voidedBy": [
                445
            ],
            "voidReason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StatementPayoutMethod": {},
        "StatementStatus": {},
        "StreamChannel": {
            "channelId": [
                946
            ],
            "isDefault": [
                183
            ],
            "name": [
                946
            ],
            "location": [
                946
            ],
            "description": [
                946
            ],
            "ingestUrl": [
                946
            ],
            "streamKey": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "String": {},
        "StripeAppCustomerDetailsInput": {
            "id": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StripeCustomerDetailsInput": {
            "id": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StripeIdentityProviderInput": {
            "secretKey": [
                946
            ],
            "publishableKey": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StripeIdentityProviderSettings": {
            "enabled": [
                183
            ],
            "livemode": [
                183
            ],
            "publishableKey": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "StripePaymentProviderSession": {
            "publishableKey": [
                946
            ],
            "clientSecret": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Subscription": {
            "saleActivity": [
                722,
                {
                    "accountId": [
                        946,
                        "String!"
                    ],
                    "saleId": [
                        445,
                        "ID!"
                    ],
                    "itemIdFilter": [
                        478
                    ]
                }
            ],
            "__typename": [
                946
            ]
        },
        "SuggestContentInput": {
            "target": [
                956
            ],
            "fields": [
                955
            ],
            "language": [
                946
            ],
            "instructions": [
                946
            ],
            "fresh": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SuggestedTag": {
            "name": [
                946
            ],
            "existing": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SuggestionField": {},
        "SuggestionTargetInput": {
            "itemId": [
                946
            ],
            "appraisalItem": [
                122
            ],
            "saleItem": [
                744
            ],
            "saleId": [
                946
            ],
            "draftItem": [
                398
            ],
            "__typename": [
                946
            ]
        },
        "SuggestionValue": {
            "on_TextSuggestion": [
                975
            ],
            "on_TagsSuggestion": [
                964
            ],
            "on_AttributesSuggestion": [
                146
            ],
            "on_IssuesSuggestion": [
                468
            ],
            "__typename": [
                946
            ]
        },
        "SupportedAggregator": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SyncContentInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "direction": [
                291
            ],
            "keys": [
                946
            ],
            "deleteKeys": [
                946
            ],
            "syncSchemaId": [
                183
            ],
            "syncCreators": [
                183
            ],
            "syncTags": [
                183
            ],
            "syncCategories": [
                183
            ],
            "syncImages": [
                183
            ],
            "syncConditionReport": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SyncSchemaDataFromSaleItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "keys": [
                946
            ],
            "deleteKeys": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "SyncSchemaDataToProductVariantInput": {
            "variantId": [
                946
            ],
            "keys": [
                946
            ],
            "deleteKeys": [
                946
            ],
            "syncSchemaId": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "SyncSchemaDataToSaleItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "keys": [
                946
            ],
            "deleteKeys": [
                946
            ],
            "syncSchemaId": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "Tag": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "created": [
                946
            ],
            "associated": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "TagsSuggestion": {
            "tags": [
                954
            ],
            "__typename": [
                946
            ]
        },
        "TaxApplication": {},
        "TaxBand": {
            "codeName": [
                946
            ],
            "application": [
                965
            ],
            "rateBps": [
                461
            ],
            "basisTotal": [
                461
            ],
            "taxTotal": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "TaxCode": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "application": [
                965
            ],
            "rateBps": [
                461
            ],
            "effectiveFrom": [
                946
            ],
            "effectiveTo": [
                946
            ],
            "status": [
                968
            ],
            "accountCode": [
                3
            ],
            "replaces": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "TaxCodeStatus": {},
        "TaxCodesSet": {
            "on_ItemTypeTaxCodesSet": [
                521
            ],
            "on_ItemTaxCodesSet": [
                517
            ],
            "__typename": [
                946
            ]
        },
        "TaxRegime": {},
        "TaxSettings": {
            "regime": [
                970
            ],
            "defaultHammerTaxCode": [
                967
            ],
            "defaultChargeTaxCode": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "TemplateFieldChange": {
            "before": [
                946
            ],
            "after": [
                946
            ],
            "changed": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "TemplateSyncDiff": {
            "title": [
                972
            ],
            "subTitle": [
                972
            ],
            "description": [
                972
            ],
            "__typename": [
                946
            ]
        },
        "TestActionHookResponse": {
            "requestHeaders": [
                443
            ],
            "requestPayload": [
                946
            ],
            "requestMethod": [
                946
            ],
            "responseHeaders": [
                443
            ],
            "responseBody": [
                946
            ],
            "statusCode": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "TextSuggestion": {
            "text": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Time": {},
        "TokenMetadata": {
            "userId": [
                946
            ],
            "ttl": [
                461
            ],
            "permissions": [
                242
            ],
            "__typename": [
                946
            ]
        },
        "TransferAppraisalItemsToConsignmentInput": {
            "appraisalId": [
                946
            ],
            "itemIds": [
                946
            ],
            "target": [
                113
            ],
            "__typename": [
                946
            ]
        },
        "TransferAppraisalItemsToConsignmentPayload": {
            "consignment": [
                265
            ],
            "appraisal": [
                110
            ],
            "transferredCount": [
                461
            ],
            "consignmentCreated": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "TransportCoordinator": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "TrustLevel": {},
        "TrustLevelInfo": {
            "level": [
                981
            ],
            "modifiedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "TrustLevelInput": {
            "level": [
                981
            ],
            "__typename": [
                946
            ]
        },
        "TwilioNotificationIntegration": {
            "channel": [
                569
            ],
            "created": [
                946
            ],
            "timezone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UkBankAccount": {
            "accountNumber": [
                946
            ],
            "sortCode": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UkBankAccountInput": {
            "accountNumber": [
                946
            ],
            "sortCode": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UnblockUserInput": {
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UnhideItemsFromSaleInput": {
            "saleId": [
                946
            ],
            "includingAndFromItemNumber": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAccountCodeInput": {
            "accountCodeId": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAccountFeeInput": {
            "id": [
                946
            ],
            "name": [
                946
            ],
            "type": [
                5
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAccountInput": {
            "name": [
                946
            ],
            "email": [
                946
            ],
            "handle": [
                946
            ],
            "description": [
                946
            ],
            "links": [
                535
            ],
            "generateNewHandle": [
                183
            ],
            "enableBastaStreaming": [
                183
            ],
            "preferredAuctionFormat": [
                794
            ],
            "defaultCurrency": [
                358
            ],
            "homeCountryCode": [
                294
            ],
            "organisationDetails": [
                605
            ],
            "defaultStartBidPercentage": [
                425
            ],
            "saleUrlTemplate": [
                946
            ],
            "itemUrlTemplate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateActionHookSubscriptionInput": {
            "id": [
                445
            ],
            "url": [
                946
            ],
            "headers": [
                444
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAffiliateInput": {
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "email": [
                946
            ],
            "token": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAggregatorFeeInput": {
            "aggregatorFeeId": [
                445
            ],
            "label": [
                946
            ],
            "calculationType": [
                53
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "vatExemptFollowsBuyer": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAiAssistantSettingsInput": {
            "mcpWriteEnabled": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAiAssistantSettingsPayload": {
            "aiAssistant": [
                83
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAppraisalDocumentDetailsInput": {
            "appraisalId": [
                946
            ],
            "valuationDate": [
                946
            ],
            "dateOfDeath": [
                946
            ],
            "instructedBy": [
                120
            ],
            "clearInstructedBy": [
                183
            ],
            "reference": [
                946
            ],
            "valuerUserId": [
                946
            ],
            "groupBy": [
                115
            ],
            "sortBy": [
                117
            ],
            "sectionTotals": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAppraisalInput": {
            "appraisalId": [
                946
            ],
            "name": [
                946
            ],
            "notes": [
                946
            ],
            "type": [
                129
            ],
            "attributionChannelId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAppraisalItemInput": {
            "appraisalId": [
                946
            ],
            "itemId": [
                946
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "description": [
                946
            ],
            "schemaData": [
                527
            ],
            "creatorIds": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAppraisalItemValuationInput": {
            "appraisalId": [
                946
            ],
            "itemId": [
                946
            ],
            "value": [
                124
            ],
            "clearValue": [
                183
            ],
            "basis": [
                130
            ],
            "clearBasis": [
                183
            ],
            "room": [
                946
            ],
            "clearRoom": [
                183
            ],
            "sortPosition": [
                461
            ],
            "clearSortPosition": [
                183
            ],
            "noCommercialValue": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateArrSettingsInput": {
            "currency": [
                358
            ],
            "enabled": [
                183
            ],
            "thresholdAmount": [
                461
            ],
            "capAmount": [
                461
            ],
            "accountCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateAtgAggregatorIntegrationInput": {
            "platformCode": [
                946
            ],
            "defaultCategoryName": [
                946
            ],
            "incrementSetId": [
                946
            ],
            "timedListingType": [
                946
            ],
            "liveListingType": [
                946
            ],
            "defaultCountryCode": [
                946
            ],
            "defaultTimezone": [
                946
            ],
            "sendReserve": [
                183
            ],
            "vatRate": [
                425
            ],
            "buyersPremiumVatRate": [
                425
            ],
            "__typename": [
                946
            ]
        },
        "UpdateBuyerPremiumInput": {
            "buyerPremiumId": [
                445
            ],
            "name": [
                946
            ],
            "calculationType": [
                189
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "externalId": [
                946
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateCategoryInput": {
            "categoryId": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateChargeInput": {
            "chargeId": [
                445
            ],
            "name": [
                946
            ],
            "basedOn": [
                225
            ],
            "frequency": [
                229
            ],
            "outcomes": [
                231
            ],
            "calculationType": [
                226
            ],
            "minimum": [
                461
            ],
            "maximum": [
                461
            ],
            "accountCodeId": [
                445
            ],
            "taxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateClientRelationshipInput": {
            "id": [
                445
            ],
            "type": [
                244
            ],
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateConsignmentInput": {
            "consignmentId": [
                946
            ],
            "name": [
                946
            ],
            "description": [
                946
            ],
            "externalId": [
                946
            ],
            "feeRules": [
                275
            ],
            "reportSeparately": [
                183
            ],
            "holdStatementsOnCreate": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateCreatorInput": {
            "creatorId": [
                445
            ],
            "name": [
                946
            ],
            "slug": [
                946
            ],
            "type": [
                357
            ],
            "arr": [
                183
            ],
            "yearFrom": [
                946
            ],
            "yearTo": [
                946
            ],
            "nationality": [
                946
            ],
            "biography": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateCreatorSettingsInput": {
            "allowNested": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateDutchSaleInput": {
            "saleId": [
                946
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateDutchSaleItemInput": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "schedule": [
                413
            ],
            "openTime": [
                946
            ],
            "closingTime": [
                946
            ],
            "availableUnits": [
                461
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "description": [
                946
            ],
            "titleTemplateOverride": [
                946
            ],
            "subTitleTemplateOverride": [
                946
            ],
            "descriptionTemplateOverride": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateGlobalClosingTimeCountdownInput": {
            "saleId": [
                946
            ],
            "closingTimeCountdown": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UpdateGlobalDatesInput": {
            "saleId": [
                946
            ],
            "openDate": [
                946
            ],
            "closingDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateGlobalIncrementTableInput": {
            "saleId": [
                946
            ],
            "incrementTable": [
                164
            ],
            "__typename": [
                946
            ]
        },
        "UpdateItemInput": {
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "conditionReportText": [
                527
            ],
            "description": [
                946
            ],
            "titleTemplateOverride": [
                946
            ],
            "subTitleTemplateOverride": [
                946
            ],
            "descriptionTemplateOverride": [
                946
            ],
            "price": [
                500
            ],
            "externalId": [
                946
            ],
            "metadata": [
                487
            ],
            "tags": [
                946
            ],
            "specifications": [
                514
            ],
            "valuationAmount": [
                461
            ],
            "valuationCurrency": [
                946
            ],
            "location": [
                946
            ],
            "syncContentToActiveSaleItems": [
                183
            ],
            "staffLeadUserId": [
                946
            ],
            "citesLicenceNumber": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateItemNumbersInput": {
            "saleId": [
                946
            ],
            "itemNumberChanges": [
                492
            ],
            "__typename": [
                946
            ]
        },
        "UpdateItemRequirementInput": {
            "id": [
                946
            ],
            "expectedModified": [
                946
            ],
            "name": [
                946
            ],
            "purpose": [
                504
            ],
            "glyph": [
                946
            ],
            "displayText": [
                946
            ],
            "visibility": [
                509
            ],
            "variables": [
                508
            ],
            "__typename": [
                946
            ]
        },
        "UpdateItemTypeInput": {
            "name": [
                946
            ],
            "schema": [
                527
            ],
            "namespace": [
                946
            ],
            "slug": [
                946
            ],
            "titleTemplate": [
                946
            ],
            "subTitleTemplate": [
                946
            ],
            "descriptionTemplate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateLocationInput": {
            "locationId": [
                946
            ],
            "parentLocationId": [
                946
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateNoteInput": {
            "id": [
                946
            ],
            "note": [
                946
            ],
            "noteTypeId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateNoteTypeScopeInput": {
            "id": [
                946
            ],
            "scope": [
                564
            ],
            "__typename": [
                946
            ]
        },
        "UpdateOrderInput": {
            "id": [
                445
            ],
            "title": [
                946
            ],
            "billingAddress": [
                545
            ],
            "shippingAddress": [
                545
            ],
            "billingAddressId": [
                445
            ],
            "shippingAddressId": [
                445
            ],
            "dueAt": [
                946
            ],
            "paymentTermsDays": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UpdateOrderLineFeeInput": {
            "description": [
                946
            ],
            "amount": [
                461
            ],
            "buyerPremiumId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateOrderLineInput": {
            "id": [
                445
            ],
            "orderId": [
                445
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "fees": [
                1023
            ],
            "__typename": [
                946
            ]
        },
        "UpdatePackagingInput": {
            "itemId": [
                946
            ],
            "packagingId": [
                946
            ],
            "quantity": [
                461
            ],
            "boxedHeight": [
                425
            ],
            "boxedLength": [
                425
            ],
            "boxedDepth": [
                425
            ],
            "boxedMeasurementUnit": [
                551
            ],
            "boxedWeight": [
                425
            ],
            "boxedWeightUnit": [
                1093
            ],
            "__typename": [
                946
            ]
        },
        "UpdatePaymentOrderInput": {
            "orderId": [
                445
            ],
            "userId": [
                946
            ],
            "orderLines": [
                1027
            ],
            "__typename": [
                946
            ]
        },
        "UpdatePaymentOrderLineInput": {
            "orderLineId": [
                445
            ],
            "amount": [
                461
            ],
            "description": [
                946
            ],
            "orderLineType": [
                598
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSaleFeeInput": {
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                423
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSaleInput": {
            "dates": [
                726
            ],
            "title": [
                946
            ],
            "description": [
                946
            ],
            "currency": [
                946
            ],
            "bidIncrementTable": [
                164
            ],
            "closingMethod": [
                246
            ],
            "closingTimeCountdown": [
                461
            ],
            "saleItemClosingSchedule": [
                737
            ],
            "themeType": [
                461
            ],
            "slug": [
                946
            ],
            "hidden": [
                183
            ],
            "liveStream": [
                539
            ],
            "saleType": [
                794
            ],
            "isTestSale": [
                183
            ],
            "printedCatalogue": [
                183
            ],
            "bidRestrictions": [
                174
            ],
            "externalId": [
                946
            ],
            "location": [
                946
            ],
            "metafields": [
                554
            ],
            "saleGenreId": [
                445
            ],
            "siteId": [
                445
            ],
            "viewingTimes": [
                946
            ],
            "buyersNotes": [
                946
            ],
            "feesApplyInfo": [
                946
            ],
            "saleContactUserId": [
                445
            ],
            "saleCode": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSaleItemFeeInput": {
            "id": [
                445
            ],
            "saleId": [
                445
            ],
            "itemId": [
                445
            ],
            "name": [
                946
            ],
            "type": [
                423
            ],
            "value": [
                461
            ],
            "upperLteLimit": [
                461
            ],
            "lowerLimit": [
                461
            ],
            "calculationType": [
                420
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSaleItemInput": {
            "itemId": [
                946
            ],
            "saleId": [
                946
            ],
            "conditionReportText": [
                527
            ],
            "bidIncrementTable": [
                164
            ],
            "title": [
                946
            ],
            "subTitle": [
                946
            ],
            "description": [
                946
            ],
            "titleTemplateOverride": [
                946
            ],
            "subTitleTemplateOverride": [
                946
            ],
            "descriptionTemplateOverride": [
                946
            ],
            "startingBid": [
                461
            ],
            "valuationAmount": [
                461
            ],
            "valuationCurrency": [
                946
            ],
            "reserve": [
                461
            ],
            "lowEstimate": [
                461
            ],
            "highEstimate": [
                461
            ],
            "allowedBidTypes": [
                176
            ],
            "openDate": [
                946
            ],
            "closingDate": [
                946
            ],
            "slug": [
                946
            ],
            "hidden": [
                183
            ],
            "closingTimeCountdown": [
                461
            ],
            "tags": [
                946
            ],
            "specifications": [
                514
            ],
            "externalId": [
                946
            ],
            "displayNumber": [
                946
            ],
            "highlight": [
                477
            ],
            "metafields": [
                554
            ],
            "reserveType": [
                712
            ],
            "schemaId": [
                445
            ],
            "schemaData": [
                527
            ],
            "syncContent": [
                291
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSaleRegistrationPolicyInput": {
            "id": [
                946
            ],
            "code": [
                946
            ],
            "description": [
                946
            ],
            "rule": [
                946
            ],
            "isDefault": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSendGridNotificationIntegrationInput": {
            "fromEmail": [
                946
            ],
            "fromName": [
                946
            ],
            "replyToEmail": [
                946
            ],
            "accountNotificationEmail": [
                946
            ],
            "timezone": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateShippingProfileInput": {
            "id": [
                445
            ],
            "expectedModified": [
                946
            ],
            "name": [
                946
            ],
            "defaultWeightGrams": [
                461
            ],
            "maxWeightGrams": [
                461
            ],
            "maxValue": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UpdateShippingZoneInput": {
            "id": [
                445
            ],
            "expectedModified": [
                946
            ],
            "name": [
                946
            ],
            "countries": [
                294
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSiteInput": {
            "siteId": [
                946
            ],
            "name": [
                946
            ],
            "addressLine1": [
                946
            ],
            "addressLine2": [
                946
            ],
            "addressCity": [
                946
            ],
            "addressPostalCode": [
                946
            ],
            "addressCountryIso": [
                946
            ],
            "addressState": [
                946
            ],
            "phone": [
                946
            ],
            "email": [
                946
            ],
            "openingHours": [
                946
            ],
            "collectionInstructions": [
                946
            ],
            "appointmentRequired": [
                183
            ],
            "timezone": [
                946
            ],
            "bookingHours": [
                920
            ],
            "__typename": [
                946
            ]
        },
        "UpdateSpecificationInput": {
            "itemId": [
                946
            ],
            "specificationId": [
                946
            ],
            "type": [
                924
            ],
            "subType": [
                923
            ],
            "height": [
                425
            ],
            "length": [
                425
            ],
            "depth": [
                425
            ],
            "diameter": [
                425
            ],
            "measurementUnit": [
                551
            ],
            "weight": [
                425
            ],
            "weightUnit": [
                1093
            ],
            "quantity": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UpdateStaffProfileInput": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "attributes": [
                527
            ],
            "public": [
                183
            ],
            "isPhoneClerk": [
                183
            ],
            "phoneClerkNotes": [
                946
            ],
            "biography": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateStreamChannelInput": {
            "name": [
                946
            ],
            "location": [
                946
            ],
            "description": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpdateTaxCodeInput": {
            "taxCodeId": [
                445
            ],
            "name": [
                946
            ],
            "effectiveTo": [
                946
            ],
            "accountCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpdateUserInput": {
            "userId": [
                946
            ],
            "idType": [
                1058
            ],
            "email": [
                946
            ],
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "username": [
                946
            ],
            "password": [
                946
            ],
            "passwordHash": [
                946
            ],
            "trustLevel": [
                983
            ],
            "addresses": [
                1052
            ],
            "mailingAddresses": [
                545
            ],
            "phones": [
                1070
            ],
            "metadata": [
                1062
            ],
            "idVerification": [
                1059
            ],
            "status": [
                1073
            ],
            "emailVerified": [
                183
            ],
            "role": [
                946
            ],
            "vip": [
                183
            ],
            "tags": [
                946
            ],
            "preferences": [
                1071
            ],
            "paymentProviderDetails": [
                620
            ],
            "attributionChannelId": [
                946
            ],
            "attributionSourceId": [
                946
            ],
            "attributionSourceNote": [
                946
            ],
            "clientLeadId": [
                946
            ],
            "marketingConsent": [
                548
            ],
            "bankDetails": [
                159
            ],
            "skipUpdateEvent": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateWorkflowSettingsInput": {
            "cataloguingWorkflowEnabled": [
                183
            ],
            "requireDisplayNumbersToPublish": [
                183
            ],
            "photographyWorkflowEnabled": [
                183
            ],
            "conditionReportsRequireLogin": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UpdateWorkflowSettingsPayload": {
            "workflowSettings": [
                1103
            ],
            "__typename": [
                946
            ]
        },
        "UploadUrl": {
            "imageId": [
                946
            ],
            "uploadUrl": [
                946
            ],
            "imageUrl": [
                946
            ],
            "headers": [
                443
            ],
            "order": [
                461
            ],
            "externalId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpsertInvoiceSettingsInput": {
            "paymentTermsDays": [
                461
            ],
            "paymentInstructions": [
                946
            ],
            "footerText": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UpsertTaxSettingsInput": {
            "regime": [
                970
            ],
            "defaultHammerTaxCodeId": [
                445
            ],
            "defaultChargeTaxCodeId": [
                445
            ],
            "__typename": [
                946
            ]
        },
        "UpsertTaxSettingsPayload": {
            "settings": [
                971
            ],
            "seededCodes": [
                967
            ],
            "__typename": [
                946
            ]
        },
        "UpsertUserAddressInput": {
            "userId": [
                946
            ],
            "idType": [
                1058
            ],
            "address": [
                1052
            ],
            "mailingAddress": [
                545
            ],
            "__typename": [
                946
            ]
        },
        "UpsertUserPhoneInput": {
            "userId": [
                946
            ],
            "idType": [
                1058
            ],
            "phone": [
                1070
            ],
            "__typename": [
                946
            ]
        },
        "User": {
            "id": [
                445
            ],
            "accountId": [
                946
            ],
            "userId": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "profile": [
                1061
            ],
            "tags": [
                963
            ],
            "blocked": [
                183
            ],
            "clientNumber": [
                461
            ],
            "charges": [
                227,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ],
                    "options": [
                        230
                    ]
                }
            ],
            "notes": [
                561,
                {
                    "first": [
                        461
                    ],
                    "after": [
                        946
                    ]
                }
            ],
            "alerts": [
                560
            ],
            "relatedParties": [
                687
            ],
            "__typename": [
                946
            ]
        },
        "UserAddress": {
            "id": [
                946
            ],
            "addressType": [
                39
            ],
            "line1": [
                946
            ],
            "line2": [
                946
            ],
            "city": [
                946
            ],
            "state": [
                946
            ],
            "postalCode": [
                946
            ],
            "country": [
                946
            ],
            "name": [
                946
            ],
            "company": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserAddressInput": {
            "id": [
                946
            ],
            "addressType": [
                39
            ],
            "isPrimary": [
                183
            ],
            "line1": [
                946
            ],
            "line2": [
                946
            ],
            "city": [
                946
            ],
            "state": [
                946
            ],
            "postalCode": [
                946
            ],
            "country": [
                946
            ],
            "name": [
                946
            ],
            "company": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserBidActivity": {
            "accountId": [
                946
            ],
            "bidId": [
                946
            ],
            "saleId": [
                946
            ],
            "sale": [
                721
            ],
            "itemId": [
                946
            ],
            "saleItem": [
                734
            ],
            "amount": [
                461
            ],
            "maxAmount": [
                461
            ],
            "userId": [
                946
            ],
            "date": [
                946
            ],
            "bidStatus": [
                175
            ],
            "bidSequenceNumber": [
                461
            ],
            "paddle": [
                606
            ],
            "__typename": [
                946
            ]
        },
        "UserBidActivityConnection": {
            "edges": [
                1055
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "UserBidActivityEdge": {
            "cursor": [
                946
            ],
            "node": [
                1053
            ],
            "__typename": [
                946
            ]
        },
        "UserBidActivityFilter": {
            "saleId": [
                946
            ],
            "itemId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserEdge": {
            "node": [
                1050
            ],
            "cursor": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserIdType": {},
        "UserIdVerificationInput": {
            "verificationId": [
                946
            ],
            "verified": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UserIdVerificationStatus": {
            "verificationId": [
                946
            ],
            "verified": [
                183
            ],
            "modifiedAt": [
                946
            ],
            "status": [
                448
            ],
            "provider": [
                946
            ],
            "failureReason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserInfo": {
            "userId": [
                946
            ],
            "identityProviderId": [
                946
            ],
            "hasLogin": [
                183
            ],
            "status": [
                1073
            ],
            "emailVerified": [
                183
            ],
            "name": [
                946
            ],
            "firstName": [
                946
            ],
            "lastName": [
                946
            ],
            "email": [
                946
            ],
            "role": [
                946
            ],
            "vip": [
                183
            ],
            "clientNumber": [
                461
            ],
            "blocked": [
                183
            ],
            "attributionChannelId": [
                946
            ],
            "attributionSourceId": [
                946
            ],
            "attributionSourceNote": [
                946
            ],
            "clientLeadId": [
                946
            ],
            "clientLead": [
                360
            ],
            "marketingConsent": [
                547
            ],
            "addresses": [
                1051
            ],
            "addressesV2": [
                544
            ],
            "billingAddress": [
                544
            ],
            "shippingAddress": [
                544
            ],
            "paymentMethods": [
                618
            ],
            "paymentProviderDetails": [
                1067
            ],
            "phones": [
                624
            ],
            "companyName": [
                946
            ],
            "vatNumber": [
                946
            ],
            "eoriNumber": [
                946
            ],
            "gunLicenceNumber": [
                946
            ],
            "salutation": [
                946
            ],
            "timezone": [
                946
            ],
            "nationality": [
                946
            ],
            "dateOfBirth": [
                946
            ],
            "preferredLanguage": [
                946
            ],
            "trustLevel": [
                982
            ],
            "idVerificationStatus": [
                1060
            ],
            "username": [
                946
            ],
            "notificationSettings": [
                1065
            ],
            "bankDetails": [
                158
            ],
            "__typename": [
                946
            ]
        },
        "UserMetadataInput": {
            "dateOfBirth": [
                946
            ],
            "nationality": [
                946
            ],
            "preferredLanguage": [
                946
            ],
            "timezone": [
                946
            ],
            "companyName": [
                946
            ],
            "salutation": [
                946
            ],
            "vatNumber": [
                946
            ],
            "eoriNumber": [
                946
            ],
            "gunLicenceNumber": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserNotificationPreference": {
            "notification": [
                574
            ],
            "channel": [
                569
            ],
            "optedIn": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UserNotificationPreferenceInput": {
            "notification": [
                574
            ],
            "channel": [
                569
            ],
            "optedIn": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "UserNotificationSettings": {
            "preferences": [
                1063
            ],
            "__typename": [
                946
            ]
        },
        "UserNotificationsPreferenceInput": {
            "scheduled": [
                1072
            ],
            "__typename": [
                946
            ]
        },
        "UserPaymentProviderDetails": {
            "id": [
                946
            ],
            "on_UserStripePaymentProviderDetails": [
                1074
            ],
            "__typename": [
                946
            ]
        },
        "UserPaymentProviderSession": {
            "on_UserStripePaymentProviderSession": [
                1075
            ],
            "__typename": [
                946
            ]
        },
        "UserPaymentProviderSessionInput": {
            "userId": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserPhoneInput": {
            "id": [
                946
            ],
            "phoneType": [
                641
            ],
            "isPrimary": [
                183
            ],
            "phoneNumber": [
                946
            ],
            "label": [
                946
            ],
            "verifiedAt": [
                976
            ],
            "__typename": [
                946
            ]
        },
        "UserPreferenceInput": {
            "notifications": [
                1066
            ],
            "__typename": [
                946
            ]
        },
        "UserScheduledNotificationsPreferenceInput": {
            "channels": [
                569
            ],
            "__typename": [
                946
            ]
        },
        "UserStatus": {},
        "UserStripePaymentProviderDetails": {
            "id": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserStripePaymentProviderSession": {
            "publishableKey": [
                946
            ],
            "customerSessionClientSecret": [
                946
            ],
            "setupIntentClientSecret": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserTagFailure": {
            "userId": [
                445
            ],
            "reason": [
                1077
            ],
            "__typename": [
                946
            ]
        },
        "UserTagFailureReason": {},
        "UserToken": {
            "token": [
                946
            ],
            "expirationDate": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "UserTokenInput": {
            "userID": [
                946
            ],
            "ttlMinutes": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "UsersConnection": {
            "edges": [
                1057
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequest": {
            "id": [
                445
            ],
            "cursor": [
                946
            ],
            "accountId": [
                946
            ],
            "reference": [
                946
            ],
            "status": [
                1088
            ],
            "contactName": [
                946
            ],
            "contactFirstName": [
                946
            ],
            "contactLastName": [
                946
            ],
            "contactEmail": [
                946
            ],
            "contactPhone": [
                946
            ],
            "contactPostCode": [
                946
            ],
            "source": [
                1087
            ],
            "clientUserId": [
                946
            ],
            "items": [
                1085
            ],
            "assignee": [
                1082
            ],
            "createdAt": [
                946
            ],
            "modifiedAt": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestAssignee": {
            "userId": [
                946
            ],
            "name": [
                946
            ],
            "email": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestEdge": {
            "cursor": [
                946
            ],
            "node": [
                1081
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestFilter": {
            "statuses": [
                1088
            ],
            "assigneeUserId": [
                946
            ],
            "unassigned": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestItem": {
            "title": [
                946
            ],
            "itemType": [
                518
            ],
            "itemTypeName": [
                946
            ],
            "schemaData": [
                527
            ],
            "description": [
                946
            ],
            "photos": [
                136
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestSettings": {
            "enabled": [
                183
            ],
            "requiredPhotoCount": [
                461
            ],
            "recipientEmails": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestSource": {
            "id": [
                445
            ],
            "name": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "ValuationRequestStatus": {},
        "ValuationRequestsConnection": {
            "edges": [
                1083
            ],
            "pageInfo": [
                609
            ],
            "__typename": [
                946
            ]
        },
        "Video": {
            "id": [
                946
            ],
            "accountId": [
                946
            ],
            "url": [
                946
            ],
            "contentType": [
                946
            ],
            "size": [
                461
            ],
            "filename": [
                946
            ],
            "externalId": [
                946
            ],
            "created": [
                946
            ],
            "modified": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "VoidStatementPayoutInput": {
            "reason": [
                946
            ],
            "__typename": [
                946
            ]
        },
        "Weekday": {},
        "WeightUnit": {},
        "WorkflowDateType": {},
        "WorkflowDimensionOffset": {
            "dimension": [
                1099
            ],
            "offsetDays": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowDimensionOffsetInput": {
            "dimension": [
                1099
            ],
            "offsetDays": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowScheduleDate": {
            "dateType": [
                1094
            ],
            "effectiveDate": [
                946
            ],
            "source": [
                1098
            ],
            "dimension": [
                1099
            ],
            "offsetDays": [
                461
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowScheduleDateSource": {},
        "WorkflowScheduleDimension": {},
        "WorkflowScheduleOffsets": {
            "rows": [
                1101
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowScheduleRow": {
            "dateType": [
                1094
            ],
            "enabled": [
                183
            ],
            "sortOrder": [
                461
            ],
            "offsets": [
                1095
            ],
            "modified": [
                183
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowScheduleRowInput": {
            "dateType": [
                1094
            ],
            "enabled": [
                183
            ],
            "sortOrder": [
                461
            ],
            "offsets": [
                1096
            ],
            "__typename": [
                946
            ]
        },
        "WorkflowSettings": {
            "cataloguingWorkflowEnabled": [
                183
            ],
            "requireDisplayNumbersToPublish": [
                183
            ],
            "photographyWorkflowEnabled": [
                183
            ],
            "conditionReportsRequireLogin": [
                183
            ],
            "__typename": [
                946
            ]
        }
    }
}