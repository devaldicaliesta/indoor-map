# Graph Report - indoor-map  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 12066 nodes · 39899 edges · 382 communities (288 shown, 94 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 569 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d13e2545`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56
- Community 57
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 116
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 141
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147
- Community 148
- Community 149
- Community 150
- Community 151
- Community 152
- Community 153
- Community 154
- Community 155
- Community 156
- Community 157
- Community 158
- Community 159
- Community 160
- Community 161
- Community 162
- Community 163
- Community 164
- Community 165
- Community 166
- Community 167
- Community 168
- Community 169
- Community 170
- Community 171
- Community 172
- Community 173
- Community 174
- Community 175
- Community 176
- Community 177
- Community 178
- Community 179
- Community 180
- Community 181
- Community 182
- Community 183
- Community 184
- Community 185
- Community 186
- Community 187
- Community 188
- Community 189
- Community 190
- Community 191
- Community 192
- Community 193
- Community 194
- Community 195
- Community 196
- Community 197
- Community 198
- Community 199
- Community 200
- Community 201
- Community 202
- Community 203
- Community 204
- Community 205
- Community 206
- Community 207
- Community 208
- Community 209
- Community 210
- Community 211
- Community 212
- Community 213
- Community 214
- Community 215
- Community 216
- Community 217
- Community 218
- Community 219
- Community 220
- Community 221
- Community 222
- Community 223
- Community 224
- Community 225
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 247
- Community 248
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253
- Community 254
- Community 255
- Community 256
- Community 257
- Community 258
- Community 259
- Community 260
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 270
- Community 271
- Community 272
- Community 273
- Community 274
- Community 275
- Community 276
- Community 277
- Community 278
- Community 279
- Community 280
- Community 281
- Community 282
- Community 283
- Community 284
- Community 285
- Community 286
- Community 287
- Community 288
- Community 289
- Community 290
- Community 291
- Community 292
- Community 295
- Community 296
- Community 297
- Community 298
- Community 299
- Community 300
- Community 301
- Community 302
- Community 303
- Community 304
- Community 305
- Community 306
- Community 307
- Community 308
- Community 309
- Community 310
- Community 313
- Community 331

## God Nodes (most connected - your core abstractions)
1. `Button()` - 434 edges
2. `VenueId` - 316 edges
3. `Input()` - 183 edges
4. `test` - 172 edges
5. `cn()` - 159 edges
6. `FormNotice()` - 155 edges
7. `createRepositories()` - 135 edges
8. `toDataError()` - 131 edges
9. `DialogHeader()` - 129 edges
10. `DialogTitle()` - 129 edges

## Surprising Connections (you probably didn't know these)
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `PlacementSave` --references--> `PlacementInput`  [EXTRACTED]
  apps/admin/src/features/placements/queries.ts → packages/domain/src/placement.ts
- `EventSave` --references--> `EventInput`  [EXTRACTED]
  apps/admin/src/features/events/queries.ts → packages/domain/src/event.ts
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts

## Import Cycles
- None detected.

## Communities (382 total, 94 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (264): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), currentProfileKey, useCurrentProfile(), COLUMNS (+256 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (232): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+224 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (55): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+47 more)

