# Graph Report - indoor-map  (2026-12-10)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10814 nodes · 35362 edges · 363 communities (270 shown, 93 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 529 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d0a18e46`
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
- Community 294
- Community 295
- Community 296
- Community 297
- Community 298
- Community 299
- Community 300
- Community 301
- Community 304
- Community 320

## God Nodes (most connected - your core abstractions)
1. `Button()` - 390 edges
2. `VenueId` - 285 edges
3. `cn()` - 157 edges
4. `Input()` - 157 edges
5. `test` - 144 edges
6. `createRepositories()` - 126 edges
7. `FormNotice()` - 125 edges
8. `toDataError()` - 122 edges
9. `DialogHeader()` - 116 edges
10. `DialogTitle()` - 116 edges

## Surprising Connections (you probably didn't know these)
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts
- `Demo` --references--> `Venue`  [EXTRACTED]
  e2e/tests/visitor/verify/T-320-demo-venues.spec.ts → packages/domain/src/venue.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `submit()` --indirect_call--> `playlist()`  [INFERRED]
  apps/admin/src/features/info-points/info-point-dialog.tsx → e2e/tests/visitor/f2/T-583-info-point-playlist.spec.ts

## Import Cycles
- None detected.

## Communities (363 total, 93 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (146): createAuthRepository(), signOut(), DataClientConfig, Tables, TablesUpdate, CODE_RULES, CodeRule, DataError (+138 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (125): createRepositories(), DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+117 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (45): FOOTPRINT, linkUnitsToPath(), PublishedVenue, test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+37 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (157): ContrastTable(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), Providers(), NON_RETRYABLE (+149 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (131): Draft, move(), DeepLinkTarget, Json, CategoriesRepository, BulkEditRow, createLocationBulkEditsRepository(), get() (+123 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (143): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), DataTableGallery(), HomeRedirect() (+135 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (136): Choice(), fileSlug(), saveBlob(), useVenueSelection, venuesKey, AccessGroupDialog(), DeleteAccessGroupDialog(), Open (+128 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (124): useFloorSelection(), UnitLocation(), chooseImage(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, RESULT_FILTER (+116 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (97): app.check_edge_same_floor(), app.check_unit_single_location(), app.log_event(), app.on_venue_created(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), audit_events_occurred_idx (+89 more)

