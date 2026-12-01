export default {
    "scalars": [
        1,
        8,
        10,
        11,
        18,
        21,
        26,
        27,
        30,
        36,
        37,
        48,
        56,
        62,
        69,
        73,
        87,
        89,
        90,
        99,
        103,
        106,
        107,
        111,
        123,
        128,
        132,
        135,
        137,
        140,
        148,
        150,
        159,
        160,
        163,
        164,
        175,
        178,
        180,
        187,
        188,
        191,
        196,
        200,
        209,
        212,
        213,
        214,
        215,
        224,
        233,
        234,
        238,
        265,
        267,
        268
    ],
    "types": {
        "Account": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "handle": [
                238
            ],
            "description": [
                238
            ],
            "imageUrl": [
                238
            ],
            "links": [
                136
            ],
            "bastaBidClient": [
                30
            ],
            "conditionReportsRequireLogin": [
                30
            ],
            "isUserSubscribed": [
                30
            ],
            "paymentDetails": [
                181
            ],
            "metafields": [
                151,
                {
                    "input": [
                        96
                    ]
                }
            ],
            "metafield": [
                149,
                {
                    "input": [
                        95,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "departments": [
                59,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "staffProfiles": [
                236,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "departmentId": [
                        103
                    ]
                }
            ],
            "sites": [
                230
            ],
            "__typename": [
                238
            ]
        },
        "AddressType": {},
        "Aggregator": {
            "name": [
                238
            ],
            "type": [
                21
            ],
            "__typename": [
                238
            ]
        },
        "Appointment": {
            "id": [
                103
            ],
            "type": [
                11
            ],
            "status": [
                10
            ],
            "site": [
                230
            ],
            "preferredStart": [
                238
            ],
            "preferredEnd": [
                238
            ],
            "scheduledStart": [
                238
            ],
            "scheduledEnd": [
                238
            ],
            "note": [
                238
            ],
            "cancelledByHouse": [
                30
            ],
            "cancellationReason": [
                238
            ],
            "documents": [
                6
            ],
            "created": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentBookingOptions": {
            "enabled": [
                30
            ],
            "sites": [
                230
            ],
            "earliestStart": [
                238
            ],
            "latestStart": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentConnection": {
            "edges": [
                9
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentDocument": {
            "type": [
                8
            ],
            "documentId": [
                103
            ],
            "number": [
                238
            ],
            "saleId": [
                103
            ],
            "itemIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentDocumentInput": {
            "type": [
                8
            ],
            "documentId": [
                103
            ],
            "itemIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentDocumentType": {},
        "AppointmentEdge": {
            "cursor": [
                238
            ],
            "node": [
                3
            ],
            "__typename": [
                238
            ]
        },
        "AppointmentStatus": {},
        "AppointmentType": {},
        "BankAccount": {
            "on_UkBankAccount": [
                247
            ],
            "on_IbanBankAccount": [
                104
            ],
            "__typename": [
                238
            ]
        },
        "BankAccountInput": {
            "uk": [
                248
            ],
            "iban": [
                105
            ],
            "__typename": [
                238
            ]
        },
        "BankDetails": {
            "accountName": [
                238
            ],
            "account": [
                12
            ],
            "country": [
                238
            ],
            "accountNumber": [
                238
            ],
            "sortCode": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "BankDetailsInput": {
            "accountName": [
                238
            ],
            "account": [
                13
            ],
            "accountNumber": [
                238
            ],
            "sortCode": [
                238
            ],
            "country": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "BastaLiveStream": {
            "enabled": [
                30
            ],
            "channelId": [
                238
            ],
            "publicUrl": [
                238
            ],
            "isLive": [
                30
            ],
            "currentViewers": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "Bid": {
            "id": [
                103
            ],
            "saleId": [
                238
            ],
            "itemId": [
                238
            ],
            "amount": [
                111
            ],
            "maxAmount": [
                111
            ],
            "date": [
                238
            ],
            "bidStatus": [
                26
            ],
            "bidderIdentifier": [
                238
            ],
            "paddle": [
                176
            ],
            "reactiveBid": [
                30
            ],
            "bidOrigin": [
                20
            ],
            "registration": [
                260
            ],
            "__typename": [
                238
            ]
        },
        "BidErrorCode": {},
        "BidIncrementTable": {
            "rangeRules": [
                193
            ],
            "__typename": [
                238
            ]
        },
        "BidOrigin": {
            "on_OnlineBidOrigin": [
                167
            ],
            "on_PaddleBidOrigin": [
                177
            ],
            "on_PhoneBidOrigin": [
                190
            ],
            "on_Aggregator": [
                2
            ],
            "__typename": [
                238
            ]
        },
        "BidOriginType": {},
        "BidPlaced": {
            "on_BidPlacedSuccess": [
                24
            ],
            "on_MaxBidPlacedSuccess": [
                146
            ],
            "on_BidPlacedError": [
                23
            ],
            "__typename": [
                238
            ]
        },
        "BidPlacedError": {
            "error": [
                238
            ],
            "errorCode": [
                18
            ],
            "__typename": [
                238
            ]
        },
        "BidPlacedSuccess": {
            "id": [
                238
            ],
            "amount": [
                111
            ],
            "date": [
                238
            ],
            "bidStatus": [
                26
            ],
            "registration": [
                260
            ],
            "__typename": [
                238
            ]
        },
        "BidRestrictions": {
            "acceptedRegistrationRequired": [
                30
            ],
            "phoneRegistrationOpen": [
                30
            ],
            "phoneRegistrationClosesAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "BidStatus": {},
        "BidType": {},
        "BidderVerificationInput": {
            "successUrl": [
                238
            ],
            "cancelUrl": [
                238
            ],
            "renderMode": [
                196
            ],
            "__typename": [
                238
            ]
        },
        "BidderVerificationLink": {
            "url": [
                238
            ],
            "clientSecret": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Boolean": {},
        "BuyerPremium": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "currency": [
                238
            ],
            "calculationType": [
                87
            ],
            "minimum": [
                111
            ],
            "maximum": [
                111
            ],
            "bands": [
                32
            ],
            "__typename": [
                238
            ]
        },
        "BuyerPremiumBand": {
            "lowerLimit": [
                111
            ],
            "upperLteLimit": [
                111
            ],
            "type": [
                89
            ],
            "value": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "CancelAppointmentInput": {
            "appointmentId": [
                103
            ],
            "reason": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Card": {
            "id": [
                238
            ],
            "brand": [
                238
            ],
            "expirationMonth": [
                111
            ],
            "expirationYear": [
                111
            ],
            "last4": [
                238
            ],
            "isDefault": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "Checkout": {
            "on_StripeCheckout": [
                239
            ],
            "__typename": [
                238
            ]
        },
        "CheckoutStatus": {},
        "ClosingMethod": {},
        "ConditionReport": {
            "text": [
                135
            ],
            "images": [
                110
            ],
            "__typename": [
                238
            ]
        },
        "ConsignmentContractSigning": {
            "consignorName": [
                238
            ],
            "houseName": [
                238
            ],
            "houseLogoUrl": [
                238
            ],
            "consignmentReference": [
                238
            ],
            "revision": [
                111
            ],
            "documentUrl": [
                238
            ],
            "documentUrlExpiresAt": [
                238
            ],
            "expiresAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Consignor": {
            "userId": [
                238
            ],
            "isMain": [
                30
            ],
            "username": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPostsaleAdvice": {
            "id": [
                103
            ],
            "saleId": [
                238
            ],
            "saleTitle": [
                238
            ],
            "saleDate": [
                238
            ],
            "sentAt": [
                238
            ],
            "download": [
                65
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPostsaleAdviceConnection": {
            "edges": [
                43
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPostsaleAdviceEdge": {
            "cursor": [
                238
            ],
            "node": [
                41
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPresaleAdvice": {
            "id": [
                103
            ],
            "saleId": [
                238
            ],
            "saleTitle": [
                238
            ],
            "saleDate": [
                238
            ],
            "sentAt": [
                238
            ],
            "download": [
                65
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPresaleAdviceConnection": {
            "edges": [
                46
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "ConsignorPresaleAdviceEdge": {
            "cursor": [
                238
            ],
            "node": [
                44
            ],
            "__typename": [
                238
            ]
        },
        "CounterOfferInput": {
            "offerId": [
                103
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "message": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Country": {},
        "CreatePhoneInput": {
            "phoneNumber": [
                238
            ],
            "phoneType": [
                191
            ],
            "isPrimary": [
                30
            ],
            "label": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "CreateSaleItemRegistrationInput": {
            "saleId": [
                238
            ],
            "itemId": [
                238
            ],
            "type": [
                213
            ],
            "identifier": [
                238
            ],
            "preferredPhoneNumberId": [
                103
            ],
            "alternativePhoneNumberIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "CreateSaleRegistrationInput": {
            "saleId": [
                238
            ],
            "type": [
                213
            ],
            "identifier": [
                238
            ],
            "preferredPhoneNumberId": [
                103
            ],
            "alternativePhoneNumberIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "CreateValuationPhotoUploadUrlInput": {
            "accountId": [
                103
            ],
            "contentType": [
                238
            ],
            "filename": [
                238
            ],
            "size": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "Creator": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "slug": [
                238
            ],
            "parentId": [
                103
            ],
            "parent": [
                53
            ],
            "children": [
                53
            ],
            "type": [
                56
            ],
            "path": [
                238
            ],
            "yearFrom": [
                238
            ],
            "yearTo": [
                238
            ],
            "nationality": [
                238
            ],
            "biography": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "CreatorConnection": {
            "edges": [
                55
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "CreatorEdge": {
            "cursor": [
                238
            ],
            "node": [
                53
            ],
            "__typename": [
                238
            ]
        },
        "CreatorType": {},
        "CurrentItem": {
            "item": [
                114
            ],
            "cursor": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Department": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "slug": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "DepartmentConnection": {
            "edges": [
                60
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "DepartmentEdge": {
            "cursor": [
                238
            ],
            "node": [
                58
            ],
            "__typename": [
                238
            ]
        },
        "DirectSell": {
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "source": [
                62
            ],
            "timestamp": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "DirectSellSource": {},
        "DirectSellsConnection": {
            "edges": [
                64
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "DirectSellsEdge": {
            "cursor": [
                238
            ],
            "node": [
                114
            ],
            "__typename": [
                238
            ]
        },
        "DocumentDownload": {
            "url": [
                238
            ],
            "expiresAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "DutchBid": {
            "id": [
                103
            ],
            "amount": [
                111
            ],
            "placedAt": [
                238
            ],
            "mine": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "DutchBidConnection": {
            "edges": [
                68
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "DutchBidEdge": {
            "cursor": [
                238
            ],
            "node": [
                66
            ],
            "__typename": [
                238
            ]
        },
        "DutchBidErrorCode": {},
        "DutchBidPlaced": {
            "on_DutchBidPlacedSuccess": [
                72
            ],
            "on_DutchBidPlacedError": [
                71
            ],
            "__typename": [
                238
            ]
        },
        "DutchBidPlacedError": {
            "errorCode": [
                69
            ],
            "__typename": [
                238
            ]
        },
        "DutchBidPlacedSuccess": {
            "id": [
                238
            ],
            "amount": [
                111
            ],
            "quantityRequested": [
                111
            ],
            "quantityAllocated": [
                111
            ],
            "placedAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "DutchItemStatus": {},
        "DutchNextDrop": {
            "price": [
                111
            ],
            "at": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "DutchPrice": {
            "current": [
                111
            ],
            "nextDrop": [
                74
            ],
            "__typename": [
                238
            ]
        },
        "DutchPriceDrop": {
            "at": [
                238
            ],
            "price": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "DutchSale": {
            "id": [
                103
            ],
            "accountId": [
                238
            ],
            "title": [
                238
            ],
            "description": [
                238
            ],
            "currency": [
                238
            ],
            "status": [
                214
            ],
            "dates": [
                207
            ],
            "saleFormat": [
                209
            ],
            "images": [
                110
            ],
            "items": [
                79,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "__typename": [
                238
            ]
        },
        "DutchSaleItem": {
            "id": [
                103
            ],
            "saleId": [
                238
            ],
            "status": [
                73
            ],
            "availableUnits": [
                111
            ],
            "unitsRemaining": [
                111
            ],
            "totalBids": [
                111
            ],
            "openTime": [
                238
            ],
            "endTime": [
                238
            ],
            "price": [
                75
            ],
            "schedule": [
                81
            ],
            "title": [
                238
            ],
            "subTitle": [
                238
            ],
            "conditionReport": [
                38
            ],
            "description": [
                238
            ],
            "images": [
                110
            ],
            "bids": [
                67,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "__typename": [
                238
            ]
        },
        "DutchSaleItemConnection": {
            "edges": [
                80
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "DutchSaleItemEdge": {
            "cursor": [
                238
            ],
            "node": [
                78
            ],
            "__typename": [
                238
            ]
        },
        "DutchSchedule": {
            "startingAmount": [
                111
            ],
            "drops": [
                76
            ],
            "__typename": [
                238
            ]
        },
        "Estimate": {
            "low": [
                111
            ],
            "high": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "ExternalLiveStream": {
            "url": [
                238
            ],
            "type": [
                140
            ],
            "created": [
                238
            ],
            "updated": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "FacetCount": {
            "fieldName": [
                238
            ],
            "counts": [
                86
            ],
            "stats": [
                85
            ],
            "__typename": [
                238
            ]
        },
        "FacetStats": {
            "avg": [
                90
            ],
            "max": [
                90
            ],
            "min": [
                90
            ],
            "sum": [
                90
            ],
            "totalValues": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "FacetValue": {
            "value": [
                238
            ],
            "count": [
                111
            ],
            "highlighted": [
                238
            ],
            "label": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "FeeCalculationType": {},
        "FeeRule": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "type": [
                89
            ],
            "value": [
                111
            ],
            "upperLteLimit": [
                111
            ],
            "lowerLimit": [
                111
            ],
            "calculationType": [
                87
            ],
            "__typename": [
                238
            ]
        },
        "FeeRuleType": {},
        "Float": {},
        "FollowConsignorResult": {
            "consignorId": [
                103
            ],
            "following": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "FollowedConsignor": {
            "consignorId": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "FollowedConsignorsConnection": {
            "edges": [
                94
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "FollowedConsignorsEdge": {
            "cursor": [
                238
            ],
            "node": [
                92
            ],
            "__typename": [
                238
            ]
        },
        "GetMetafieldInput": {
            "key": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "GetMetafieldsInput": {
            "keys": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "GetUserBidsInput": {
            "userId": [
                238
            ],
            "first": [
                111
            ],
            "after": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "HammerVAT": {
            "kind": [
                99
            ],
            "glyph": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "HammerVATKind": {},
        "HighlightedItemConnection": {
            "edges": [
                101
            ],
            "__typename": [
                238
            ]
        },
        "HighlightedItemEdge": {
            "node": [
                114
            ],
            "position": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "HttpHeader": {
            "key": [
                238
            ],
            "value": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ID": {},
        "IbanBankAccount": {
            "iban": [
                238
            ],
            "bic": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "IbanBankAccountInput": {
            "iban": [
                238
            ],
            "bic": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "IdType": {},
        "IdVerificationState": {},
        "IdVerificationStatus": {
            "verified": [
                30
            ],
            "modifiedAt": [
                238
            ],
            "status": [
                107
            ],
            "failureReason": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "IdentityVerificationSession": {
            "on_StripeIdentityVerificationSession": [
                240
            ],
            "__typename": [
                238
            ]
        },
        "Image": {
            "id": [
                238
            ],
            "url": [
                238
            ],
            "order": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "Int": {},
        "Invoice": {
            "revision": [
                111
            ],
            "issuedAt": [
                238
            ],
            "dueDate": [
                238
            ],
            "download": [
                65
            ],
            "__typename": [
                238
            ]
        },
        "InvoiceTaxBand": {
            "name": [
                238
            ],
            "rateBps": [
                111
            ],
            "basisTotal": [
                111
            ],
            "taxTotal": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "Item": {
            "id": [
                103
            ],
            "cursor": [
                238
            ],
            "saleId": [
                238
            ],
            "accountId": [
                238
            ],
            "title": [
                238
            ],
            "subTitle": [
                238
            ],
            "conditionReport": [
                38
            ],
            "description": [
                238
            ],
            "currency": [
                238
            ],
            "estimates": [
                82
            ],
            "currentBid": [
                111
            ],
            "bidStatus": [
                26
            ],
            "totalBids": [
                111
            ],
            "bids": [
                17,
                {
                    "collapseSequentialUserBids": [
                        30
                    ]
                }
            ],
            "userBids": [
                17
            ],
            "reserveMet": [
                30
            ],
            "reserveStatus": [
                200
            ],
            "nextAsks": [
                111,
                {
                    "iterations": [
                        111
                    ]
                }
            ],
            "incrementTable": [
                19
            ],
            "itemDates": [
                116
            ],
            "dates": [
                116
            ],
            "status": [
                132
            ],
            "itemResult": [
                128
            ],
            "startingBid": [
                111
            ],
            "images": [
                110
            ],
            "slug": [
                238
            ],
            "slugFullPath": [
                238
            ],
            "itemNumber": [
                111
            ],
            "displayNumber": [
                238
            ],
            "highlight": [
                118
            ],
            "notifications": [
                121
            ],
            "isUserSubscribed": [
                30
            ],
            "subscriberCount": [
                111
            ],
            "allowedBidTypes": [
                27
            ],
            "specifications": [
                131
            ],
            "specificationsV2": [
                131
            ],
            "packaging": [
                125
            ],
            "prevItem": [
                114,
                {
                    "sortBy": [
                        123
                    ]
                }
            ],
            "nextItem": [
                114,
                {
                    "sortBy": [
                        123
                    ]
                }
            ],
            "externalId": [
                238
            ],
            "location": [
                238
            ],
            "closingTimeCountdown": [
                111
            ],
            "metafields": [
                151,
                {
                    "input": [
                        96
                    ]
                }
            ],
            "metafield": [
                149,
                {
                    "input": [
                        95,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "userItemRegistrations": [
                255
            ],
            "feeRules": [
                88
            ],
            "buyerPremiums": [
                31
            ],
            "hammerVAT": [
                98
            ],
            "hidden": [
                30
            ],
            "schema": [
                129
            ],
            "tags": [
                246
            ],
            "offers": [
                165,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "status": [
                        164
                    ]
                }
            ],
            "offerEnabled": [
                30
            ],
            "buyNowEnabled": [
                30
            ],
            "buyNowPrice": [
                111
            ],
            "directSell": [
                61
            ],
            "consignors": [
                40
            ],
            "site": [
                230
            ],
            "siteLocation": [
                232
            ],
            "sectionMarkers": [
                225
            ],
            "citesLicenceNumber": [
                238
            ],
            "requirements": [
                126
            ],
            "creators": [
                53
            ],
            "__typename": [
                238
            ]
        },
        "ItemChanged": {
            "on_Item": [
                114
            ],
            "on_ServerTime": [
                226
            ],
            "on_Node": [
                158
            ],
            "__typename": [
                238
            ]
        },
        "ItemDates": {
            "openDate": [
                238
            ],
            "closingStart": [
                238
            ],
            "closingEnd": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemFairWarningNotification": {
            "id": [
                238
            ],
            "date": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemHighlight": {
            "enabled": [
                30
            ],
            "position": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "ItemIdsFilter": {
            "itemIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "ItemMessageNotification": {
            "id": [
                238
            ],
            "message": [
                238
            ],
            "date": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemNotification": {
            "on_ItemMessageNotification": [
                120
            ],
            "on_ItemFairWarningNotification": [
                117
            ],
            "on_ItemOfferPlacedNotification": [
                122
            ],
            "on_ItemSoldNotification": [
                130
            ],
            "__typename": [
                238
            ]
        },
        "ItemOfferPlacedNotification": {
            "id": [
                238
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "referenceId": [
                238
            ],
            "date": [
                238
            ],
            "buyerIdentifier": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemOrderField": {},
        "ItemOrderInput": {
            "field": [
                123
            ],
            "direction": [
                180
            ],
            "__typename": [
                238
            ]
        },
        "ItemPackaging": {
            "id": [
                238
            ],
            "quantity": [
                111
            ],
            "boxedHeight": [
                90
            ],
            "boxedLength": [
                90
            ],
            "boxedDepth": [
                90
            ],
            "boxedMeasurementUnit": [
                148
            ],
            "boxedWeight": [
                90
            ],
            "boxedWeightUnit": [
                268
            ],
            "created": [
                238
            ],
            "modified": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemRequirement": {
            "glyph": [
                238
            ],
            "text": [
                238
            ],
            "values": [
                127
            ],
            "__typename": [
                238
            ]
        },
        "ItemRequirementValue": {
            "label": [
                238
            ],
            "value": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemResult": {},
        "ItemSchema": {
            "id": [
                103
            ],
            "definition": [
                135
            ],
            "data": [
                135
            ],
            "__typename": [
                238
            ]
        },
        "ItemSoldNotification": {
            "id": [
                238
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "source": [
                62
            ],
            "referenceId": [
                238
            ],
            "date": [
                238
            ],
            "buyerIdentifier": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemSpecifications": {
            "id": [
                238
            ],
            "type": [
                234
            ],
            "subType": [
                233
            ],
            "height": [
                90
            ],
            "length": [
                90
            ],
            "depth": [
                90
            ],
            "diameter": [
                90
            ],
            "measurementUnit": [
                148
            ],
            "weight": [
                90
            ],
            "weightUnit": [
                268
            ],
            "quantity": [
                111
            ],
            "created": [
                238
            ],
            "modified": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ItemStatus": {},
        "ItemsConnection": {
            "edges": [
                134
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "ItemsEdge": {
            "cursor": [
                238
            ],
            "node": [
                114
            ],
            "__typename": [
                238
            ]
        },
        "JSON": {},
        "Link": {
            "type": [
                137
            ],
            "url": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "LinkType": {},
        "LiveItem": {
            "item": [
                114
            ],
            "cursor": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "LiveStream": {
            "url": [
                238
            ],
            "type": [
                140
            ],
            "created": [
                238
            ],
            "updated": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "LiveStreamType": {},
        "LiveVideoStream": {
            "on_ExternalLiveStream": [
                83
            ],
            "on_BastaLiveStream": [
                16
            ],
            "__typename": [
                238
            ]
        },
        "MailingAddress": {
            "id": [
                238
            ],
            "name": [
                238
            ],
            "company": [
                238
            ],
            "phone": [
                238
            ],
            "line1": [
                238
            ],
            "line2": [
                238
            ],
            "city": [
                238
            ],
            "state": [
                238
            ],
            "postalCode": [
                238
            ],
            "country": [
                48
            ],
            "isPrimary": [
                30
            ],
            "addressType": [
                1
            ],
            "label": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "MailingAddressInput": {
            "id": [
                238
            ],
            "name": [
                238
            ],
            "company": [
                238
            ],
            "phone": [
                238
            ],
            "line1": [
                238
            ],
            "line2": [
                238
            ],
            "city": [
                238
            ],
            "state": [
                238
            ],
            "postalCode": [
                238
            ],
            "country": [
                48
            ],
            "isPrimary": [
                30
            ],
            "label": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "MakeOfferInput": {
            "itemId": [
                238
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "message": [
                238
            ],
            "saleId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "MaxBidPlaced": {
            "on_MaxBidPlacedSuccess": [
                146
            ],
            "on_BidPlacedError": [
                23
            ],
            "__typename": [
                238
            ]
        },
        "MaxBidPlacedSuccess": {
            "id": [
                238
            ],
            "amount": [
                111
            ],
            "maxAmount": [
                111
            ],
            "bidStatus": [
                26
            ],
            "date": [
                238
            ],
            "registration": [
                260
            ],
            "__typename": [
                238
            ]
        },
        "Me": {
            "userId": [
                238
            ],
            "firstName": [
                238
            ],
            "lastName": [
                238
            ],
            "email": [
                238
            ],
            "username": [
                238
            ],
            "emailVerified": [
                30
            ],
            "bids": [
                253,
                {
                    "first": [
                        111,
                        "Int!"
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "offers": [
                165,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "status": [
                        164
                    ]
                }
            ],
            "directSells": [
                63,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "followedConsignors": [
                93,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "accounts": [
                0
            ],
            "verifiedAsBidder": [
                30
            ],
            "saleSubscriptions": [
                205,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "saleItemSubscriptions": [
                133,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "notificationSettings": [
                258
            ],
            "latestItemBids": [
                133,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "billingAddress": [
                142
            ],
            "shippingAddress": [
                142
            ],
            "addresses": [
                142
            ],
            "phoneAddresses": [
                189
            ],
            "defaultPaymentMethod": [
                182
            ],
            "paymentMethods": [
                182
            ],
            "blocked": [
                30
            ],
            "idVerificationStatus": [
                108
            ],
            "bankDetails": [
                14
            ],
            "presaleAdvices": [
                45,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "postsaleAdvices": [
                42,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "appointments": [
                5,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "upcomingOnly": [
                        30
                    ]
                }
            ],
            "appointmentBookingOptions": [
                4
            ],
            "orders": [
                171,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "order": [
                168,
                {
                    "id": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "valuationRequests": [
                155,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "__typename": [
                238
            ]
        },
        "MeasurementUnit": {},
        "Metafield": {
            "id": [
                103
            ],
            "key": [
                238
            ],
            "value": [
                238
            ],
            "valueType": [
                150
            ],
            "__typename": [
                238
            ]
        },
        "MetafieldValueType": {},
        "MetafieldsConnection": {
            "edges": [
                152
            ],
            "nodes": [
                149
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "MetafieldsEdge": {
            "cursor": [
                238
            ],
            "node": [
                149
            ],
            "__typename": [
                238
            ]
        },
        "Mutation": {
            "bidOnItem": [
                22,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ],
                    "amount": [
                        111,
                        "Int!"
                    ],
                    "type": [
                        27,
                        "BidType!"
                    ]
                }
            ],
            "setMyNotificationPreferences": [
                256,
                {
                    "preferences": [
                        257,
                        "[UserNotificationPreferenceInput!]!"
                    ]
                }
            ],
            "placeDutchBid": [
                70,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ],
                    "quantity": [
                        111,
                        "Int!"
                    ],
                    "amount": [
                        111,
                        "Int!"
                    ]
                }
            ],
            "maxBidOnItem": [
                145,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ],
                    "maxAmount": [
                        111,
                        "Int!"
                    ]
                }
            ],
            "createBidderVerification": [
                29,
                {
                    "input": [
                        28
                    ]
                }
            ],
            "createIdentityVerificationSession": [
                109
            ],
            "acceptBidderTerms": [
                238
            ],
            "subscribeToAccount": [
                251,
                {
                    "accountId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "unsubscribeFromAccount": [
                103,
                {
                    "accountId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "followConsignor": [
                91,
                {
                    "consignorId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "unfollowConsignor": [
                91,
                {
                    "consignorId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "subsribeToItem": [
                259,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "unsubscribeFromItem": [
                103,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "subscribeToSale": [
                261,
                {
                    "saleId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "unsubscribeFromSale": [
                103,
                {
                    "saleId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "createPaymentProviderSession": [
                183,
                {
                    "input": [
                        184,
                        "PaymentProviderSessionInput!"
                    ]
                }
            ],
            "updateUser": [
                147,
                {
                    "input": [
                        250,
                        "UpdateUserInput!"
                    ]
                }
            ],
            "updateMyBankDetails": [
                14,
                {
                    "input": [
                        15,
                        "BankDetailsInput!"
                    ]
                }
            ],
            "deleteMyBankDetails": [
                30
            ],
            "createPhone": [
                189,
                {
                    "input": [
                        49,
                        "CreatePhoneInput!"
                    ]
                }
            ],
            "updatePhone": [
                189,
                {
                    "input": [
                        249,
                        "UpdatePhoneInput!"
                    ]
                }
            ],
            "deletePhone": [
                30,
                {
                    "phoneId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "setDefaultPaymentMethod": [
                182,
                {
                    "input": [
                        227,
                        "SetDefaultPaymentMethodInput!"
                    ]
                }
            ],
            "removePaymentMethod": [
                195,
                {
                    "input": [
                        194,
                        "RemovePaymentMethodInput!"
                    ]
                }
            ],
            "orderCheckout": [
                35,
                {
                    "input": [
                        170,
                        "OrderCheckoutInput!"
                    ]
                }
            ],
            "makeOffer": [
                161,
                {
                    "input": [
                        144,
                        "MakeOfferInput!"
                    ]
                }
            ],
            "counterOffer": [
                161,
                {
                    "input": [
                        47,
                        "CounterOfferInput!"
                    ]
                }
            ],
            "acceptCounter": [
                161,
                {
                    "offerId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "withdrawOffer": [
                161,
                {
                    "offerId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "createSaleRegistration": [
                260,
                {
                    "input": [
                        51,
                        "CreateSaleRegistrationInput!"
                    ]
                }
            ],
            "createSaleItemRegistration": [
                255,
                {
                    "input": [
                        50,
                        "CreateSaleItemRegistrationInput!"
                    ]
                }
            ],
            "signConsignmentContract": [
                229,
                {
                    "input": [
                        228,
                        "SignConsignmentContractInput!"
                    ]
                }
            ],
            "createValuationPhotoUploadUrl": [
                264,
                {
                    "input": [
                        52,
                        "CreateValuationPhotoUploadUrlInput!"
                    ]
                }
            ],
            "submitValuationRequest": [
                244,
                {
                    "input": [
                        242,
                        "SubmitValuationRequestInput!"
                    ]
                }
            ],
            "requestAppointment": [
                3,
                {
                    "input": [
                        197,
                        "RequestAppointmentInput!"
                    ]
                }
            ],
            "cancelAppointment": [
                3,
                {
                    "input": [
                        33,
                        "CancelAppointmentInput!"
                    ]
                }
            ],
            "requestConditionReport": [
                199,
                {
                    "input": [
                        198,
                        "RequestConditionReportInput!"
                    ]
                }
            ],
            "__typename": [
                238
            ]
        },
        "MyValuationRequest": {
            "id": [
                103
            ],
            "reference": [
                238
            ],
            "submittedAt": [
                238
            ],
            "status": [
                265
            ],
            "items": [
                157
            ],
            "__typename": [
                238
            ]
        },
        "MyValuationRequestConnection": {
            "edges": [
                156
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "MyValuationRequestEdge": {
            "cursor": [
                238
            ],
            "node": [
                154
            ],
            "__typename": [
                238
            ]
        },
        "MyValuationRequestItem": {
            "title": [
                238
            ],
            "itemTypeName": [
                238
            ],
            "photoUrl": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Node": {
            "id": [
                103
            ],
            "on_Department": [
                58
            ],
            "on_DutchSale": [
                77
            ],
            "on_FeeRule": [
                88
            ],
            "on_Item": [
                114
            ],
            "on_Metafield": [
                149
            ],
            "on_Sale": [
                201
            ],
            "on_StaffProfile": [
                235
            ],
            "on_UserBid": [
                252
            ],
            "__typename": [
                238
            ]
        },
        "NotificationChannel": {},
        "NotificationEvent": {},
        "Offer": {
            "id": [
                103
            ],
            "itemId": [
                238
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "status": [
                164
            ],
            "message": [
                238
            ],
            "awaitingParty": [
                163
            ],
            "counters": [
                162
            ],
            "created": [
                238
            ],
            "modified": [
                238
            ],
            "expiresAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "OfferCounter": {
            "id": [
                103
            ],
            "party": [
                163
            ],
            "amount": [
                111
            ],
            "currency": [
                238
            ],
            "message": [
                238
            ],
            "created": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "OfferParty": {},
        "OfferStatus": {},
        "OffersConnection": {
            "edges": [
                166
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "OffersEdge": {
            "cursor": [
                238
            ],
            "node": [
                161
            ],
            "__typename": [
                238
            ]
        },
        "OnlineBidOrigin": {
            "type": [
                21
            ],
            "__typename": [
                238
            ]
        },
        "Order": {
            "id": [
                103
            ],
            "saleId": [
                103
            ],
            "title": [
                238
            ],
            "currency": [
                238
            ],
            "status": [
                175
            ],
            "lines": [
                173
            ],
            "charges": [
                169
            ],
            "chargesTotal": [
                111
            ],
            "billingAddress": [
                142
            ],
            "shippingAddress": [
                142
            ],
            "total": [
                111
            ],
            "totalIncludingTax": [
                111
            ],
            "amountPaid": [
                111
            ],
            "amountDue": [
                111
            ],
            "amountRefunded": [
                111
            ],
            "payableOnline": [
                30
            ],
            "checkout": [
                35
            ],
            "taxTotal": [
                111
            ],
            "taxBands": [
                113
            ],
            "buyersPremiumTotal": [
                111
            ],
            "dueAt": [
                238
            ],
            "invoiceNumber": [
                238
            ],
            "invoice": [
                112
            ],
            "created": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "OrderCharge": {
            "description": [
                238
            ],
            "amount": [
                111
            ],
            "fees": [
                174
            ],
            "__typename": [
                238
            ]
        },
        "OrderCheckoutInput": {
            "orderId": [
                103
            ],
            "returnUrl": [
                238
            ],
            "saveCard": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "OrderConnection": {
            "edges": [
                172
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "OrderEdge": {
            "cursor": [
                238
            ],
            "node": [
                168
            ],
            "__typename": [
                238
            ]
        },
        "OrderLine": {
            "itemId": [
                103
            ],
            "description": [
                238
            ],
            "hammer": [
                111
            ],
            "fees": [
                174
            ],
            "total": [
                111
            ],
            "taxTotal": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "OrderLineFee": {
            "name": [
                238
            ],
            "amount": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "OrderStatus": {},
        "Paddle": {
            "identifier": [
                238
            ],
            "type": [
                178
            ],
            "created": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "PaddleBidOrigin": {
            "type": [
                21
            ],
            "__typename": [
                238
            ]
        },
        "PaddleType": {},
        "PageInfo": {
            "startCursor": [
                103
            ],
            "endCursor": [
                103
            ],
            "hasNextPage": [
                30
            ],
            "totalRecords": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "PaginationDirection": {},
        "PaymentDetails": {
            "bidderPremium": [
                90
            ],
            "__typename": [
                238
            ]
        },
        "PaymentMethod": {
            "on_Card": [
                34
            ],
            "__typename": [
                238
            ]
        },
        "PaymentProviderSession": {
            "on_StripePaymentProviderSession": [
                241
            ],
            "__typename": [
                238
            ]
        },
        "PaymentProviderSessionInput": {
            "accountId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "PaymentSession": {
            "url": [
                238
            ],
            "status": [
                187
            ],
            "__typename": [
                238
            ]
        },
        "PaymentSessionInput": {
            "saleId": [
                238
            ],
            "itemId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "PaymentSessionStatus": {},
        "Permission": {},
        "PhoneAddress": {
            "id": [
                238
            ],
            "phoneType": [
                191
            ],
            "phoneNumber": [
                238
            ],
            "label": [
                238
            ],
            "isPrimary": [
                30
            ],
            "verifiedAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "PhoneBidOrigin": {
            "type": [
                21
            ],
            "__typename": [
                238
            ]
        },
        "PhoneType": {},
        "Query": {
            "account": [
                0,
                {
                    "id": [
                        238,
                        "String!"
                    ],
                    "idType": [
                        106
                    ]
                }
            ],
            "sales": [
                205,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "filter": [
                        208
                    ],
                    "idType": [
                        106
                    ]
                }
            ],
            "sale": [
                201,
                {
                    "id": [
                        238,
                        "String!"
                    ],
                    "idType": [
                        106
                    ]
                }
            ],
            "saleV2": [
                216,
                {
                    "id": [
                        238,
                        "String!"
                    ],
                    "idType": [
                        106
                    ]
                }
            ],
            "salesV2": [
                217,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "filter": [
                        208
                    ],
                    "idType": [
                        106
                    ]
                }
            ],
            "saleItem": [
                114,
                {
                    "saleId": [
                        238,
                        "String!"
                    ],
                    "itemId": [
                        238,
                        "String!"
                    ]
                }
            ],
            "accountSaleItems": [
                133,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "filter": [
                        210
                    ]
                }
            ],
            "creators": [
                54,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "parentId": [
                        103
                    ],
                    "includeChildren": [
                        30
                    ],
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "saleItemByURI": [
                114,
                {
                    "uri": [
                        238,
                        "String!"
                    ]
                }
            ],
            "bids": [
                253,
                {
                    "userId": [
                        238,
                        "String!"
                    ],
                    "first": [
                        111,
                        "Int!"
                    ],
                    "after": [
                        238
                    ]
                }
            ],
            "me": [
                147
            ],
            "isFollowingConsignor": [
                30,
                {
                    "consignorId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "consignorFollowerCount": [
                111,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "consignorId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "serverTime": [
                226
            ],
            "paymentSession": [
                185,
                {
                    "input": [
                        186
                    ]
                }
            ],
            "search": [
                221,
                {
                    "accountId": [
                        238,
                        "String!"
                    ],
                    "type": [
                        224,
                        "SearchType!"
                    ],
                    "query": [
                        238,
                        "String!"
                    ],
                    "first": [
                        111
                    ],
                    "page": [
                        111
                    ],
                    "queryBy": [
                        238,
                        "[String!]"
                    ],
                    "orderBy": [
                        238
                    ],
                    "filterBy": [
                        238
                    ],
                    "facetBy": [
                        238,
                        "[String!]"
                    ]
                }
            ],
            "offer": [
                161,
                {
                    "id": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "consignmentContractSigning": [
                39,
                {
                    "code": [
                        238,
                        "String!"
                    ]
                }
            ],
            "valuationForm": [
                262,
                {
                    "accountId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "__typename": [
                238
            ]
        },
        "RangeRule": {
            "highRange": [
                111
            ],
            "lowRange": [
                111
            ],
            "step": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "RemovePaymentMethodInput": {
            "paymentMethodId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "RemovePaymentMethodPayload": {
            "removedPaymentMethodId": [
                238
            ],
            "paymentMethods": [
                182
            ],
            "defaultPaymentMethod": [
                182
            ],
            "__typename": [
                238
            ]
        },
        "RenderMode": {},
        "RequestAppointmentInput": {
            "appointmentId": [
                103
            ],
            "type": [
                11
            ],
            "siteId": [
                103
            ],
            "preferredStart": [
                238
            ],
            "preferredEnd": [
                238
            ],
            "note": [
                238
            ],
            "documents": [
                7
            ],
            "__typename": [
                238
            ]
        },
        "RequestConditionReportInput": {
            "accountId": [
                103
            ],
            "requestId": [
                103
            ],
            "saleId": [
                103
            ],
            "itemId": [
                103
            ],
            "name": [
                238
            ],
            "email": [
                238
            ],
            "phone": [
                238
            ],
            "message": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "RequestConditionReportPayload": {
            "reference": [
                238
            ],
            "submittedAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ReserveStatus": {},
        "Sale": {
            "id": [
                103
            ],
            "cursor": [
                238
            ],
            "accountId": [
                238
            ],
            "title": [
                238
            ],
            "description": [
                238
            ],
            "currency": [
                238
            ],
            "status": [
                214
            ],
            "items": [
                133,
                {
                    "first": [
                        111
                    ],
                    "after": [
                        238
                    ],
                    "filter": [
                        210
                    ],
                    "order": [
                        124
                    ]
                }
            ],
            "incrementTable": [
                19
            ],
            "sequenceNumber": [
                111
            ],
            "saleNumber": [
                111
            ],
            "saleCode": [
                238
            ],
            "dates": [
                207
            ],
            "saleFormat": [
                209
            ],
            "closingMethod": [
                37
            ],
            "images": [
                110
            ],
            "themeType": [
                111
            ],
            "slug": [
                238
            ],
            "slugFullPath": [
                238
            ],
            "type": [
                215
            ],
            "liveStream": [
                139
            ],
            "liveVideoStream": [
                141
            ],
            "liveItem": [
                138
            ],
            "userPaddle": [
                176
            ],
            "userSaleRegistrations": [
                260
            ],
            "isUserSubscribed": [
                30
            ],
            "externalId": [
                238
            ],
            "location": [
                238
            ],
            "metafields": [
                151,
                {
                    "input": [
                        96
                    ]
                }
            ],
            "metafield": [
                149,
                {
                    "input": [
                        95,
                        "GetMetafieldInput!"
                    ]
                }
            ],
            "bidRestrictions": [
                25
            ],
            "highlighted": [
                100
            ],
            "feeRules": [
                88
            ],
            "sectionMarkers": [
                225
            ],
            "site": [
                230
            ],
            "viewingTimes": [
                238
            ],
            "buyersNotes": [
                238
            ],
            "feesApplyInfo": [
                238
            ],
            "saleContact": [
                206
            ],
            "__typename": [
                238
            ]
        },
        "SaleActivity": {
            "on_Sale": [
                201
            ],
            "on_Item": [
                114
            ],
            "on_Node": [
                158
            ],
            "on_SaleV2": [
                216
            ],
            "__typename": [
                238
            ]
        },
        "SaleActivityV2": {
            "on_Sale": [
                201
            ],
            "on_Item": [
                114
            ],
            "on_DutchSale": [
                77
            ],
            "on_DutchSaleItem": [
                78
            ],
            "on_Node": [
                158
            ],
            "on_SaleV2": [
                216
            ],
            "__typename": [
                238
            ]
        },
        "SaleChanged": {
            "on_Sale": [
                201
            ],
            "on_ServerTime": [
                226
            ],
            "on_Node": [
                158
            ],
            "on_SaleV2": [
                216
            ],
            "__typename": [
                238
            ]
        },
        "SaleConnection": {
            "edges": [
                219
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "SaleContact": {
            "name": [
                238
            ],
            "email": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SaleDates": {
            "closingDate": [
                238
            ],
            "openDate": [
                238
            ],
            "liveDate": [
                238
            ],
            "effectiveClosingDate": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SaleFilter": {
            "statuses": [
                214
            ],
            "__typename": [
                238
            ]
        },
        "SaleFormat": {},
        "SaleItemFilter": {
            "statuses": [
                132
            ],
            "itemIds": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SaleRegistrationPolicyResult": {
            "code": [
                238
            ],
            "passed": [
                30
            ],
            "description": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SaleRegistrationStatus": {},
        "SaleRegistrationType": {},
        "SaleStatus": {},
        "SaleType": {},
        "SaleV2": {
            "id": [
                103
            ],
            "accountId": [
                238
            ],
            "title": [
                238
            ],
            "description": [
                238
            ],
            "currency": [
                238
            ],
            "status": [
                214
            ],
            "dates": [
                207
            ],
            "saleFormat": [
                209
            ],
            "on_DutchSale": [
                77
            ],
            "on_Sale": [
                201
            ],
            "__typename": [
                238
            ]
        },
        "SaleV2Connection": {
            "edges": [
                218
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "SaleV2Edge": {
            "cursor": [
                238
            ],
            "node": [
                216
            ],
            "__typename": [
                238
            ]
        },
        "SalesEdge": {
            "cursor": [
                238
            ],
            "node": [
                201
            ],
            "__typename": [
                238
            ]
        },
        "SearchPageInfo": {
            "page": [
                111
            ],
            "pageSize": [
                111
            ],
            "totalPages": [
                111
            ],
            "hasNextPage": [
                30
            ],
            "hasPreviousPage": [
                30
            ],
            "totalRecords": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "SearchResultConnection": {
            "edges": [
                222
            ],
            "pageInfo": [
                220
            ],
            "resultCount": [
                111
            ],
            "facets": [
                84
            ],
            "__typename": [
                238
            ]
        },
        "SearchResultEdge": {
            "node": [
                223
            ],
            "__typename": [
                238
            ]
        },
        "SearchResultItem": {
            "on_Item": [
                114
            ],
            "on_Sale": [
                201
            ],
            "on_Node": [
                158
            ],
            "on_SaleV2": [
                216
            ],
            "__typename": [
                238
            ]
        },
        "SearchType": {},
        "SectionMarker": {
            "id": [
                103
            ],
            "title": [
                238
            ],
            "summary": [
                238
            ],
            "fromItemNumber": [
                111
            ],
            "toItemNumber": [
                111
            ],
            "imageAssetId": [
                238
            ],
            "imageUrl": [
                238
            ],
            "isFeaturedSelection": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "ServerTime": {
            "currentTime": [
                111
            ],
            "__typename": [
                238
            ]
        },
        "SetDefaultPaymentMethodInput": {
            "paymentMethodId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SignConsignmentContractInput": {
            "code": [
                238
            ],
            "fullName": [
                238
            ],
            "consent": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "SignConsignmentContractPayload": {
            "signedAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Site": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "addressLine1": [
                238
            ],
            "addressLine2": [
                238
            ],
            "addressCity": [
                238
            ],
            "addressPostalCode": [
                238
            ],
            "addressCountryIso": [
                238
            ],
            "addressState": [
                238
            ],
            "openingHours": [
                238
            ],
            "appointmentRequired": [
                30
            ],
            "timezone": [
                238
            ],
            "bookingHours": [
                231
            ],
            "__typename": [
                238
            ]
        },
        "SiteBookingHours": {
            "weekdays": [
                267
            ],
            "opens": [
                238
            ],
            "closes": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SiteLocation": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SpecificationSubType": {},
        "SpecificationType": {},
        "StaffProfile": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "photo": [
                110
            ],
            "departments": [
                58
            ],
            "attributes": [
                135
            ],
            "effectiveSchema": [
                135
            ],
            "biography": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "StaffProfileConnection": {
            "edges": [
                237
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "StaffProfileEdge": {
            "cursor": [
                238
            ],
            "node": [
                235
            ],
            "__typename": [
                238
            ]
        },
        "String": {},
        "StripeCheckout": {
            "id": [
                103
            ],
            "status": [
                36
            ],
            "expiresAt": [
                238
            ],
            "order": [
                168
            ],
            "publishableKey": [
                238
            ],
            "stripeAccountId": [
                238
            ],
            "clientSecret": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "StripeIdentityVerificationSession": {
            "clientSecret": [
                238
            ],
            "publishableKey": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "StripePaymentProviderSession": {
            "publishableKey": [
                238
            ],
            "customerSessionClientSecret": [
                238
            ],
            "setupIntentClientSecret": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "SubmitValuationRequestInput": {
            "accountId": [
                103
            ],
            "requestId": [
                103
            ],
            "name": [
                238
            ],
            "firstName": [
                238
            ],
            "lastName": [
                238
            ],
            "email": [
                238
            ],
            "phone": [
                238
            ],
            "postCode": [
                238
            ],
            "sourceId": [
                103
            ],
            "items": [
                243
            ],
            "__typename": [
                238
            ]
        },
        "SubmitValuationRequestItemInput": {
            "title": [
                238
            ],
            "itemTypeId": [
                103
            ],
            "fields": [
                135
            ],
            "description": [
                238
            ],
            "photoIds": [
                103
            ],
            "__typename": [
                238
            ]
        },
        "SubmitValuationRequestPayload": {
            "reference": [
                238
            ],
            "submittedAt": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Subscription": {
            "itemChanged": [
                115,
                {
                    "saleId": [
                        103,
                        "ID!"
                    ],
                    "itemIds": [
                        103,
                        "[ID!]!"
                    ]
                }
            ],
            "saleChanged": [
                204,
                {
                    "saleId": [
                        103,
                        "ID!"
                    ]
                }
            ],
            "salesChanged": [
                204,
                {
                    "saleIds": [
                        103,
                        "[ID!]!"
                    ]
                }
            ],
            "saleActivity": [
                202,
                {
                    "saleId": [
                        103,
                        "ID!"
                    ],
                    "itemIdFilter": [
                        119
                    ]
                }
            ],
            "saleActivityV2": [
                203,
                {
                    "saleId": [
                        103,
                        "ID!"
                    ],
                    "itemIdFilter": [
                        119
                    ]
                }
            ],
            "serverTimeChanged": [
                226
            ],
            "__typename": [
                238
            ]
        },
        "Tag": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UkBankAccount": {
            "accountNumber": [
                238
            ],
            "sortCode": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UkBankAccountInput": {
            "accountNumber": [
                238
            ],
            "sortCode": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UpdatePhoneInput": {
            "id": [
                238
            ],
            "phoneNumber": [
                238
            ],
            "phoneType": [
                191
            ],
            "isPrimary": [
                30
            ],
            "label": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UpdateUserInput": {
            "billingAddress": [
                143
            ],
            "shippingAddress": [
                143
            ],
            "phone": [
                238
            ],
            "firstName": [
                238
            ],
            "lastName": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UserAccountSubscription": {
            "accountId": [
                238
            ],
            "userId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UserBid": {
            "id": [
                103
            ],
            "userId": [
                238
            ],
            "saleId": [
                238
            ],
            "itemId": [
                238
            ],
            "amount": [
                111
            ],
            "maxAmount": [
                111
            ],
            "bidDate": [
                238
            ],
            "reactiveBid": [
                30
            ],
            "registration": [
                260
            ],
            "__typename": [
                238
            ]
        },
        "UserBidsConnection": {
            "edges": [
                254
            ],
            "pageInfo": [
                179
            ],
            "__typename": [
                238
            ]
        },
        "UserBidsEdge": {
            "cursor": [
                238
            ],
            "node": [
                252
            ],
            "__typename": [
                238
            ]
        },
        "UserItemRegistration": {
            "id": [
                103
            ],
            "saleRegistration": [
                260
            ],
            "preferredPhoneNumber": [
                189
            ],
            "alternativePhoneNumbers": [
                189
            ],
            "__typename": [
                238
            ]
        },
        "UserNotificationPreference": {
            "notification": [
                160
            ],
            "channel": [
                159
            ],
            "optedIn": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "UserNotificationPreferenceInput": {
            "notification": [
                160
            ],
            "channel": [
                159
            ],
            "optedIn": [
                30
            ],
            "__typename": [
                238
            ]
        },
        "UserNotificationSettings": {
            "preferences": [
                256
            ],
            "__typename": [
                238
            ]
        },
        "UserSaleItemSubscription": {
            "accountId": [
                238
            ],
            "saleId": [
                238
            ],
            "itemId": [
                238
            ],
            "userId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UserSaleRegistration": {
            "id": [
                103
            ],
            "saleId": [
                238
            ],
            "userId": [
                238
            ],
            "registrationType": [
                213
            ],
            "status": [
                212
            ],
            "policyResults": [
                211
            ],
            "preferredPhoneNumber": [
                189
            ],
            "alternativePhoneNumbers": [
                189
            ],
            "identifier": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "UserSaleSubscription": {
            "accountId": [
                238
            ],
            "saleId": [
                238
            ],
            "userId": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "ValuationForm": {
            "accountId": [
                103
            ],
            "houseName": [
                238
            ],
            "houseLogoUrl": [
                238
            ],
            "requiredPhotoCount": [
                111
            ],
            "maxPhotoCount": [
                111
            ],
            "maxItemCount": [
                111
            ],
            "itemTypes": [
                263
            ],
            "sources": [
                266
            ],
            "__typename": [
                238
            ]
        },
        "ValuationItemType": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "schema": [
                135
            ],
            "__typename": [
                238
            ]
        },
        "ValuationPhotoUploadUrl": {
            "photoId": [
                103
            ],
            "uploadUrl": [
                238
            ],
            "headers": [
                102
            ],
            "__typename": [
                238
            ]
        },
        "ValuationRequestStatus": {},
        "ValuationSource": {
            "id": [
                103
            ],
            "name": [
                238
            ],
            "__typename": [
                238
            ]
        },
        "Weekday": {},
        "WeightUnit": {}
    }
}