### Community 3 - "Community 3"
Cohesion: 0.02
Nodes (124): parseAuthRedirectError(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+116 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (155): ClosurePlaces, offsetMs(), zoneParts(), flushEditor(), useClosureMutations(), useClosureNetwork(), useClosurePage(), ConnectorDialog() (+147 more)

### Community 5 - "Community 5"
Cohesion: 0.02
Nodes (142): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, move(), placeText(), useTypeChoice(), change(), lostOnChange(), takenMessage() (+134 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (138): submit(), submit(), haversineM(), SnapshotConnectorKind, SnapshotGraph, SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR (+130 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (62): submit(), Attempt, DataClient, Page, PageQuery, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers (+54 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (127): data, AdminTourButton(), useVenueSelection, venuesKey, all, buildings, floorFeatures(), floors (+119 more)

### Community 9 - "Community 9"
Cohesion: 0.02
Nodes (106): change(), base, snapshot, facility, index, snapshot, at(), gzipBytes() (+98 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (113): useAuthSync(), RequireAuth(), initialAuthRedirectHash, initialAuthRedirectSearch, AppLayout(), demo, DemoBadge(), NarrowScreenNotice() (+105 more)

### Community 11 - "Community 11"
Cohesion: 0.03
Nodes (53): env, freshInstallation(), withoutLastAdminGuard(), borrowTrialTemplate(), createHostedTrial(), endHostedTrial(), fillTrialForm(), HostedTrialUser (+45 more)

### Community 12 - "Community 12"
Cohesion: 0.02
Nodes (66): NON_RETRYABLE, queryClient, NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS (+58 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (44): saveJson(), download(), VisitorPage, api(), fillIdpLogin(), idpMetadata(), removeSsoData(), SSO_DOMAIN (+36 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (108): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AnalyticsOverview(), Range, RANGES (+100 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (87): BrandGallery(), Section(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu(), FeatureItem() (+79 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (64): RFC-6238, ACCOUNTS, envFile, LoginPage, InvitedUser, inviteUser(), countMails(), Mail (+56 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (113): aliasesKey(), PROBLEM_MESSAGES, useAliasDraft(), chooseImage(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS (+105 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (104): createAuthRepository(), signOut(), createRepositories(), isNetworkFailure(), readString(), toDataError(), fromFunctionError(), fetchAllPages() (+96 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (102): LICENSE_ID, validUntil(), Applicant, DEV_KEY, signedLicense(), DEV_KEY, paidLicense(), applyEntitlements() (+94 more)

### Community 20 - "Community 20"
Cohesion: 0.02
Nodes (82): page, diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP (+74 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (93): useStackMap(), stackedFloors(), PolygonSchema, MapLabel, DEFAULT_FILL, DEFAULT_HEIGHTS, EDIT_COLORS, MAP_BACKGROUND (+85 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (99): InsertedVenue, english(), locationDescription(), DirectoryFilterOptions, DirectoryGroup, NO_DIRECTORY_FILTER, OUTDOOR_FILTER, LocationPlace (+91 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (63): CONTEXT, VENUES, AIRLINES, airportVenue(), FOOD, RETAIL, BuildingSpec, BuiltBuilding (+55 more)

### Community 24 - "Community 24"
Cohesion: 0.04
Nodes (72): submit(), CODE_RULES, CodeRule, DataError, DEFAULT_MESSAGES, HTTP_RULES, readHttpStatus(), geometryFromColumn() (+64 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (75): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+67 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (77): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+69 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (86): loadCrowd(), crowdAreas(), useCrowdMap(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson() (+78 more)

### Community 28 - "Community 28"
Cohesion: 0.03
Nodes (59): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+51 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (69): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+61 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (71): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+63 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (78): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings() (+70 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (57): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+49 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (69): RouteGraphStatus, eventPositions(), Placed, useEventMap(), CameraPadding, fitBearing(), focusCamera(), InitialCamera (+61 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (69): shownFloorOf(), moveCamera(), highlightBounds(), targetOfPick(), useExploreMap(), focus(), categoryIconSpecs(), facilityIconSpecs() (+61 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (62): vault.decrypted_secrets, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.delete_connector(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+54 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (42): graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, NODE_ROLE_LABELS, StepFocus, COORDINATE_DECIMALS, createFeatureEditor() (+34 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (49): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+41 more)

### Community 38 - "Community 38"
Cohesion: 0.04
Nodes (55): Tables, TablesUpdate, zeroRowsError(), CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon() (+47 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (65): FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), GEOREF_LAYER_IDS, areaFilter(), CLOSURE_COLOR, CLOSURE_LAYER_IDS (+57 more)

### Community 40 - "Community 40"
Cohesion: 0.03
Nodes (78): devDependencies, @biomejs/biome@catalog:, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog:, typescript@catalog: (+70 more)

### Community 41 - "Community 41"
Cohesion: 0.05
Nodes (37): globalSetup(), appServers, args, CI, projectArgs, input(), openModule(), PATHS (+29 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (62): submit(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+54 more)

### Community 43 - "Community 43"
Cohesion: 0.03
Nodes (49): DataClientConfig, AnalyticsConfig, AnalyticsRepository, DISABLED, EditLocksRepository, Endpoint, LockRow, mapLockRow() (+41 more)

### Community 44 - "Community 44"
Cohesion: 0.04
Nodes (41): BlockEntry, createVendorClientsRepository(), functionError(), Functions, LicenseRow, readLicenseFile(), toLicense(), toTrialRequest() (+33 more)

### Community 45 - "Community 45"
Cohesion: 0.04
Nodes (70): dependencies, fflate@^0.8.3, @indoor/data@workspace:*, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog: (+62 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (52): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), DEFAULT_INSTRUCTION_TEMPLATES, INSTRUCTION_ACTION_LABELS (+44 more)

### Community 47 - "Community 47"
Cohesion: 0.04
Nodes (42): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+34 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (57): floorLabel(), DeviceControls(), devicesKey(), useInfoPointDevices(), useReloadInfoPoints(), useRevokeDevice(), useSetPairingRequired(), useVenueSettings() (+49 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (60): PlanBackground, resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference() (+52 more)

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (52): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+44 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (43): public.publications, public.system_settings, public.venues, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit() (+35 more)

### Community 53 - "Community 53"
Cohesion: 0.04
Nodes (60): Row, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN, inRange(), parseFloorStack(), StackFloor, PositionSchema (+52 more)

### Community 54 - "Community 54"
Cohesion: 0.05
Nodes (35): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+27 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (49): GraphLayer(), createGraphInteractions(), onMove(), onUp(), preview(), snapped(), ARROW_IMAGE_ID, ARROW_SIZE (+41 more)

### Community 56 - "Community 56"
Cohesion: 0.12
Nodes (48): mergeParallelEdges(), addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), linkTargets() (+40 more)

### Community 57 - "Community 57"
Cohesion: 0.06
Nodes (45): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location(), app.webhook_on_location_child() (+37 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (48): newLicenseId(), readLicenseIssueRequest(), LicenseRejection, onPremTrialIssueRequest(), AddInput, addProvider(), audit(), gotrueFailure() (+40 more)

### Community 59 - "Community 59"
Cohesion: 0.04
Nodes (29): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+21 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (46): placementClicked, placementViewed, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents() (+38 more)

### Community 61 - "Community 61"
Cohesion: 0.05
Nodes (40): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+32 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (42): licenseFileName(), content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence() (+34 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (35): public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active, public.vendor_client_create() (+27 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (46): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+38 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (47): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+39 more)

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (43): allHelpSlugs(), HelpArticle, helpArticle(), helpContents(), sources, GlossaryArticle(), HelpPage(), useScrollToHash() (+35 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (43): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS, AUDIT_TABLE_LABELS (+35 more)

### Community 68 - "Community 68"
Cohesion: 0.07
Nodes (38): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+30 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (46): ANALYTICS_BATCH_MAX, ANALYTICS_BODY_MAX_BYTES, ANALYTICS_DEVICE_LABELS, ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_ROUTE_EDGES_MAX (+38 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (45): addYear(), currentEvents(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS (+37 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 73 - "Community 73"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (37): IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf(), EXTENSION_BY_MIME, ImageFileCheck (+29 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (37): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+29 more)

### Community 76 - "Community 76"
Cohesion: 0.13
Nodes (34): VenueSpec, ImdfOccupantCategory, ImdfExportInput, isPolygonal(), AMENITY_CATEGORY_BY_ICON, OUTDOOR_UNIT_CATEGORY, UNIT_CATEGORY_BY_KIND, VENUE_CATEGORY_BY_TYPE (+26 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (37): SnapshotNavNode, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+29 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (27): embedded(), data, NONE, PrivateGate(), PrivateNoAccess(), PrivateReason, PrivateSignIn(), SignedInAccount() (+19 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (39): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+31 more)

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (36): FloorValidation, useFloorValidation(), MultiPolygon, areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon() (+28 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (34): resetPlacementViews, setPlacementSink, tracker, PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue (+26 more)

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (40): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, lucide-react@catalog:, radix-ui@catalog:, sonner@catalog: (+32 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (38): @indoor/domain, @biomejs/biome, dependencies, @indoor/domain@workspace:*, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog: (+30 more)

### Community 85 - "Community 85"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (21): AdminTour, LABELS, seenKey, useTourStore(), ANALYTICS_TOUR, CLOSURES_TOUR, DASHBOARD_TOUR, EVENTS_TOUR (+13 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (13): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+5 more)

### Community 88 - "Community 88"
Cohesion: 0.09
Nodes (29): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (32): ChangeSummary(), OPTIONS, PrivacyPanel(), ActiveVersion(), kilobytes(), PublishButton(), VenuePublish(), activePublicationKey() (+24 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 91 - "Community 91"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 92 - "Community 92"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 93 - "Community 93"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 95 - "Community 95"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (32): BUILDING_SIZES, BUILDING_TYPES, CSV_LABELS, date, dateTime, REJECT_REASONS, STAGES, Actions() (+24 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (36): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+28 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (25): FloorPlanVersion, key(), listWithUrls(), useFloorPlans(), useUploadFloorPlan(), candidateLabels(), CandidateList(), ImageSource() (+17 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (31): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toPatch(), validate() (+23 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 101 - "Community 101"
Cohesion: 0.15
Nodes (25): fieldKeyFromLabel(), PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital, hours (+17 more)

### Community 102 - "Community 102"
Cohesion: 0.15
Nodes (28): DataTableProps, applyFilterUpdates(), TableChange, tableController(), number, TablePagination(), calendarDate(), clampPage() (+20 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (33): @indoor/third-party-notices@workspace:*, @indoor/third-party-notices, @indoor/third-party-notices@workspace:*, @indoor/third-party-notices@workspace:*, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog: (+25 more)

### Community 104 - "Community 104"
Cohesion: 0.10
Nodes (30): LicenseKeysPanel(), NewKey(), TONES, failed(), keys, useLicenseKeyActions(), useLicenseKeys(), jakartaDay() (+22 more)

### Community 105 - "Community 105"
Cohesion: 0.11
Nodes (27): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+19 more)

### Community 106 - "Community 106"
Cohesion: 0.22
Nodes (29): ContrastTable(), readToken(), PreviewTable(), BackupHistory(), formatDateTime(), History(), ClientsTable(), InstallationsTable() (+21 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (28): BlocklistPanel(), PROBLEMS, CheckinsDialog(), ClientsPanel(), DashboardPage(), downloadCsv(), filter(), TABS (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (27): BASEMAP_MESSAGES, orNull(), SystemFormValues, base, toPatch(), URL_MESSAGES, validate(), submit() (+19 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 111 - "Community 111"
Cohesion: 0.19
Nodes (26): LandingPage(), home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), useLanguage() (+18 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (28): ExploreContext, ExploreProvider(), loadSearch(), getCachedSearchIndex(), openDB(), setCachedSearchIndex(), exploreChips(), matchToken() (+20 more)

### Community 113 - "Community 113"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 114 - "Community 114"
Cohesion: 0.13
Nodes (27): change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours(), EdgeHoursProblem (+19 more)

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (19): PanelMessage(), ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), MapPreviewPage(), homeTour(), infoPointTour(), ShowSheet (+11 more)

### Community 116 - "Community 116"
Cohesion: 0.08
Nodes (18): Fixtures, DESKTOP, openVisitor(), stored(), watchPlacementEvents(), base(), playlist(), PNG (+10 more)

### Community 117 - "Community 117"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (18): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+10 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (22): App(), Gate, gateKey, readGate(), AuthShell(), errorText(), FormNotice(), LoginForm() (+14 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (24): COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem, PASSWORD_MIN_LENGTH (+16 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (13): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+5 more)

### Community 123 - "Community 123"
Cohesion: 0.09
Nodes (11): EditorState, Direction, CONNECTOR_KINDS, CONNECTOR_NAME_MAX, ConnectorFloor, ConnectorProblem, ESCALATOR_DIRECTIONS, GraphPatch (+3 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 126 - "Community 126"
Cohesion: 0.08
Nodes (28): typescript, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 127 - "Community 127"
Cohesion: 0.08
Nodes (28): dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, three@catalog:, devDependencies, @biomejs/biome@catalog: (+20 more)

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (12): EntranceState, FloorsRepository, EntrancePlan, FloorDuplicateInput, FloorDuplicateProblem, FLOOR_HEIGHT_RANGE, FLOOR_LEVEL_MAX, FloorInput (+4 more)

### Community 129 - "Community 129"
Cohesion: 0.10
Nodes (23): privacyPage(), DEMO_URL, OUTCOMES, pending, RequestResult, requestTrial(), visitorUrl, en (+15 more)

### Community 130 - "Community 130"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (22): blank(), CrowdTables(), Table(), downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180 (+14 more)

### Community 132 - "Community 132"
Cohesion: 0.12
Nodes (22): LinkTargets, Outline, Candidate, DOOR_ON_UNIT_M, EntranceFeature, EntranceSource, EntranceSuggestion, isTarget() (+14 more)

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (16): qrCard(), alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr() (+8 more)

### Community 134 - "Community 134"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 135 - "Community 135"
Cohesion: 0.15
Nodes (21): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+13 more)

### Community 136 - "Community 136"
Cohesion: 0.11
Nodes (22): useCrowdView(), CrowdEdgeMark, crowdEdgeMarks(), crowdEdgeNear(), CrowdMarks, crowdPlaceMarks(), featurePoint(), placeFeature() (+14 more)

### Community 137 - "Community 137"
Cohesion: 0.08
Nodes (25): devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, exports, ./testing/full-venue (+17 more)

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (23): roomGeometry(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar() (+15 more)

### Community 139 - "Community 139"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (22): toFormValues(), cameraSummary(), ColorRow(), DisplayForm(), HeightRow(), KIND_LABELS, labelOf(), number (+14 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 143 - "Community 143"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 144 - "Community 144"
Cohesion: 0.09
Nodes (23): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, @types/node@catalog: (+15 more)

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (14): areaM2(), polygonAreaM2(), ringAreaM2(), LabelPlacement, LabelDisplay, labelDisplay(), labelPriority(), largestPolygon() (+6 more)

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (18): channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI, applyBranding() (+10 more)

### Community 147 - "Community 147"
Cohesion: 0.10
Nodes (22): pdfjs-dist@catalog:, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/domain@workspace:*, pdfjs-dist@catalog:, @types/node@catalog: (+14 more)

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (19): analyticsPdf(), lines(), blank(), crowdPdf(), hours(), tables(), A4, cellOps() (+11 more)

### Community 149 - "Community 149"
Cohesion: 0.14
Nodes (17): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+9 more)

### Community 150 - "Community 150"
Cohesion: 0.22
Nodes (19): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), stepTexts(), targetName() (+11 more)

### Community 151 - "Community 151"
Cohesion: 0.15
Nodes (16): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+8 more)

### Community 152 - "Community 152"
Cohesion: 0.14
Nodes (17): LineStringSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), SCAN_MIN_ROOM_M2 (+9 more)

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (19): FeatureProps, FeatureRow, finiteNumber(), labelProps(), mapFeatureRow(), modelProps(), propsOf(), toFeatureColumns() (+11 more)

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (18): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, toDisplaySettingsUpdate(), row, BRANDING_KEYS (+10 more)

### Community 155 - "Community 155"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 156 - "Community 156"
Cohesion: 0.10
Nodes (21): @playwright/test@catalog:, @playwright/test, @playwright/test@catalog:, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @playwright/test@catalog:, @types/node@catalog: (+13 more)

### Community 157 - "Community 157"
Cohesion: 0.13
Nodes (20): expected(), expected(), newDb(), NO_FILTERS, signIn(), CategoryKey, createLargeVenue(), Db (+12 more)

### Community 158 - "Community 158"
Cohesion: 0.11
Nodes (13): Json, ActorRow, asRecord(), AuditFilters, AuditRow, mapAuditRows(), toPerson(), actor (+5 more)

### Community 159 - "Community 159"
Cohesion: 0.12
Nodes (15): createSnapshotsRepository(), privateFile(), privateLatest(), httpFailure(), PRIVATE_NO_ACCESS, PRIVATE_VENUE, SERVICE_INACTIVE, TRIAL_ENDED (+7 more)

### Community 160 - "Community 160"
Cohesion: 0.13
Nodes (15): color, EVENT_COLORS, EVENT_LAYER_IDS, EVENT_SOURCE_ID, eventCollection(), eventLayers(), EventMark, setEventMarks() (+7 more)

### Community 161 - "Community 161"
Cohesion: 0.13
Nodes (18): appliedColors, feature(), FLOW_DASHES, flows, is(), Role, ROUTE_FLOW_STEPS, ROUTE_LAYER_IDS (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.13
Nodes (15): BrandLogo(), BrandMarkProps, Mark(), Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE (+7 more)

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (17): trialEnv(), trialSmtpConfig(), TRIAL_ENDED, activate(), Activation, adminUrl, getRequest(), logError() (+9 more)

### Community 164 - "Community 164"
Cohesion: 0.18
Nodes (20): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+12 more)

### Community 165 - "Community 165"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (16): unitCodePrefix(), useEditorSession(), checkUnitCode(), changeFeatureKind(), DEFAULT_MODEL, nextUnitCode(), FEATURE_KINDS, INDOOR_KINDS (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (18): formatDate(), LicensePanel(), RevokeConfirm(), STATUS, todayInJakarta(), TrialRequestsPanel(), downloadLicense(), failed() (+10 more)

### Community 168 - "Community 168"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 169 - "Community 169"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 170 - "Community 170"
Cohesion: 0.17
Nodes (16): ANALYTICS_TARGET_KINDS, AnalyticsKind, AnalyticsTargetKind, byCountThenId(), CrowdEdge, CrowdPeak, CrowdPlace, CrowdSummary (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (17): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+9 more)

### Community 172 - "Community 172"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 173 - "Community 173"
Cohesion: 0.14
Nodes (14): ExportRequest, ExportResult, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfIssue (+6 more)

### Community 174 - "Community 174"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 175 - "Community 175"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 177 - "Community 177"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 179 - "Community 179"
Cohesion: 0.16
Nodes (16): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), changeCount(), ChangeGroup (+8 more)

### Community 180 - "Community 180"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (15): VersionState(), failed(), keys, useReleaseActions(), checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease() (+7 more)

### Community 182 - "Community 182"
Cohesion: 0.25
Nodes (16): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+8 more)

### Community 183 - "Community 183"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 184 - "Community 184"
Cohesion: 0.15
Nodes (16): DEFAULT_OUTLINE, isConnector, isPolygon, REFERENCE_LAYER_IDS, REFERENCE_OPACITY, referenceFeatureLayers(), ReferenceFloor, removeReference() (+8 more)

### Community 185 - "Community 185"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 186 - "Community 186"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 187 - "Community 187"
Cohesion: 0.24
Nodes (15): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+7 more)

### Community 188 - "Community 188"
Cohesion: 0.16
Nodes (7): pendingId(), runDue(), scheduleViaUi(), venueLocal(), openPublish(), DESKTOP, PLACES

### Community 189 - "Community 189"
Cohesion: 0.23
Nodes (17): OnPremTrialSubmission, activate(), allowActivate, allowCheckin, allowTrial, checkin(), CheckinRow, claim() (+9 more)

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (13): gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf(), distance() (+5 more)

### Community 191 - "Community 191"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 192 - "Community 192"
Cohesion: 0.22
Nodes (14): colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingPreview(), CHIPS, Mark() (+6 more)

### Community 193 - "Community 193"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 194 - "Community 194"
Cohesion: 0.18
Nodes (13): clock(), DAY_KEYS, OpenStatus(), useMinute(), weekdayIn(), isOpenAt(), localParts(), minutes() (+5 more)

### Community 195 - "Community 195"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 196 - "Community 196"
Cohesion: 0.19
Nodes (12): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+4 more)

### Community 197 - "Community 197"
Cohesion: 0.19
Nodes (15): applyGraphPatch(), edgeLengthM(), apply(), BASE, degree(), draw(), edgeList(), EMPTY (+7 more)

### Community 198 - "Community 198"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 199 - "Community 199"
Cohesion: 0.24
Nodes (14): applyPatch(), Change, emptyHistory(), History, HISTORY_LIMIT, Patch, record(), redo() (+6 more)

### Community 200 - "Community 200"
Cohesion: 0.16
Nodes (16): image, logging, restart, volumes, image, logging, restart, logging (+8 more)

### Community 201 - "Community 201"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 202 - "Community 202"
Cohesion: 0.17
Nodes (9): PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS, SCHEDULE_NOTES_MAX (+1 more)

### Community 203 - "Community 203"
Cohesion: 0.17
Nodes (12): Db, DEMO_USERS, demoClosures(), demoEmail(), DemoUser, hoursFromNow(), RELEASE_NOTES, seedDemoUsers() (+4 more)

### Community 204 - "Community 204"
Cohesion: 0.21
Nodes (14): daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseNotice, licenseNotice(), LIMIT_KINDS, LIMIT_LABELS, LimitKind (+6 more)

### Community 205 - "Community 205"
Cohesion: 0.26
Nodes (11): public.info_points, app.log_info_point(), info_point_pairing_codes_point_idx, info_points_audit, public.create_info_point_pairing_code(), public.info_point_devices, public.info_point_heartbeat(), public.info_point_pairing_codes (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.26
Nodes (5): SaveOp, SaveQueue, SaveQueueOptions, deferred(), setup()

### Community 207 - "Community 207"
Cohesion: 0.22
Nodes (13): submit(), submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult (+5 more)

### Community 208 - "Community 208"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 210 - "Community 210"
Cohesion: 0.20
Nodes (13): TRIAL_MAX_DAYS, checkHostedTrialRequest(), checkTrialRequest(), createRateLimiter(), hasControl(), HOSTED_TRIAL_DAYS, HostedTrialRequestCheck, isEmail() (+5 more)

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 212 - "Community 212"
Cohesion: 0.22
Nodes (12): app.event_locations_before_insert(), app.events_before_write(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at (+4 more)

### Community 213 - "Community 213"
Cohesion: 0.27
Nodes (11): articles, articleLinks(), articleTitle(), Inline, parseInline(), parseMarkdown(), plain(), slugify() (+3 more)

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (13): deliveriesKey, keysKey, root, useApiKeys(), useCreateApiKey(), useCreateWebhook(), useInvalidate(), usePingWebhook() (+5 more)

### Community 215 - "Community 215"
Cohesion: 0.21
Nodes (9): vault.create_secret(), vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set(), system_settings_log_changes (+1 more)

### Community 216 - "Community 216"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 217 - "Community 217"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 218 - "Community 218"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 219 - "Community 219"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 220 - "Community 220"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 221 - "Community 221"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 222 - "Community 222"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 223 - "Community 223"
Cohesion: 0.23
Nodes (10): ScanPreviewLayer(), LineString, ScanCandidate, ScanConfidenceLevel, removePreview(), SCAN_LEVEL_COLORS, SCAN_PREVIEW_LAYER_IDS, ScanPreview (+2 more)

### Community 224 - "Community 224"
Cohesion: 0.26
Nodes (9): PAGES, root, postVerify(), retryVerify(), VerifyResult, verifyTrial(), takeToken(), TrialVerifyPage() (+1 more)

### Community 225 - "Community 225"
Cohesion: 0.27
Nodes (9): createPlacementTracker(), deliver(), remember(), seen(), PLACEMENT_VIEWS_KEY, PlacementEvent, session, setup() (+1 more)

### Community 226 - "Community 226"
Cohesion: 0.17
Nodes (12): depends_on, condition, required, aliases, db, depends_on, image, networks (+4 more)

### Community 227 - "Community 227"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 228 - "Community 228"
Cohesion: 0.24
Nodes (9): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+1 more)

### Community 229 - "Community 229"
Cohesion: 0.21
Nodes (8): PublishedVenue, TestVenue, RoleTargets, SERVER_ATTEMPTS, SQUARE, ROLES, signedIn(), UI_CHECKS

### Community 230 - "Community 230"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 231 - "Community 231"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 233 - "Community 233"
Cohesion: 0.21
Nodes (11): labelsOf(), DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS, LabelLanguage, LabelProblems, LabelsInput (+3 more)

### Community 234 - "Community 234"
Cohesion: 0.21
Nodes (11): askVendor(), checkIn(), CheckinFailure, rpc(), base64(), Claimed, deliver(), dispatch() (+3 more)

### Community 235 - "Community 235"
Cohesion: 0.20
Nodes (7): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, HELP_TOUR, ONBOARDING_TOUR

### Community 236 - "Community 236"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 237 - "Community 237"
Cohesion: 0.24
Nodes (9): BASE, corridor, EMPTY, FEATURES, m(), near(), point(), unit() (+1 more)

### Community 238 - "Community 238"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 239 - "Community 239"
Cohesion: 0.33
Nodes (8): readFilter(), readTableState(), TableUrlOptions, FILTERS, OPTIONS, read(), validDate(), PageSize

### Community 240 - "Community 240"
Cohesion: 0.22
Nodes (3): rootElement, rootElement, router

### Community 241 - "Community 241"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 242 - "Community 242"
Cohesion: 0.31
Nodes (5): createRouteRecorder(), RouteRecorderOptions, EDGES, setup(), AnalyticsRouteEdges

### Community 243 - "Community 243"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 244 - "Community 244"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 245 - "Community 245"
Cohesion: 0.31
Nodes (4): FloorPlansRepository, FloorPlan, FloorPlanPlacement, FloorPlanId

### Community 246 - "Community 246"
Cohesion: 0.36
Nodes (4): retryOnStatus(), AutoRetry, isTransient(), retryDelay()

### Community 247 - "Community 247"
Cohesion: 0.31
Nodes (6): date, entries, ChangelogEntry, isReleaseVersion(), parseChangelog(), RELEASE_VERSION_PATTERN

### Community 248 - "Community 248"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 249 - "Community 249"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 250 - "Community 250"
Cohesion: 0.33
Nodes (5): AliasesRepository, aliasKey(), AliasRow, groupAliasRows(), AliasTarget

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (7): ConnectorInput, ConnectorRow, isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (6): attributed, Basemap, BASEMAP_LAYER_ID, BASEMAP_SOURCE_ID, firstLayerAfterBackground(), setBasemap()

### Community 253 - "Community 253"
Cohesion: 0.39
Nodes (8): filterValues(), isFilterActive(), Chip(), chipText(), formatDay(), SearchBox(), shortDate, TableToolbar()

### Community 254 - "Community 254"
Cohesion: 0.25
Nodes (8): rest, condition, storage, depends_on, image, logging, restart, volumes

### Community 255 - "Community 255"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 256 - "Community 256"
Cohesion: 0.32
Nodes (4): pdfText(), pdfText(), download(), evidence()

### Community 257 - "Community 257"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 258 - "Community 258"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 260 - "Community 260"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 261 - "Community 261"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 262 - "Community 262"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 263 - "Community 263"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 265 - "Community 265"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 266 - "Community 266"
Cohesion: 0.67
Nodes (5): check(), check_return(), die(), say(), uji-paket.sh script

### Community 267 - "Community 267"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 268 - "Community 268"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 269 - "Community 269"
Cohesion: 0.38
Nodes (4): LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 270 - "Community 270"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.29
Nodes (5): c, doomed, h, k, r

### Community 272 - "Community 272"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 273 - "Community 273"
Cohesion: 0.53
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 274 - "Community 274"
Cohesion: 0.47
Nodes (3): Demo(), DemoBoundary, DemoMap

### Community 275 - "Community 275"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 276 - "Community 276"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 277 - "Community 277"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 278 - "Community 278"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 279 - "Community 279"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 280 - "Community 280"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 281 - "Community 281"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 282 - "Community 282"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 283 - "Community 283"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 284 - "Community 284"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 285 - "Community 285"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 286 - "Community 286"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 287 - "Community 287"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 288 - "Community 288"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-4180`, `RFC-6238`, `RFC-7946`, `TARGETS`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3382 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **94 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 60` to `Community 33`, `Community 194`, `Community 34`, `Community 103`, `Community 45`, `Community 14`, `Community 78`, `Community 82`, `Community 115`, `Community 51`, `Community 54`, `Community 25`, `Community 26`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `RFC-4180`, `RFC-6238`, `RFC-7946` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.0224432388989351 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 1` to `Community 0`, `Community 129`, `Community 4`, `Community 5`, `Community 260`, `Community 8`, `Community 10`, `Community 140`, `Community 14`, `Community 15`, `Community 17`, `Community 274`, `Community 150`, `Community 25`, `Community 26`, `Community 32`, `Community 33`, `Community 167`, `Community 48`, `Community 179`, `Community 182`, `Community 60`, `Community 192`, `Community 64`, `Community 66`, `Community 67`, `Community 78`, `Community 82`, `Community 89`, `Community 224`, `Community 96`, `Community 98`, `Community 102`, `Community 104`, `Community 106`, `Community 107`, `Community 111`, `Community 115`, `Community 120`, `Community 253`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03310832529733205 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 7` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 128`, `Community 132`, `Community 8`, `Community 10`, `Community 12`, `Community 140`, `Community 14`, `Community 17`, `Community 18`, `Community 145`, `Community 22`, `Community 24`, `Community 25`, `Community 153`, `Community 157`, `Community 158`, `Community 159`, `Community 32`, `Community 33`, `Community 34`, `Community 38`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 173`, `Community 48`, `Community 51`, `Community 179`, `Community 60`, `Community 188`, `Community 192`, `Community 74`, `Community 202`, `Community 203`, `Community 76`, `Community 78`, `Community 82`, `Community 89`, `Community 96`, `Community 99`, `Community 100`, `Community 250`, `Community 107`, `Community 122`, `Community 251`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.025289863854886276 - nodes in this community are weakly interconnected._