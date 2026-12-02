# Graph Report - indoor-map  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10615 nodes · 34728 edges · 342 communities (260 shown, 82 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 523 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `847ac11c`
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
- Community 275
- Community 276
- Community 277
- Community 278
- Community 279
- Community 280
- Community 281
- Community 284
- Community 300

## God Nodes (most connected - your core abstractions)
1. `Button()` - 384 edges
2. `VenueId` - 285 edges
3. `Input()` - 157 edges
4. `cn()` - 151 edges
5. `test` - 139 edges
6. `createRepositories()` - 126 edges
7. `FormNotice()` - 125 edges
8. `toDataError()` - 122 edges
9. `DialogHeader()` - 116 edges
10. `DialogTitle()` - 116 edges

## Surprising Connections (you probably didn't know these)
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `commit()` --indirect_call--> `draft()`  [INFERRED]
  apps/admin/src/features/floor-plans/georeference-panel.tsx → packages/domain/test/connector.test.ts
- `auditCsv()` --indirect_call--> `neutralizeCsvFormula()`  [INFERRED]
  apps/admin/src/features/settings/audit-csv.ts → packages/domain/src/csv.ts

## Import Cycles
- None detected.

## Communities (342 total, 82 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (193): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+185 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (49): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+41 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (121): RFC-6238, createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+113 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (141): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), BrandGallery(), COLUMNS (+133 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (131): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+123 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (101): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, EMAIL_UNAVAILABLE_PREFIXES, toAuthError() (+93 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (130): ModuleNav, COLUMNS, dateFormat, FILTERS, FloorPlanHistory(), ACTION_LABELS, ImportDialog(), choose() (+122 more)

