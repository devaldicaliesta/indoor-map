# Graph Report - indoor-map  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 11520 nodes · 37752 edges · 379 communities (282 shown, 97 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 550 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65eb6650`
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
- Community 291
- Community 292
- Community 293
- Community 294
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
- Community 311
- Community 329

## God Nodes (most connected - your core abstractions)
1. `Button()` - 419 edges
2. `VenueId` - 299 edges
3. `Input()` - 175 edges
4. `cn()` - 157 edges
5. `test` - 157 edges
6. `FormNotice()` - 144 edges
7. `createRepositories()` - 132 edges
8. `toDataError()` - 126 edges
9. `DialogHeader()` - 125 edges
10. `DialogTitle()` - 125 edges

## Surprising Connections (you probably didn't know these)
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `VenueSpec` --references--> `VenueType`  [EXTRACTED]
  e2e/support/varied-venues.ts → packages/domain/src/venue.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts

## Import Cycles
- None detected.

## Communities (379 total, 97 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (186): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+178 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (191): Can(), GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), COLUMNS, DataTableGallery() (+183 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (44): ACCOUNTS, FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, TestVenue, unitSquare(), AdminShell (+36 more)

### Community 3 - "Community 3"
Cohesion: 0.02
Nodes (120): DataClient, CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+112 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (129): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, Draft, move() (+121 more)