### Community 9 - "Community 9"
Cohesion: 0.02
Nodes (48): VenueSelection, settings, submit(), AliasesRepository, AnalyticsRepository, BuildingsRepository, ConnectorsRepository, DisplaySettingsRepository (+40 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (113): inVenueTime(), ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, ClosurePlaces, floorLabel(), fromVenueInput() (+105 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (115): COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES, Room (+107 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (87): BrandGallery(), Section(), AccountMenu(), AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe() (+79 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (46): env, envFile, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY (+38 more)

### Community 14 - "Community 14"
Cohesion: 0.03
Nodes (95): base, snapshot, targetOfPick(), facility, index, snapshot, at(), gzipBytes() (+87 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (93): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+85 more)

### Community 16 - "Community 16"
Cohesion: 0.02
Nodes (69): FormState, Page, PageQuery, aliasKey(), groupAliasRows(), ActorRow, asRecord(), AuditRepository (+61 more)

### Community 17 - "Community 17"
Cohesion: 0.03
Nodes (94): DirectoryFilter, DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER (+86 more)

### Community 18 - "Community 18"
Cohesion: 0.03
Nodes (67): Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS, EDIT_COLORS (+59 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (79): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, ACTIVITY_EVENTS, clearActivity(), markActivity() (+71 more)

### Community 20 - "Community 20"
Cohesion: 0.05
Nodes (76): ColorField(), isColorValue(), Field(), aliasesKey(), AliasField(), PROBLEM_MESSAGES, useAliasDraft(), AuthLayout() (+68 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (78): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+70 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (75): GraphLayer(), GraphStatus, graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp() (+67 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (70): PanelMessage(), graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch (+62 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (71): EntranceFeature, FeatureKind, MapFeatureProperties, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL (+63 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (52): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, public.search_audit_events() (+44 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (69): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+61 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (59): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+51 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (52): floorId, svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf() (+44 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (63): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml(), firstSheetPath() (+55 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (53): public.audit_events, public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.publish_abort(), public.delete_connector(), public.public_visitor_url(), public.take_over_edit_lock() (+45 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (30): ACCOUNTS, LoginPage, contrastOn(), enableAutoTours(), luminance(), ONBOARDING_TOUR_KEY, resetTourProgress(), TourPopover (+22 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (59): submit(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+51 more)

### Community 34 - "Community 34"
Cohesion: 0.06
Nodes (63): signedLicense(), paidLicense(), canonicalize(), fromBase64(), isCount(), isDate(), isText(), Json (+55 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (54): HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence() (+46 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (56): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+48 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (57): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings() (+49 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (59): cross(), orientRings(), Rings, RFC-7946, roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M (+51 more)

### Community 39 - "Community 39"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (48): ClosureDialogState, ClosureMenu, capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText (+40 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (28): appServers, args, CI, projectArgs, Demo, createFullVenue(), Db, hoursRows() (+20 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (23): TestRouteState, SheetSnap, createExploreStore(), ExploreList, ExploreState, FocusMode, INITIAL, InitialExplore (+15 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (55): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES (+47 more)

### Community 44 - "Community 44"
Cohesion: 0.04
Nodes (63): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, typescript@catalog: (+55 more)

### Community 45 - "Community 45"
Cohesion: 0.04
Nodes (42): createCadConverterRepository(), post(), createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow() (+34 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (49): ConnectorFormBody(), submit(), ConnectorDialogState, useConnectorDialog, changeKind(), CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm (+41 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (48): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+40 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (43): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+35 more)

### Community 49 - "Community 49"
Cohesion: 0.05
Nodes (36): licenses_one_current, public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), public.license_checkin_claim() (+28 more)

### Community 50 - "Community 50"
Cohesion: 0.04
Nodes (32): BlockEntry, createVendorClientsRepository(), Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile(), toLicense() (+24 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (42): floors, gu, options, radiology, square, toilet, venueId, CategoryRow (+34 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (41): candidateLabels(), CandidateList(), KIND_LABELS, Results(), ScanPanel(), useActivePlan(), useScan(), ScanPreviewLayer() (+33 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (43): ExportResult, RFC-9562, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfExportInput (+35 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (47): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+39 more)

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (39): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+31 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (50): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+42 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (44): RouteGraphStatus, nearestTarget(), ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED (+36 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (38): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+30 more)

### Community 60 - "Community 60"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 61 - "Community 61"
Cohesion: 0.06
Nodes (38): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+30 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (40): drawKindLabel(), drawKindValue(), FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, KindPicker(), choose(), createForUnit() (+32 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (35): ClosureMarkData, SnapshotConnectorKind, SnapshotPosition, Goal, SearchOptions, SearchResult, Seed, AVOID_STAIRS_PENALTY_M (+27 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (45): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+37 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (27): EditorTourButton(), EditorState, EMPTY_GRAPH, GRAPH_SHOWN, GRAPH_TOOLS, IDLE, SaveSource, SaveState (+19 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (34): instructionTemplatesKey(), RouteSources, InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), FILTERS (+26 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (27): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+19 more)

### Community 69 - "Community 69"
Cohesion: 0.05
Nodes (46): @types/react-dom@catalog:, @types/react-dom, @types/react-dom@catalog:, @types/react-dom@catalog:, @types/react-dom@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog: (+38 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (39): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), BASEMAP_MESSAGES, orNull() (+31 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (30): RFC-6238, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search(), waitForMail() (+22 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (26): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+18 more)

### Community 73 - "Community 73"
Cohesion: 0.04
Nodes (44): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+36 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (37): submit(), directCost(), ResolvedEnd, resolveEnd(), snapToEdge(), Attempt, attempt(), failed() (+29 more)

### Community 75 - "Community 75"
Cohesion: 0.08
Nodes (36): TRIAL_MAX_DAYS, BuildingType, checkTrialRequest(), createRateLimiter(), hasControl(), HostedTrialRequestCheck, isEmail(), LIMITS (+28 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (32): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), Editor(), footprintCenter(), useActivePlan(), useStepFloor() (+24 more)

### Community 77 - "Community 77"
Cohesion: 0.10
Nodes (35): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+27 more)

### Community 78 - "Community 78"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (16): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), capture(), shot(), capture(), shot() (+8 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (26): SnapshotFloor, SnapshotGraph, SnapshotInfoPoint, SnapshotOriginPoint, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs (+18 more)

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (19): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, ADDRESS, Collection, VENUES (+11 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (15): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+7 more)

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (38): react-router@catalog:, @tanstack/react-query@catalog:, react-router, @tanstack/react-query, @tanstack/react-query@catalog:, dependencies, @indoor/domain@workspace:*, react@catalog: (+30 more)

### Community 84 - "Community 84"
Cohesion: 0.10
Nodes (34): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), changeEdge(), checkEdgeHours(), EdgeHoursProblem (+26 more)

### Community 85 - "Community 85"
Cohesion: 0.10
Nodes (30): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+22 more)

### Community 86 - "Community 86"
Cohesion: 0.10
Nodes (35): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+27 more)

### Community 87 - "Community 87"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (23): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+15 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (30): MODULE_NAV, AdminTourButton(), useAdminTour(), allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents() (+22 more)

### Community 90 - "Community 90"
Cohesion: 0.14
Nodes (28): VenueSpec, CustomField, fieldKeyFromLabel(), PictogramKey, airportStation, campus, custom, factoryWarehouse (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (33): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRow, usagesOf(), AssetFolder (+25 more)

### Community 92 - "Community 92"
Cohesion: 0.06
Nodes (36): @indoor/ui@workspace:*, lucide-react@catalog:, react-dom@catalog:, @indoor/ui, lucide-react, react-dom, dependencies, @indoor/domain@workspace:* (+28 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (25): EditorSidebar(), ListTab, EntranceField(), EntranceLayer(), EntranceState, IDLE, useEntranceStore, EntrancesPanel() (+17 more)

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 97 - "Community 97"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (31): FloorUnit, Pt, CONCOURSE, DRINK, FOOD, FOOTPRINT, GATES, MERCH (+23 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (28): geometryOf(), RouteLayer(), FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), appliedColors (+20 more)

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (29): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, cert_json(), clean(), disk_json(), disks_json() (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.09
Nodes (16): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+8 more)

### Community 102 - "Community 102"
Cohesion: 0.09
Nodes (29): expected(), LocationPageFilters, VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn(), CategoryKey (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (24): attributed, Basemap, BASEMAP_LAYER_ID, BASEMAP_SOURCE_ID, firstLayerAfterBackground(), setBasemap(), color, EVENT_COLORS (+16 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (18): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+10 more)

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (27): data, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section() (+19 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (30): addEntrance(), attachAt(), clamp01(), firstPosition(), inside(), LinkTargets, linkTargets(), nearestOnGraph() (+22 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (27): grantableModules(), hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), PermissionHolder, ACTION_MODULE, ACTION_ROLES, ADMIN_ACTIONS (+19 more)

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (28): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+20 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 112 - "Community 112"
Cohesion: 0.12
Nodes (26): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+18 more)

### Community 113 - "Community 113"
Cohesion: 0.12
Nodes (29): TRIAL_FEATURES, TRIAL_MIN_DAYS, checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest (+21 more)

### Community 114 - "Community 114"
Cohesion: 0.11
Nodes (27): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+19 more)

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (18): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+10 more)

### Community 116 - "Community 116"
Cohesion: 0.12
Nodes (19): i18next@catalog:, ROUTE_TOURS, ROUTES_WITHOUT_TOUR, createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, useVisitorTour(), homeTour() (+11 more)

### Community 117 - "Community 117"
Cohesion: 0.09
Nodes (10): VisitorPage, shot(), visitorSearch(), publishRules(), changingTarget(), connectorKinds(), roundStepDistance(), buildRouteGraph() (+2 more)

### Community 118 - "Community 118"
Cohesion: 0.11
Nodes (23): InsertedVenue, SnapshotConnector, SnapshotNavEdge, SnapshotNavNode, SnapshotSource, Network, AIRLINES, FOOD (+15 more)

### Community 119 - "Community 119"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 120 - "Community 120"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 121 - "Community 121"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (29): @indoor/domain, dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog: (+21 more)

### Community 123 - "Community 123"
Cohesion: 0.12
Nodes (23): parseModelRef(), three@catalog:, createModelsLayer(), rebuild(), report(), placeModels(), libraryModel(), loadThreeLayer() (+15 more)

### Community 124 - "Community 124"
Cohesion: 0.08
Nodes (25): connector(), connectors, edge(), edges, escalatorDown, escalatorUp, gtColumns, gtDoor (+17 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (13): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 127 - "Community 127"
Cohesion: 0.08
Nodes (28): typescript, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports (+20 more)

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (27): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCE_LABELS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext (+19 more)

### Community 129 - "Community 129"
Cohesion: 0.10
Nodes (21): applyGraphPatch(), edgeLengthM(), NAV_NODE_ROLES, NavGraph, NavNodeRole, apply(), BASE, degree() (+13 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (21): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+13 more)

### Community 131 - "Community 131"
Cohesion: 0.08
Nodes (27): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, react@catalog:, zod@catalog:, zustand@catalog:, fflate (+19 more)

### Community 132 - "Community 132"
Cohesion: 0.08
Nodes (16): NON_RETRYABLE, queryClient, applyVenueLanguage(), initial, readStoredLanguage(), rootElement, router, DYNAMIC_PREFIXES (+8 more)

### Community 133 - "Community 133"
Cohesion: 0.14
Nodes (25): addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES, EventInputErrors (+17 more)

### Community 134 - "Community 134"
Cohesion: 0.20
Nodes (24): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+16 more)

### Community 135 - "Community 135"
Cohesion: 0.10
Nodes (16): public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), public.publish_begin(), public.acquire_edit_lock(), public.publish_abort(), public.publish_begin() (+8 more)

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (21): CommitInput(), FacilityFields(), hasHeight(), HeightField(), MESSAGES, number, ModelFields(), modelsKey() (+13 more)

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 138 - "Community 138"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (20): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+12 more)

### Community 140 - "Community 140"
Cohesion: 0.16
Nodes (23): SnapshotPolygon, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph() (+15 more)

### Community 141 - "Community 141"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 142 - "Community 142"
Cohesion: 0.11
Nodes (19): ClosedElements, closedElements(), ClosedElementsOptions, ClosureFeature, featureNodeIds(), polygonsOf(), ClosureImpact, closureImpact() (+11 more)

### Community 143 - "Community 143"
Cohesion: 0.17
Nodes (19): colorNotes(), channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+11 more)

### Community 144 - "Community 144"
Cohesion: 0.15
Nodes (21): distanceM(), haversineM(), CONNECTOR_ACTIONS, connectorSteps(), INSTRUCTION_PLACEHOLDERS, InstructionPlaceholder, pointStep(), routeSteps() (+13 more)

### Community 145 - "Community 145"
Cohesion: 0.25
Nodes (20): closestBetween(), along(), anchored(), cross(), crossing(), distance(), EMPTY_PATCH, GraphChange (+12 more)

### Community 146 - "Community 146"
Cohesion: 0.30
Nodes (4): airportVenue(), VenueBuilder, campusVenue(), factoryVenue()

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (17): RouteResult, gridGraph(), { performance }, at(), corridor(), edge(), node(), pathOf() (+9 more)

### Community 148 - "Community 148"
Cohesion: 0.16
Nodes (18): ModuleNav, PERMISSION_MODULE_LABELS, ROLE_LABELS, MODULE_HINTS, modulePermissionSummary(), mfaUsersKey, useMfaUserIds(), usersKey (+10 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 150 - "Community 150"
Cohesion: 0.09
Nodes (23): @playwright/test@catalog:, @playwright/test, marked, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog: (+15 more)

### Community 151 - "Community 151"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 152 - "Community 152"
Cohesion: 0.16
Nodes (18): main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document(), escapeHtml() (+10 more)

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (17): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, app.log_info_point() (+9 more)

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (17): connectorsKey(), syncStop(), useConnectorMutations(), useConnectors(), CLOSURE_REFRESH_MS, useCurrentClosures(), useVenueGraph(), venueGraphKey() (+9 more)

### Community 155 - "Community 155"
Cohesion: 0.09
Nodes (9): EventSave, Fixtures, base(), playlist(), PNG, setUp(), slide(), FullVenue (+1 more)

### Community 156 - "Community 156"
Cohesion: 0.17
Nodes (21): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, toFormValues(), toPatch(), validate(), cameraSummary() (+13 more)

### Community 157 - "Community 157"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 158 - "Community 158"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 159 - "Community 159"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (21): public.connectors, access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch (+13 more)

### Community 161 - "Community 161"
Cohesion: 0.13
Nodes (16): FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), checkCustomField(), CustomFieldProblem, customFieldsSchema(), FIELD_LABEL_MAX (+8 more)

### Community 162 - "Community 162"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 163 - "Community 163"
Cohesion: 0.11
Nodes (14): globalSetup(), SERVER_ATTEMPTS, input(), openModule(), PATHS, PNG, seedLocations(), signedIn() (+6 more)

### Community 164 - "Community 164"
Cohesion: 0.11
Nodes (12): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), hosting.insert_rows(), app.has_module(), app.log_profile_changes(), app.require_module() (+4 more)

### Community 165 - "Community 165"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 166 - "Community 166"
Cohesion: 0.15
Nodes (18): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+10 more)

### Community 167 - "Community 167"
Cohesion: 0.16
Nodes (18): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, toDisplaySettingsUpdate(), BRANDING_KEYS, BrandingInput (+10 more)

### Community 168 - "Community 168"
Cohesion: 0.22
Nodes (15): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES, root (+7 more)

### Community 169 - "Community 169"
Cohesion: 0.14
Nodes (18): privacyPage(), OUTCOMES, pending, postVerify(), RequestResult, requestTrial(), VerifyResult, visitorUrl (+10 more)

### Community 170 - "Community 170"
Cohesion: 0.19
Nodes (15): keyOf(), readDeviceToken(), saveDeviceToken(), OnScreenKeyboard(), ROWS, PairingScreen(), submit(), DeviceAccess (+7 more)

### Community 171 - "Community 171"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 172 - "Community 172"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 173 - "Community 173"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 174 - "Community 174"
Cohesion: 0.26
Nodes (16): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+8 more)

### Community 175 - "Community 175"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (13): ClosurePageFilters, ClosuresRepository, Db, DEMO_USERS, demoClosures(), demoEmail(), hoursFromNow(), RELEASE_NOTES (+5 more)

### Community 177 - "Community 177"
Cohesion: 0.15
Nodes (14): areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), LinearRingSchema, MultiPolygon, MultiPolygonSchema, PointSchema (+6 more)

### Community 178 - "Community 178"
Cohesion: 0.23
Nodes (18): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, installation(), modelOf(), num(), numOrNull() (+10 more)

### Community 179 - "Community 179"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 180 - "Community 180"
Cohesion: 0.19
Nodes (15): infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey(), SnapError, toChanges(), useOriginPoints() (+7 more)

### Community 181 - "Community 181"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 182 - "Community 182"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 183 - "Community 183"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 184 - "Community 184"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 185 - "Community 185"
Cohesion: 0.16
Nodes (14): PlanBackground, Corners, FLOOR_PLAN_LAYER_ID, FloorPlanImage, isConnector, isPolygon, REFERENCE_LAYER_IDS, REFERENCE_OPACITY (+6 more)

### Community 186 - "Community 186"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 187 - "Community 187"
Cohesion: 0.11
Nodes (13): page, { chromium }, EMBLEMS, font, LOGOS, out, require, root (+5 more)

### Community 188 - "Community 188"
Cohesion: 0.12
Nodes (17): @biomejs/biome, dependencies, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, vitest (+9 more)

### Community 189 - "Community 189"
Cohesion: 0.18
Nodes (13): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+5 more)

### Community 190 - "Community 190"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 191 - "Community 191"
Cohesion: 0.22
Nodes (12): ActivePlan(), PlanPreview(), CadLayers(), meters, UNIT_LABELS, Picked, UploadForm(), FloorPlanVersion (+4 more)

### Community 192 - "Community 192"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 193 - "Community 193"
Cohesion: 0.18
Nodes (11): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+3 more)

### Community 194 - "Community 194"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 195 - "Community 195"
Cohesion: 0.19
Nodes (14): mapDisplaySettingsRow(), row, CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightInputProblem, HeightSchema (+6 more)

### Community 196 - "Community 196"
Cohesion: 0.33
Nodes (9): removeEntrancesOf(), Draft, sameEdge(), sameNode(), mergeInto(), mergeNodes(), moveNode(), removeEdge() (+1 more)

### Community 197 - "Community 197"
Cohesion: 0.18
Nodes (12): ENTRANCES, FeatureParts, featureTarget(), infoPointTarget(), LocationParts, locationTarget(), originPointTarget(), placeTarget() (+4 more)

### Community 198 - "Community 198"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 199 - "Community 199"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 200 - "Community 200"
Cohesion: 0.16
Nodes (16): image, logging, restart, volumes, image, logging, restart, logging (+8 more)

### Community 201 - "Community 201"
Cohesion: 0.21
Nodes (14): daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseNotice, licenseNotice(), LIMIT_KINDS, LIMIT_LABELS, LimitKind (+6 more)

### Community 202 - "Community 202"
Cohesion: 0.26
Nodes (5): SaveOp, SaveQueue, SaveQueueOptions, deferred(), setup()

### Community 203 - "Community 203"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 204 - "Community 204"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), noiseSource() (+6 more)

### Community 205 - "Community 205"
Cohesion: 0.30
Nodes (11): INSTRUCTIONS, A6_PT, contentStream(), fixed(), pdfString(), QrCard, qrCardPdf(), card (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.14
Nodes (14): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, PANDUARAH_DEMO, TLS_DIRECTIVE, VISITOR_DOMAIN, web (+6 more)

### Community 207 - "Community 207"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 208 - "Community 208"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 209 - "Community 209"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 210 - "Community 210"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 211 - "Community 211"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 212 - "Community 212"
Cohesion: 0.28
Nodes (11): at(), edge(), feature(), ID, node(), ORIGIN, rect(), validSource() (+3 more)

### Community 213 - "Community 213"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 214 - "Community 214"
Cohesion: 0.17
Nodes (5): app.audit_parent_gone(), app.fill_audit_module(), audit_events_fill_module, audit_events_module_idx, public.search_audit_events()

### Community 215 - "Community 215"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 216 - "Community 216"
Cohesion: 0.17
Nodes (12): depends_on, condition, required, aliases, db, depends_on, image, networks (+4 more)

### Community 217 - "Community 217"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 218 - "Community 218"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 219 - "Community 219"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 220 - "Community 220"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 221 - "Community 221"
Cohesion: 0.18
Nodes (11): command, environment, image, logging, profiles, restart, volumes, PGPORT (+3 more)

### Community 222 - "Community 222"
Cohesion: 0.24
Nodes (9): BASE, corridor, EMPTY, FEATURES, m(), near(), point(), unit() (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.22
Nodes (8): en, id, TRIAL_COPY, TrialCopy, shape(), BUILDING_SIZES, BUILDING_TYPES, BuildingSize

### Community 224 - "Community 224"
Cohesion: 0.38
Nodes (6): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), ROUTE_COLOR

### Community 225 - "Community 225"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 226 - "Community 226"
Cohesion: 0.22
Nodes (10): environment, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY (+2 more)

### Community 228 - "Community 228"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 229 - "Community 229"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 230 - "Community 230"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 231 - "Community 231"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 232 - "Community 232"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 234 - "Community 234"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 235 - "Community 235"
Cohesion: 0.42
Nodes (8): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health()

### Community 236 - "Community 236"
Cohesion: 0.25
Nodes (8): rest, condition, storage, depends_on, image, logging, restart, volumes

### Community 237 - "Community 237"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 238 - "Community 238"
Cohesion: 0.29
Nodes (6): EXTENSION_BY_MIME, ImageFileCheck, ImageFileProblem, ImageMime, MAX_IMAGE_BYTES, MIME_BY_EXTENSION

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 240 - "Community 240"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 241 - "Community 241"
Cohesion: 0.38
Nodes (4): Demo(), DemoBoundary, DemoMap, DEMO_URL

### Community 242 - "Community 242"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 245 - "Community 245"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 248 - "Community 248"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 249 - "Community 249"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 250 - "Community 250"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 251 - "Community 251"
Cohesion: 0.29
Nodes (3): graph, hall, source

### Community 252 - "Community 252"
Cohesion: 0.38
Nodes (4): LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 253 - "Community 253"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 254 - "Community 254"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 255 - "Community 255"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 256 - "Community 256"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

### Community 257 - "Community 257"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 261 - "Community 261"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 262 - "Community 262"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 263 - "Community 263"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 264 - "Community 264"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 265 - "Community 265"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 266 - "Community 266"
Cohesion: 0.40
Nodes (3): saveJson(), download(), userDataExportFilename()

### Community 267 - "Community 267"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 268 - "Community 268"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 269 - "Community 269"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

### Community 272 - "Community 272"
Cohesion: 0.40
Nodes (3): FeatureKindSchema, GeometrySchema, square

### Community 275 - "Community 275"
Cohesion: 0.83
Nodes (3): displaySettingsKey(), useDisplaySettings(), useSaveDisplaySettings()

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `TARGETS`, `RFC-4180`, `RFC-7946`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3079 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **93 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `VenueId` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 136`, `Community 129`, `Community 10`, `Community 11`, `Community 16`, `Community 19`, `Community 20`, `Community 275`, `Community 21`, `Community 24`, `Community 154`, `Community 28`, `Community 156`, `Community 29`, `Community 33`, `Community 163`, `Community 36`, `Community 166`, `Community 40`, `Community 170`, `Community 45`, `Community 46`, `Community 176`, `Community 50`, `Community 51`, `Community 180`, `Community 62`, `Community 67`, `Community 195`, `Community 76`, `Community 81`, `Community 90`, `Community 91`, `Community 93`, `Community 101`, `Community 102`, `Community 104`, `Community 105`, `Community 106`, `Community 108`, `Community 112`, `Community 114`, `Community 125`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `TARGETS`, `RFC-4180` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.027593232350075294 - nodes in this community are weakly interconnected._
- **Why does `react-i18next` connect `Community 15` to `Community 36`, `Community 132`, `Community 105`, `Community 106`, `Community 170`, `Community 12`, `Community 48`, `Community 83`, `Community 116`, `Community 21`, `Community 24`, `Community 28`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.026794258373205742 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 6` to `Community 3`, `Community 5`, `Community 7`, `Community 136`, `Community 10`, `Community 11`, `Community 12`, `Community 15`, `Community 19`, `Community 20`, `Community 148`, `Community 24`, `Community 27`, `Community 28`, `Community 156`, `Community 30`, `Community 162`, `Community 36`, `Community 166`, `Community 40`, `Community 168`, `Community 169`, `Community 46`, `Community 174`, `Community 48`, `Community 52`, `Community 191`, `Community 67`, `Community 70`, `Community 76`, `Community 77`, `Community 89`, `Community 93`, `Community 99`, `Community 105`, `Community 106`, `Community 241`, `Community 114`, `Community 242`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.029555236728837878 - nodes in this community are weakly interconnected._