### Community 7 - "Community 7"
Cohesion: 0.02
Nodes (104): Draft, placeText(), takenMessage(), UnitLinks(), add(), addTyped(), onKeyDown(), UnitSelection (+96 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (122): ContrastTable(), readToken(), count, KINDS, PreviewTable(), BackupHistory(), App(), Gate (+114 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (126): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+118 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (121): InsertedVenue, LocationPlace, Place, SnapshotIndex, PositionSchema, hasOpeningHours(), OpeningHours, DisplayField (+113 more)

### Community 11 - "Community 11"
Cohesion: 0.03
Nodes (95): FormState, createAuthRepository(), signOut(), isNetworkFailure(), readString(), toDataError(), fetchAllPages(), listPage() (+87 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (102): AccountMenu(), AppLayout(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem(), NavItem() (+94 more)

### Community 13 - "Community 13"
Cohesion: 0.02
Nodes (81): app.log_event(), audit_events_occurred_idx, floor_plans_one_active, public.audit_events, public.floor_plans, public.profiles, public.system_settings, app.hook_password_verification_attempt() (+73 more)

### Community 14 - "Community 14"
Cohesion: 0.03
Nodes (102): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, Providers(), NON_RETRYABLE, queryClient (+94 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (105): useFloorSelection(), UnitLocation(), chooseImage(), FacilityIconPreview(), choiceSource(), FILE_MESSAGES, pickFile(), iconSource() (+97 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (67): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, ADDRESS, Collection, VENUES (+59 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (95): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+87 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (95): submit(), SnapshotConnectorKind, SnapshotPosition, ARC_CONNECTOR, aStar(), Goal, MinHeap, SearchOptions (+87 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (92): MapLabel, COORDINATE_DECIMALS, DEFAULT_FILL, DEFAULT_HEIGHTS, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE (+84 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (101): loadCrowd(), crowdAreas(), useCrowdMap(), ScanConfidenceLevel, SnapshotNodeRole, areaSpots(), arrive(), between() (+93 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (43): env, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY, devLicenseFile() (+35 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (67): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, toCollection() (+59 more)

### Community 23 - "Community 23"
Cohesion: 0.04
Nodes (94): floorLabel(), fromVenueInput(), impactText(), offsetMs(), targetLabel(), places, toVenueInput(), zoneParts() (+86 more)

### Community 24 - "Community 24"
Cohesion: 0.03
Nodes (71): base, snapshot, facility, index, snapshot, index, snapshot, snapshot (+63 more)

### Community 25 - "Community 25"
Cohesion: 0.03
Nodes (30): VenueSelection, settings, DataClientConfig, AnalyticsConfig, AnalyticsRepository, DISABLED, ClosuresRepository, DisplaySettingsRepository (+22 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (55): FormPlace, PlaceSources, floors, gu, options, radiology, square, toilet (+47 more)

### Community 27 - "Community 27"
Cohesion: 0.09
Nodes (69): OriginPointDraft, mergeParallelEdges(), addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside() (+61 more)

### Community 28 - "Community 28"
Cohesion: 0.03
Nodes (46): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+38 more)

### Community 29 - "Community 29"
Cohesion: 0.03
Nodes (53): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, checkedName(), createAccessGroupsRepository(), mine(), mapRow() (+45 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (41): envFile, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search() (+33 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (49): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+41 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (62): inVenueTime(), ClosureDialog(), useClosureDialog, Closures(), FILTERS, isState(), STATES, STATUS (+54 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (62): submit(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+54 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (57): DemoRouteOptions, BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap() (+49 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (57): PanelMessage(), Brand(), DESKTOP_QUERY, Logo(), MapArea(), VisitorShell(), LanguagePicker(), useSnapshot() (+49 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (43): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+35 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (55): GraphLayer(), GraphStatus, graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove() (+47 more)

### Community 38 - "Community 38"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 39 - "Community 39"
Cohesion: 0.04
Nodes (40): BlockEntry, createVendorClientsRepository(), functionError(), Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile() (+32 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (28): appServers, args, CI, projectArgs, capture(), shot(), Demo, createFullVenue() (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (57): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+49 more)

### Community 42 - "Community 42"
Cohesion: 0.04
Nodes (38): public.installation, public.licenses, app.license_active(), public.license_install(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick() (+30 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (39): SnapshotGraph, SnapshotNavNode, Network, ARC_ACCESSIBLE, ArcDraft, ConnectorArcs, nodeDistanceM(), connectorAllows() (+31 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (55): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+47 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (42): public.buildings, public.floors, public.info_points, public.origin_points, public.venues, app.guard_outdoor_layer(), floors_guard_outdoor_layer, app.enforce_quota() (+34 more)

### Community 46 - "Community 46"
Cohesion: 0.05
Nodes (49): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+41 more)

### Community 47 - "Community 47"
Cohesion: 0.05
Nodes (60): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog:, react@catalog: (+52 more)

### Community 48 - "Community 48"
Cohesion: 0.05
Nodes (43): DEFAULT_INSTRUCTION_TEMPLATES, connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp (+35 more)

### Community 49 - "Community 49"
Cohesion: 0.11
Nodes (45): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+37 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (47): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES (+39 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (43): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+35 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (48): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday() (+40 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (42): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+34 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (43): submit(), toggle(), FIXTURE, generate(), subjectSetup(), target, USERS, VENUE (+35 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (36): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+28 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (35): RouteSources, geometryFromColumn(), geometryToColumn(), nullableGeometryFromColumn(), positionFromColumn(), FeatureProps, FeatureRow, finiteNumber() (+27 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (37): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+29 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (39): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), INSTRUCTION_ACTION_LABELS, CONNECTOR_ACTIONS, connectorSteps() (+31 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (48): @indoor/data@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/data@workspace:* (+40 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (44): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+36 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (37): move(), createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), checkIconPng(), createFacilityTypesRepository() (+29 more)

### Community 65 - "Community 65"
Cohesion: 0.12
Nodes (38): useLiveEvents(), OriginChooser(), OriginRow(), OriginTapHint(), useOriginName(), AddStop(), targetOfHit(), tripSegments() (+30 more)

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (38): drawKindLabel(), drawKindValue(), FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), FacilityFields(), hasHeight() (+30 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (18): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+10 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (26): ACCOUNTS, Fixtures, globalSetup(), capture(), shot(), input(), openModule(), PATHS (+18 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (30): public.edit_locks, public.publications, publications_one_active, public.publish_abort(), public.publish_begin(), public.publish_commit(), app.floor_writable(), public.acquire_edit_lock() (+22 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (36): IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf(), EXTENSION_BY_MIME, ImageFileCheck (+28 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (38): count, GraphLegend(), ITEMS, LegendStyle, Swatch(), VisibilityToggle(), count, SnapToggle() (+30 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (36): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+28 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (40): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+32 more)

### Community 74 - "Community 74"
Cohesion: 0.05
Nodes (43): @types/react-dom@catalog:, @types/react-dom, @types/react-dom@catalog:, @types/react-dom@catalog:, @types/react-dom@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog: (+35 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (17): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+9 more)

### Community 76 - "Community 76"
Cohesion: 0.05
Nodes (42): @biomejs/biome, typescript, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog: (+34 more)

### Community 77 - "Community 77"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (37): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), ANCHOR_OWNERS, Facts() (+29 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (33): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+25 more)

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (26): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_for_sending() (+18 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (28): areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), distanceM(), haversineM(), applyGraphPatch(), LABEL_PRIORITY (+20 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (35): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+27 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (28): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, EntranceField(), EntranceState, IDLE (+20 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (27): EMPTY, ScanState, LineString, LineStringSchema, PolygonSchema, confidenceLevel(), isPositive(), pixelToLngLat() (+19 more)

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (35): checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest, OnPremTrialStatus, OnPremTrialSubmission (+27 more)

### Community 87 - "Community 87"
Cohesion: 0.13
Nodes (31): data, NONE, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents() (+23 more)

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (15): AuthRepository, MfaRepository, ProfilesRepository, UsersRepository, Db, DEMO_USERS, demoClosures(), demoEmail() (+7 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (34): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+26 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (23): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+15 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (27): ClosurePlaces, submit(), ConnectorDialogState, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, formDraft(), formFloorIds(), initialForm() (+19 more)

### Community 92 - "Community 92"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (31): ExportRequest, ExportResult, useExportMap(), collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT (+23 more)

### Community 94 - "Community 94"
Cohesion: 0.14
Nodes (27): VenueSpec, CustomField, PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital (+19 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (30): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, hhmm(), isOpenAt(), localParts() (+22 more)

### Community 99 - "Community 99"
Cohesion: 0.09
Nodes (28): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 101 - "Community 101"
Cohesion: 0.09
Nodes (30): expected(), LocationPageFilters, VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn(), CategoryKey (+22 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (29): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (31): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, duplicateCodeIssues(), GEOMETRY_ISSUE_CODES, GeometryIssueCode, GeometryValidationOptions (+23 more)

### Community 104 - "Community 104"
Cohesion: 0.13
Nodes (27): createForUnit(), editorQueues(), graphSaveQueue(), PropertiesPatch, saveQueue(), SHAPE_OF, UNIT_CODE_MESSAGES, unitCodePrefix() (+19 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (33): @indoor/third-party-notices@workspace:*, @indoor/third-party-notices, @indoor/third-party-notices@workspace:*, @indoor/third-party-notices@workspace:*, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog: (+25 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (25): useVenueGraph(), NONE, NOTHING_CLOSED, otherFloors(), useGraphStatus(), featureList(), instructionTemplatesKey(), useInfoPoints() (+17 more)

### Community 107 - "Community 107"
Cohesion: 0.10
Nodes (28): requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems, State (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.07
Nodes (32): tailwindcss@catalog:, @tailwindcss/vite@catalog:, tailwindcss, @tailwindcss/vite, react@catalog:, devDependencies, @biomejs/biome@catalog:, tailwindcss@catalog: (+24 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (32): @vitejs/plugin-react@catalog:, @types/react, @vitejs/plugin-react, @types/react@catalog:, @vitejs/plugin-react@catalog:, react@catalog:, devDependencies, @biomejs/biome@catalog: (+24 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (19): page, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice (+11 more)

### Community 111 - "Community 111"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (25): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+17 more)

### Community 113 - "Community 113"
Cohesion: 0.08
Nodes (25): FALLBACK_CENTER, FootprintMap(), dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, exports (+17 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.07
Nodes (30): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog: (+22 more)

### Community 118 - "Community 118"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (25): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS, AUDIT_TABLE_LABELS (+17 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (23): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+15 more)

### Community 121 - "Community 121"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 123 - "Community 123"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 124 - "Community 124"
Cohesion: 0.09
Nodes (15): LicenseRepository, GRACE_DAYS, importTooLarge(), LicenseLimits, LicenseNotice, LIMIT_KINDS, LIMIT_LABELS, LimitKind (+7 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (22): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+14 more)

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (25): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED, NO_STOPS (+17 more)

### Community 128 - "Community 128"
Cohesion: 0.15
Nodes (26): checkGeometry(), ringsOf(), orientRings(), roomGeometry(), checkPolygon(), isClosedRing(), Box, boxOf() (+18 more)

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (25): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, toPatch(), validate(), submit(), mapDisplaySettingsRow() (+17 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (23): COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem, PasswordContext (+15 more)

### Community 131 - "Community 131"
Cohesion: 0.14
Nodes (25): addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES, EventInputErrors (+17 more)

### Community 132 - "Community 132"
Cohesion: 0.12
Nodes (23): placeOfTarget(), nearestTarget(), RouteFailure, routeFailure(), routeFloors(), stepTexts(), targetOfPlace(), graph (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 134 - "Community 134"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 135 - "Community 135"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 136 - "Community 136"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 137 - "Community 137"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 138 - "Community 138"
Cohesion: 0.13
Nodes (23): DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root, useApiKeys() (+15 more)

### Community 139 - "Community 139"
Cohesion: 0.12
Nodes (19): ActorRow, asRecord(), AuditFilters, AuditRow, mapAuditRows(), toPerson(), actor, AUDIT_ACTIONS (+11 more)

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (21): public.hosting_lifecycle_forget(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch (+13 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.13
Nodes (16): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+8 more)

### Community 143 - "Community 143"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 144 - "Community 144"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 146 - "Community 146"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 147 - "Community 147"
Cohesion: 0.16
Nodes (15): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder, take() (+7 more)

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (16): Branding, channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+8 more)

### Community 149 - "Community 149"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 150 - "Community 150"
Cohesion: 0.10
Nodes (7): EventSave, base(), playlist(), PNG, setUp(), slide(), EventInput

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (17): FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), customFieldInput(), CustomFieldProblem, customFieldsSchema(), FIELD_LABEL_MAX (+9 more)

### Community 152 - "Community 152"
Cohesion: 0.16
Nodes (14): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+6 more)

### Community 153 - "Community 153"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (19): canvas2d(), drawBadge(), drawGlyph(), drawPlaceholderGlyph(), FACILITY_ICON_COLORS, FACILITY_ICON_FALLBACK, FACILITY_ICON_PREFIX, fitContain() (+11 more)

### Community 155 - "Community 155"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (17): filter(), BlockValueCheck, LEADS_CSV_HEADER, leadsCsv(), LeadsCsvLabels, leadStage(), MAX_TRIAL_EXTENSION_DAYS, PUBLIC_EMAIL_DOMAINS (+9 more)

### Community 157 - "Community 157"
Cohesion: 0.22
Nodes (15): TRIAL_ENDED, activate(), Activation, adminUrl, getRequest(), logError(), messageOf(), rpc() (+7 more)

### Community 158 - "Community 158"
Cohesion: 0.12
Nodes (17): saveValid(), file(), { chromium }, envFile, locationId(), OUT, require, rest() (+9 more)

### Community 159 - "Community 159"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), changeCount() (+9 more)

### Community 160 - "Community 160"
Cohesion: 0.18
Nodes (16): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+8 more)

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 162 - "Community 162"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 163 - "Community 163"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 164 - "Community 164"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 165 - "Community 165"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (14): PlanBackground, DEFAULT_OUTLINE, Corners, FLOOR_PLAN_LAYER_ID, FloorPlanImage, isConnector, isPolygon, REFERENCE_LAYER_IDS (+6 more)

### Community 167 - "Community 167"
Cohesion: 0.13
Nodes (3): EditorState, Direction, GraphPatch

### Community 168 - "Community 168"
Cohesion: 0.24
Nodes (15): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+7 more)

### Community 169 - "Community 169"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 170 - "Community 170"
Cohesion: 0.24
Nodes (13): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), PrivacyPage(), apply() (+5 more)

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (5): publishRules(), changingTarget(), connectorKinds(), roundStepDistance(), buildRouteGraph()

### Community 172 - "Community 172"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 173 - "Community 173"
Cohesion: 0.13
Nodes (14): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_SECTORS (+6 more)

### Community 174 - "Community 174"
Cohesion: 0.25
Nodes (15): matchToken(), normalizeSearchText(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch (+7 more)

### Community 175 - "Community 175"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 176 - "Community 176"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 177 - "Community 177"
Cohesion: 0.15
Nodes (6): rootElement, router, NON_RETRYABLE, queryClient, rootElement, router

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (14): useDocumentMeta(), OUTCOMES, pending, postVerify(), RequestResult, retryVerify(), VerifyResult, verifyTrial() (+6 more)

### Community 179 - "Community 179"
Cohesion: 0.30
Nodes (15): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+7 more)

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (11): ClosureMarkData, closureMarks(), useClosureMap(), areaFilter(), CLOSURE_COLOR, CLOSURE_LAYER_IDS, CLOSURE_SOURCE_ID, closureCollection() (+3 more)

### Community 181 - "Community 181"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 182 - "Community 182"
Cohesion: 0.22
Nodes (11): floorGraph(), OriginMap(), setGraphData(), ahead(), ORIGIN_LAYER_IDS, ORIGIN_SOURCE_ID, originCollection(), originLayers() (+3 more)

### Community 183 - "Community 183"
Cohesion: 0.26
Nodes (10): keyOf(), readDeviceToken(), saveDeviceToken(), DeviceAccess, useInfoPointDevice(), beat(), INFO_POINT_HEARTBEAT_SECONDS, INFO_POINT_OFFLINE_SECONDS (+2 more)

### Community 184 - "Community 184"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 185 - "Community 185"
Cohesion: 0.20
Nodes (9): ConnectorInput, ConnectorRow, ConnectorsRepository, isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 187 - "Community 187"
Cohesion: 0.14
Nodes (9): ClosureFeature, connectors, edges, graph, hall, nodes, now, options (+1 more)

### Community 188 - "Community 188"
Cohesion: 0.29
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 190 - "Community 190"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 191 - "Community 191"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 192 - "Community 192"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 193 - "Community 193"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 194 - "Community 194"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 195 - "Community 195"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 196 - "Community 196"
Cohesion: 0.24
Nodes (8): PICTOGRAM_KEYS, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 197 - "Community 197"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 198 - "Community 198"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 199 - "Community 199"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 200 - "Community 200"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 201 - "Community 201"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 202 - "Community 202"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 203 - "Community 203"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 204 - "Community 204"
Cohesion: 0.18
Nodes (6): DYNAMIC_PREFIXES, flatten(), languages, sources, Tree, usedKeys

### Community 205 - "Community 205"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.24
Nodes (5): EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock

### Community 207 - "Community 207"
Cohesion: 0.24
Nodes (9): BASE, corridor, EMPTY, FEATURES, m(), near(), point(), unit() (+1 more)

### Community 208 - "Community 208"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 209 - "Community 209"
Cohesion: 0.20
Nodes (5): LABEL_FONT, LATIN, LATIN_EXT, LATIN, LATIN_EXT

### Community 210 - "Community 210"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 211 - "Community 211"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (10): exports, ./export, ./fixtures/*, ./license, ./license-issue, ./license-key, ./license-public-key, ./onprem-trial (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 215 - "Community 215"
Cohesion: 0.20
Nodes (7): { chromium }, EMBLEMS, font, LOGOS, out, require, root

### Community 216 - "Community 216"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 217 - "Community 217"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 218 - "Community 218"
Cohesion: 0.22
Nodes (9): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, @types/react@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, vite (+1 more)

### Community 219 - "Community 219"
Cohesion: 0.39
Nodes (7): i18next@catalog:, useVisitorTour(), infoPointTour(), ShowSheet, venueTour(), useExplorerTour(), i18next

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (7): SearchField(), useDebouncedValue(), SEARCH_DEBOUNCE_MS, SEARCH_RESULTS_ID, VenueSearch(), onKeyDown(), submit()

### Community 221 - "Community 221"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 223 - "Community 223"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 226 - "Community 226"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 227 - "Community 227"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 228 - "Community 228"
Cohesion: 0.38
Nodes (4): ACTIVITY_EVENTS, EditLockState, EDIT_LOCK_HEARTBEAT_MS, EDIT_LOCK_TTL_MS

### Community 229 - "Community 229"
Cohesion: 0.43
Nodes (6): BrandingPreview(), CHIPS, Mark(), RouteSketch(), brandingTokens(), mixWithWhite()

### Community 230 - "Community 230"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 231 - "Community 231"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 234 - "Community 234"
Cohesion: 0.43
Nodes (6): clock(), DAY_KEYS, OpenStatus(), useMinute(), weekdayIn(), OpenState

### Community 235 - "Community 235"
Cohesion: 0.57
Nodes (5): useVenueBranding(), VenueBrand, venueBrand(), brandDisplayName(), applyBranding()

### Community 236 - "Community 236"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 238 - "Community 238"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 241 - "Community 241"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 245 - "Community 245"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 246 - "Community 246"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

### Community 247 - "Community 247"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 248 - "Community 248"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 249 - "Community 249"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 250 - "Community 250"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (5): [command, ...args], env, result, root, supabase

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 254 - "Community 254"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 255 - "Community 255"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 256 - "Community 256"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

### Community 261 - "Community 261"
Cohesion: 0.67
Nodes (3): Stat(), Summary(), VendorSummary

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-9562`, `TARGETS`, `RFC-4180`, `RFC-6238` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3026 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **82 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 35` to `Community 0`, `Community 65`, `Community 34`, `Community 4`, `Community 72`, `Community 105`, `Community 234`, `Community 12`, `Community 46`, `Community 47`, `Community 49`, `Community 17`, `Community 87`, `Community 219`, `Community 92`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-9562`, `TARGETS` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03809420447145648 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 25` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 129`, `Community 10`, `Community 11`, `Community 12`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 146`, `Community 147`, `Community 22`, `Community 23`, `Community 26`, `Community 27`, `Community 156`, `Community 29`, `Community 31`, `Community 32`, `Community 33`, `Community 35`, `Community 39`, `Community 46`, `Community 183`, `Community 185`, `Community 58`, `Community 64`, `Community 66`, `Community 68`, `Community 70`, `Community 72`, `Community 75`, `Community 82`, `Community 87`, `Community 88`, `Community 91`, `Community 93`, `Community 101`, `Community 104`, `Community 106`, `Community 120`, `Community 127`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.024387775753895974 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 138`, `Community 12`, `Community 14`, `Community 15`, `Community 17`, `Community 146`, `Community 22`, `Community 23`, `Community 159`, `Community 32`, `Community 31`, `Community 35`, `Community 170`, `Community 46`, `Community 49`, `Community 178`, `Community 65`, `Community 66`, `Community 72`, `Community 78`, `Community 80`, `Community 84`, `Community 87`, `Community 229`, `Community 107`, `Community 113`, `Community 126`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.026709401709401708 - nodes in this community are weakly interconnected._