### Community 5 - "Community 5"
Cohesion: 0.02
Nodes (99): NON_RETRYABLE, queryClient, FormState, NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), AuthErrorCode (+91 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (128): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), targetLabel(), AREA_KINDS, targetKey() (+120 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (109): BrandGallery(), Section(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu(), Providers() (+101 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (48): env, envFile, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId(), DEV_KEY (+40 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (82): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, toCollection() (+74 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (42): TablesUpdate, BuildingsRepository, DisplaySettingsRepository, DisplaySettingsRow, toDisplaySettingsUpdate(), dayStart(), EventsRepository, FeaturesRepository (+34 more)

### Community 11 - "Community 11"
Cohesion: 0.03
Nodes (81): UnitSelection, submit(), BuildingRow, codeConflict(), mapBuildingRow(), OutdoorLayer, toColumns(), FloorRow (+73 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (89): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, initialAuthRedirectSearch, useVenueSelection, venuesKey (+81 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (70): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorLike, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES, toAuthError(), DataError (+62 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (97): ClosurePlaces, floorLabel(), fromVenueInput(), impactText(), offsetMs(), places, zoneParts(), submit() (+89 more)

### Community 15 - "Community 15"
Cohesion: 0.03
Nodes (70): SheetSnap, RouteGraphStatus, featurePosition(), ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES (+62 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (85): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+77 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (78): createAuthRepository(), signOut(), createRepositories(), toDataError(), fromFunctionError(), fetchAllPages(), listPage(), AliasesRepository (+70 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (70): public.audit_events, public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.publish_abort(), public.public_visitor_url(), public.take_over_edit_lock(), app.hook_password_verification_attempt() (+62 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (81): ClosureMarkData, closureMarks(), useClosureMap(), CameraPadding, fitBearing(), focusCamera(), InitialCamera, initialCamera() (+73 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (78): PlanBackground, MapLabel, ScanConfidenceLevel, FLOOR_3D_SOURCE_ID, Corners, attributed, Basemap, BASEMAP_LAYER_ID (+70 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (69): app.check_edge_same_floor(), app.log_event(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), audit_events_occurred_idx, closures_venue_period_idx, display_settings_touch_updated_at (+61 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (81): aliasesKey(), PROBLEM_MESSAGES, useAliasDraft(), chooseImage(), BulkEditDialog(), count, KINDS, toChange() (+73 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (84): loadCrowd(), SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd() (+76 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (70): PanelMessage(), data, NONE, useRestrictedGraphs(), knownClosures(), CLOSURE_REFRESH_MS, closuresQuery(), useLiveClosures() (+62 more)

### Community 25 - "Community 25"
Cohesion: 0.04
Nodes (62): base, snapshot, useNow(), facility, index, snapshot, useShownSnapshot(), withoutFeatures() (+54 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (77): crowdAreas(), floorCollection(), iconSpecs(), cache, DemoMap(), DemoVenue, snapshotOf(), SNAPSHOTS (+69 more)

### Community 27 - "Community 27"
Cohesion: 0.03
Nodes (64): page, json(), read(), results, root, DESKTOP, repoRoot, repoRoot (+56 more)

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (73): EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section(), ShowOnMap() (+65 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (74): AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem() (+66 more)

### Community 30 - "Community 30"
Cohesion: 0.04
Nodes (53): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, public.search_audit_events() (+45 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (69): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+61 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (64): download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS (+56 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (67): signedLicense(), paidLicense(), canonicalize(), fromBase64(), importLicensePublicKey(), isCount(), isDate(), isText() (+59 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (53): Tables, CODE_RULES, CodeRule, DEFAULT_MESSAGES, HTTP_RULES, isNetworkFailure(), readHttpStatus(), readString() (+45 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (49): drawKindLabel(), drawKindValue(), OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, KindPicker(), choose(), defaultDrawKinds(), EditorState (+41 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (46): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+38 more)

### Community 37 - "Community 37"
Cohesion: 0.10
Nodes (58): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+50 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (58): content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence(), unsubscribeUrl() (+50 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (56): flushEditor(), useClosureMutations(), useClosureNetwork(), useClosurePage(), connectorsKey(), syncStop(), useConnectorMutations(), useConnectors() (+48 more)

### Community 40 - "Community 40"
Cohesion: 0.12
Nodes (22): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, ADDRESS, Collection, VENUES (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (60): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion() (+52 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (48): PlaceDisplay, PlaceField(), choose(), onKeyDown(), floorText(), KIND_ORDER, placeKey(), PlaceKind (+40 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (57): COLUMNS, dateFormat, FILTERS, FloorPlanHistory(), FloorPlanVersion, pendingAfterRender(), readFilter(), readTableState() (+49 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (54): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+46 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (53): GraphLayer(), graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp() (+45 more)

### Community 46 - "Community 46"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (54): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), AddInput, addProvider(), audit(), gotrueFailure() (+46 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (57): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+49 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (52): loadReference(), ReferenceLayer(), GeoreferenceMap(), resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure (+44 more)

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (42): target, Page, PageQuery, ActorRow, asRecord(), AuditFilters, AuditRepository, AuditRow (+34 more)

### Community 51 - "Community 51"
Cohesion: 0.04
Nodes (60): @biomejs/biome, @types/node, typescript, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, devDependencies, @biomejs/biome@catalog: (+52 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (54): InsertedVenue, LabelSettings, INSTRUCTION_ACTIONS, InstructionText, buildSearchIndex(), searchableValues(), SearchInput, searchText() (+46 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (31): RFC-6238, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary, search(), waitForMail() (+23 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (27): appServers, args, CI, projectArgs, capture(), shot(), capture(), shot() (+19 more)

### Community 55 - "Community 55"
Cohesion: 0.05
Nodes (36): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+28 more)

### Community 56 - "Community 56"
Cohesion: 0.04
Nodes (58): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react@catalog:, @types/react-dom@catalog: (+50 more)

### Community 57 - "Community 57"
Cohesion: 0.07
Nodes (49): ModuleNav, PERMISSION_MODULE_LABELS, ROLE_LABELS, AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS (+41 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (21): EditorPage, EditorTool, at(), drawUnit(), ring(), square(), unitsOn(), pad4() (+13 more)

### Community 59 - "Community 59"
Cohesion: 0.05
Nodes (54): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog:, react@catalog: (+46 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (47): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+39 more)

### Community 61 - "Community 61"
Cohesion: 0.08
Nodes (45): SnapshotConnectorKind, SnapshotPosition, AVOID_STAIRS_PENALTY_M, BUILDING_DOOR_M, ELEVATOR_BASE_M, ELEVATOR_PER_FLOOR_M, ESCALATOR_PER_FLOOR_M, PREFER_ESCALATOR_PENALTY_M (+37 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (39): candidateLabels(), CandidateList(), ImageSource(), KIND_LABELS, Results(), ScanPanel(), ScanSource, useActivePlan() (+31 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (50): roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES (+42 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (41): connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp, FLOORS (+33 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (38): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+30 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 67 - "Community 67"
Cohesion: 0.07
Nodes (45): BUILDING_SIZES, BUILDING_TYPES, CSV_LABELS, date, dateTime, REJECT_REASONS, STAGES, DashboardPage() (+37 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (35): hosting.vendor_actions, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active (+27 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (26): PublishedVenue, globalSetup(), Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, input(), openModule() (+18 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (38): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+30 more)

### Community 73 - "Community 73"
Cohesion: 0.07
Nodes (45): stringList(), toLicenseKey(), ActivationCheck, ActivationRequest, checkActivationRequest(), CROCKFORD_BASE32, isLicenseKeyStatus(), isoDay() (+37 more)

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (42): FloorUnit, FreeFloor, Pt, CONCOURSE, DRINK, FOOD, FOOTPRINT, GATES (+34 more)

### Community 76 - "Community 76"
Cohesion: 0.09
Nodes (27): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+19 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (33): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+25 more)

### Community 78 - "Community 78"
Cohesion: 0.06
Nodes (37): dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, prefersReducedMotion(), EDIT_COLORS, createPolygonDrawer() (+29 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (45): @indoor/data@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/data@workspace:* (+37 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (20): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+12 more)

### Community 81 - "Community 81"
Cohesion: 0.05
Nodes (43): LabelFields(), change(), isZoom(), LABEL_PLACEMENTS, LABEL_PRIORITY_LEVELS, LABEL_ZOOM_MAX, LABEL_ZOOM_MIN, LabelPriorityLevel (+35 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (38): colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingPreview(), CHIPS, Mark() (+30 more)

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (42): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+34 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (31): submit(), submit(), aStar(), Goal, MinHeap, SearchOptions, SearchResult, Seed (+23 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (34): RFC-9562, isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings() (+26 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (31): Geometry, ClosedElements, closedElements(), ClosedElementsOptions, ClosureFeature, featureNodeIds(), polygonsOf(), ClosureImpact (+23 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (40): hasOpeningHours(), NOT_LANDMARK, Graph, mergeById(), restrictedTo(), splitRestricted(), usedNodes(), withRestricted() (+32 more)

### Community 88 - "Community 88"
Cohesion: 0.04
Nodes (44): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+36 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (32): hosting.trials, hosting.blocklist, hosting.capacity(), hosting.trial_requests, hosting.vendor_staff, public.hosting_request_create(), public.hosting_request_get(), public.hosting_request_requeue() (+24 more)

### Community 90 - "Community 90"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (37): OUTDOOR, usePublicVisitorUrl(), ChangeSummary(), PrivacyPanel(), ActiveVersion(), kilobytes(), PublishButton(), VenuePublish() (+29 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (35): TRIAL_MAX_DAYS, BuildingType, checkHostedTrialRequest(), checkTrialRequest(), createRateLimiter(), hasControl(), HOSTED_TRIAL_DAYS, HostedTrialRequestCheck (+27 more)

### Community 93 - "Community 93"
Cohesion: 0.06
Nodes (41): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, lucide-react@catalog:, radix-ui@catalog:, sonner@catalog: (+33 more)

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (26): ConnectorDialogState, OriginPointDraft, areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), Connector, LinearRingSchema (+18 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (25): ACTION_ICONS, InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), DEFAULT_INSTRUCTION_TEMPLATES, INSTRUCTION_ACTION_LABELS (+17 more)

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (30): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+22 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (21): LoginPage, contrastOn(), enableAutoTours(), luminance(), ONBOARDING_TOUR_KEY, resetTourProgress(), TourPopover, tourProgress() (+13 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (31): IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf(), AssetFolder, assetFolder() (+23 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (34): change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours(), EdgeHoursProblem (+26 more)

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (35): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+27 more)

### Community 101 - "Community 101"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 102 - "Community 102"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 103 - "Community 103"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 104 - "Community 104"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 105 - "Community 105"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 106 - "Community 106"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (32): distanceM(), isRouteLandmark(), CONNECTOR_ACTIONS, connectorSteps(), fillTemplate(), INSTRUCTION_PLACEHOLDERS, InstructionPlaceholder, placeholderValue() (+24 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (28): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 110 - "Community 110"
Cohesion: 0.09
Nodes (29): expected(), LocationPageFilters, VenueDashboardRepository, expected(), newDb(), NO_FILTERS, signIn(), CategoryKey (+21 more)

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (24): Json, FeatureProps, FeatureRow, finiteNumber(), FloorFeatures, labelProps(), mapFeatureRow(), modelProps() (+16 more)

### Community 112 - "Community 112"
Cohesion: 0.10
Nodes (30): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+22 more)

### Community 113 - "Community 113"
Cohesion: 0.07
Nodes (21): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue() (+13 more)

### Community 114 - "Community 114"
Cohesion: 0.13
Nodes (24): haversineM(), RestrictedGraph, SnapshotFeature, SnapshotFloor, SnapshotGraph, SnapshotInfoPoint, SnapshotOriginPoint, ARC_ACCESSIBLE (+16 more)

### Community 115 - "Community 115"
Cohesion: 0.23
Nodes (29): ContrastTable(), readToken(), PreviewTable(), BackupHistory(), formatDateTime(), History(), ClientsTable(), InstallationsTable() (+21 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (18): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+10 more)

### Community 117 - "Community 117"
Cohesion: 0.06
Nodes (33): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+25 more)

### Community 118 - "Community 118"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (24): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+16 more)

### Community 120 - "Community 120"
Cohesion: 0.10
Nodes (26): parseModelRef(), three@catalog:, CreateMapOptions, ViewMode, createModelsLayer(), rebuild(), report(), placeModels() (+18 more)

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (23): fieldKeyFromLabel(), PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital, hours (+15 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 124 - "Community 124"
Cohesion: 0.16
Nodes (24): allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents(), sources, GlossaryArticle(), HelpPage() (+16 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (26): submit(), toggle(), grantableModules(), hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), normalizeModulePermissions(), PermissionHolder (+18 more)

### Community 126 - "Community 126"
Cohesion: 0.12
Nodes (24): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+16 more)

### Community 127 - "Community 127"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 129 - "Community 129"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (27): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+19 more)

### Community 131 - "Community 131"
Cohesion: 0.12
Nodes (23): changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formDraft(), formFloorIds(), FormPlace, initialForm() (+15 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 133 - "Community 133"
Cohesion: 0.08
Nodes (28): react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vite-plugin-pwa@catalog: (+20 more)

### Community 134 - "Community 134"
Cohesion: 0.14
Nodes (22): deviceTourStore, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels (+14 more)

### Community 135 - "Community 135"
Cohesion: 0.13
Nodes (20): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+12 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 137 - "Community 137"
Cohesion: 0.10
Nodes (22): EntranceFeature, ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents() (+14 more)

### Community 138 - "Community 138"
Cohesion: 0.19
Nodes (24): IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor(), finding() (+16 more)

### Community 139 - "Community 139"
Cohesion: 0.08
Nodes (27): @tanstack/react-query@catalog:, @tanstack/react-query, dependencies, @indoor/data@workspace:*, @indoor/domain@workspace:*, lucide-react@catalog:, react@catalog:, react-dom@catalog: (+19 more)

### Community 140 - "Community 140"
Cohesion: 0.13
Nodes (19): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), EditorToolbar(), HistoryButton(), TOOLS, EntranceState (+11 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): FacilityIconPreview(), FILTERS, Open, choiceSource(), FILE_MESSAGES, IconChoice, IconField(), pickFile() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 143 - "Community 143"
Cohesion: 0.11
Nodes (26): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+18 more)

### Community 144 - "Community 144"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 145 - "Community 145"
Cohesion: 0.10
Nodes (18): public.publications, publications_one_active, public.publish_begin(), public.publish_commit(), public.publish_begin(), app.enforce_publish_per_day(), publications_per_day, public.acquire_edit_lock() (+10 more)

### Community 146 - "Community 146"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 147 - "Community 147"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 148 - "Community 148"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 149 - "Community 149"
Cohesion: 0.13
Nodes (18): EdgeHours, RouteOptions, RouteResult, gridGraph(), { performance }, at(), corridor(), edge() (+10 more)

### Community 150 - "Community 150"
Cohesion: 0.18
Nodes (20): main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document(), escapeHtml() (+12 more)

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (16): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+8 more)

### Community 152 - "Community 152"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 153 - "Community 153"
Cohesion: 0.21
Nodes (20): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+12 more)

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 155 - "Community 155"
Cohesion: 0.09
Nodes (23): @playwright/test@catalog:, @playwright/test, marked, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog: (+15 more)

### Community 156 - "Community 156"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (18): channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI, applyBranding() (+10 more)

### Community 158 - "Community 158"
Cohesion: 0.16
Nodes (17): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, app.log_info_point() (+9 more)

### Community 159 - "Community 159"
Cohesion: 0.09
Nodes (9): EventSave, Fixtures, base(), playlist(), PNG, setUp(), slide(), FullVenue (+1 more)

### Community 160 - "Community 160"
Cohesion: 0.13
Nodes (20): submit(), VENUE_TEMPLATES, VenueTemplateSchema, checkLabels(), DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS (+12 more)

### Community 161 - "Community 161"
Cohesion: 0.21
Nodes (18): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 163 - "Community 163"
Cohesion: 0.18
Nodes (21): canvas2d(), drawBadge(), drawGlyph(), drawPlaceholderGlyph(), FACILITY_ICON_COLORS, FACILITY_ICON_FALLBACK, facilityIconId(), FacilityIconSpec (+13 more)

### Community 164 - "Community 164"
Cohesion: 0.17
Nodes (21): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+13 more)

### Community 165 - "Community 165"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 166 - "Community 166"
Cohesion: 0.16
Nodes (15): i18next@catalog:, ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), homeTour(), infoPointTour(), ShowSheet, venueTour() (+7 more)

### Community 167 - "Community 167"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 168 - "Community 168"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, can(), ACCESS_SUBJECTS (+10 more)

### Community 169 - "Community 169"
Cohesion: 0.20
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 170 - "Community 170"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 171 - "Community 171"
Cohesion: 0.11
Nodes (12): useVenueLabels(), applyVenueLabels(), applyVenueLanguage(), DEFAULT_TERMS, initial, readStoredLanguage(), DYNAMIC_PREFIXES, flatten() (+4 more)

### Community 172 - "Community 172"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 173 - "Community 173"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 174 - "Community 174"
Cohesion: 0.17
Nodes (17): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, Branding, BRANDING_KEYS, BrandingInput (+9 more)

### Community 175 - "Community 175"
Cohesion: 0.14
Nodes (16): requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems, State (+8 more)

### Community 176 - "Community 176"
Cohesion: 0.19
Nodes (16): formatDate(), LicensePanel(), RevokeConfirm(), STATUS, todayInJakarta(), downloadLicense(), failed(), keys (+8 more)

### Community 177 - "Community 177"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 178 - "Community 178"
Cohesion: 0.10
Nodes (20): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+12 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 180 - "Community 180"
Cohesion: 0.18
Nodes (16): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+8 more)

### Community 181 - "Community 181"
Cohesion: 0.16
Nodes (17): count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS, changeCount() (+9 more)

### Community 182 - "Community 182"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 183 - "Community 183"
Cohesion: 0.13
Nodes (19): image, logging, restart, logging, aliases, depends_on, image, logging (+11 more)

### Community 184 - "Community 184"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 185 - "Community 185"
Cohesion: 0.16
Nodes (13): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+5 more)

### Community 186 - "Community 186"
Cohesion: 0.15
Nodes (15): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_SECTORS (+7 more)

### Community 187 - "Community 187"
Cohesion: 0.15
Nodes (13): BrandMarkProps, BrandSymbol(), Mark(), Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE (+5 more)

### Community 188 - "Community 188"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 189 - "Community 189"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 190 - "Community 190"
Cohesion: 0.19
Nodes (16): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toFormValues(), toPatch() (+8 more)

### Community 191 - "Community 191"
Cohesion: 0.24
Nodes (15): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+7 more)

### Community 192 - "Community 192"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 193 - "Community 193"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 194 - "Community 194"
Cohesion: 0.12
Nodes (17): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+9 more)

### Community 195 - "Community 195"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 196 - "Community 196"
Cohesion: 0.12
Nodes (3): LicenseRepository, LicenseLimits, QuotaUsage

### Community 197 - "Community 197"
Cohesion: 0.16
Nodes (10): PUBLISH_SCHEDULE_LIST_LIMIT, PublishSchedulesRepository, ScheduleRow, pendingSchedule(), PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS (+2 more)

### Community 198 - "Community 198"
Cohesion: 0.18
Nodes (15): applyGraphPatch(), NavNodeRole, apply(), BASE, degree(), draw(), edgeList(), EMPTY (+7 more)

### Community 199 - "Community 199"
Cohesion: 0.25
Nodes (15): matchToken(), normalizeSearchText(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch (+7 more)

### Community 200 - "Community 200"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 201 - "Community 201"
Cohesion: 0.28
Nodes (13): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+5 more)

### Community 202 - "Community 202"
Cohesion: 0.18
Nodes (12): ExportRequest, ExportResult, useExportMap(), ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport (+4 more)

### Community 203 - "Community 203"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 204 - "Community 204"
Cohesion: 0.13
Nodes (15): @indoor/domain, dependencies, @indoor/domain@workspace:*, vitest@catalog:, exports, vitest, license, name (+7 more)

### Community 205 - "Community 205"
Cohesion: 0.16
Nodes (11): Demo(), DemoBoundary, DemoMap, DEMO_URL, OUTCOMES, pending, RequestResult, VerifyResult (+3 more)

### Community 206 - "Community 206"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 207 - "Community 207"
Cohesion: 0.15
Nodes (4): diagnoseWriteRejection(), sql(), BuildingInputProblem, Polygon

### Community 208 - "Community 208"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 209 - "Community 209"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, kick(), midi(), mixdown(), noiseSource() (+6 more)

### Community 210 - "Community 210"
Cohesion: 0.21
Nodes (12): EntrancesPanel(), suggest(), FeatureButton(), meters, REASON_LABELS, SOURCE_LABELS, SuggestionList(), approve() (+4 more)

### Community 211 - "Community 211"
Cohesion: 0.23
Nodes (12): BlocklistPanel(), PROBLEMS, failed(), finishWithLifecycle(), keys, TrialAction, useBlockActions(), useBlocklist() (+4 more)

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (9): ConnectorInput, ConnectorRow, ConnectorsRepository, isDirection(), isKind(), mapConnectorRow(), row, ConnectorDraft (+1 more)

### Community 213 - "Community 213"
Cohesion: 0.25
Nodes (12): mapDisplaySettingsRow(), CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightSchema, isRecord(), MAX_HEIGHT_M (+4 more)

### Community 214 - "Community 214"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 215 - "Community 215"
Cohesion: 0.23
Nodes (11): checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease(), InstallationReleaseState, installationReleaseState(), readSha256(), ReleaseCheck (+3 more)

### Community 216 - "Community 216"
Cohesion: 0.22
Nodes (10): connectorsBetween(), floorNeighbours(), floorsOf(), frontier(), reachable(), routeGap(), RoutePoint, at() (+2 more)

### Community 217 - "Community 217"
Cohesion: 0.20
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 218 - "Community 218"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 219 - "Community 219"
Cohesion: 0.26
Nodes (11): submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult, ssoMetadataProblem() (+3 more)

### Community 220 - "Community 220"
Cohesion: 0.15
Nodes (13): depends_on, image, logging, restart, volumes, condition, required, db (+5 more)

### Community 221 - "Community 221"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 222 - "Community 222"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, environment (+5 more)

### Community 223 - "Community 223"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 224 - "Community 224"
Cohesion: 0.24
Nodes (8): PICTOGRAM_KEYS, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 225 - "Community 225"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 226 - "Community 226"
Cohesion: 0.28
Nodes (11): at(), edge(), feature(), ID, node(), ORIGIN, rect(), validSource() (+3 more)

### Community 227 - "Community 227"
Cohesion: 0.17
Nodes (5): app.audit_parent_gone(), app.fill_audit_module(), audit_events_fill_module, audit_events_module_idx, public.search_audit_events()

### Community 228 - "Community 228"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 229 - "Community 229"
Cohesion: 0.21
Nodes (9): failed(), keys, useLicenseKeyActions(), useLicenseKeys(), failed(), keys, data, NON_RETRYABLE (+1 more)

### Community 230 - "Community 230"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 231 - "Community 231"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 232 - "Community 232"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 233 - "Community 233"
Cohesion: 0.25
Nodes (10): commit(), submit(), Calibration(), GeoreferencePanel(), meters, NumberField(), commit(), parseDecimal() (+2 more)

### Community 234 - "Community 234"
Cohesion: 0.18
Nodes (11): condition, auth, storage, depends_on, entrypoint, image, logging, profiles (+3 more)

### Community 235 - "Community 235"
Cohesion: 0.35
Nodes (9): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health() (+1 more)

### Community 237 - "Community 237"
Cohesion: 0.20
Nodes (9): name, services, volumes, caddy-config, caddy-data, db-data, storage-data, x-logging (+1 more)

### Community 238 - "Community 238"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 239 - "Community 239"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 240 - "Community 240"
Cohesion: 0.31
Nodes (6): date, entries, ChangelogEntry, isReleaseVersion(), parseChangelog(), RELEASE_VERSION_PATTERN

### Community 241 - "Community 241"
Cohesion: 0.28
Nodes (3): createDeviceTourStore(), SEEN_STORAGE_KEY, TourSeenStore

### Community 242 - "Community 242"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 243 - "Community 243"
Cohesion: 0.36
Nodes (7): IDP_METADATA_URL, IDP_PASSWORD, SSO_DOMAIN, capture(), removeSsoData(), shot(), ssoSignIn()

### Community 244 - "Community 244"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 245 - "Community 245"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 246 - "Community 246"
Cohesion: 0.25
Nodes (8): DEFAULT_FLOOR_STACK, FLOOR_STACK_GAP_MAX_M, FLOOR_STACK_OPACITY_MAX, FLOOR_STACK_OPACITY_MIN, FloorStack, inRange(), parseFloorStack(), StackFloor

### Community 247 - "Community 247"
Cohesion: 0.22
Nodes (5): ValidatedFeature, boundary, features, FixtureFeature, issues

### Community 248 - "Community 248"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 249 - "Community 249"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 250 - "Community 250"
Cohesion: 0.43
Nodes (5): MUTED, MUTED_LAYER_IDS, mutedFilter(), mutedLayers(), setMutedFeatures()

### Community 251 - "Community 251"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 252 - "Community 252"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 253 - "Community 253"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 254 - "Community 254"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 255 - "Community 255"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 256 - "Community 256"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 261 - "Community 261"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 262 - "Community 262"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 263 - "Community 263"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 264 - "Community 264"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 265 - "Community 265"
Cohesion: 0.53
Nodes (3): EDITOR_TOUR, isEditorBusy(), idle

### Community 266 - "Community 266"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 267 - "Community 267"
Cohesion: 0.67
Nodes (4): check(), die(), say(), uji-paket.sh script

### Community 268 - "Community 268"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 269 - "Community 269"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 270 - "Community 270"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 271 - "Community 271"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 272 - "Community 272"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 273 - "Community 273"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 274 - "Community 274"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 275 - "Community 275"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 276 - "Community 276"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 277 - "Community 277"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 278 - "Community 278"
Cohesion: 0.40
Nodes (3): saveJson(), download(), userDataExportFilename()

### Community 279 - "Community 279"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 280 - "Community 280"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 281 - "Community 281"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 282 - "Community 282"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

### Community 285 - "Community 285"
Cohesion: 0.67
Nodes (3): RFC-4180, guessDelimiter(), parseCsv()

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `TARGETS`, `RFC-4180`, `RFC-6238`, `RFC-2045` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3253 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **97 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Community 0` to `Community 1`, `Community 4`, `Community 6`, `Community 7`, `Community 9`, `Community 12`, `Community 141`, `Community 14`, `Community 16`, `Community 22`, `Community 24`, `Community 153`, `Community 28`, `Community 29`, `Community 161`, `Community 165`, `Community 42`, `Community 43`, `Community 44`, `Community 175`, `Community 176`, `Community 48`, `Community 181`, `Community 57`, `Community 60`, `Community 62`, `Community 67`, `Community 205`, `Community 77`, `Community 210`, `Community 82`, `Community 211`, `Community 91`, `Community 95`, `Community 233`, `Community 112`, `Community 115`, `Community 124`, `Community 126`, `Community 255`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `TARGETS`, `RFC-4180` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.041679110668657704 - nodes in this community are weakly interconnected._
- **Why does `react-i18next` connect `Community 16` to `Community 0`, `Community 133`, `Community 134`, `Community 6`, `Community 166`, `Community 171`, `Community 44`, `Community 77`, `Community 82`, `Community 19`, `Community 24`, `Community 59`, `Community 28`, `Community 126`, `Community 191`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.030681602430225934 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 10` to `Community 0`, `Community 1`, `Community 2`, `Community 131`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 135`, `Community 9`, `Community 3`, `Community 11`, `Community 12`, `Community 141`, `Community 14`, `Community 15`, `Community 13`, `Community 17`, `Community 19`, `Community 22`, `Community 24`, `Community 28`, `Community 32`, `Community 34`, `Community 37`, `Community 39`, `Community 40`, `Community 42`, `Community 44`, `Community 50`, `Community 53`, `Community 54`, `Community 190`, `Community 67`, `Community 197`, `Community 71`, `Community 202`, `Community 207`, `Community 80`, `Community 82`, `Community 211`, `Community 212`, `Community 213`, `Community 91`, `Community 94`, `Community 98`, `Community 108`, `Community 109`, `Community 110`, `Community 111`, `Community 112`, `Community 116`, `Community 126`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.025403455477501426 - nodes in this community are weakly interconnected._