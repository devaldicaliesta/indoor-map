# Graph Report - indoor-map  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10410 nodes · 33819 edges · 339 communities (257 shown, 82 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 516 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9cf192e1`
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
- Community 274
- Community 275
- Community 276
- Community 277
- Community 278
- Community 279
- Community 280
- Community 282
- Community 298

## God Nodes (most connected - your core abstractions)
1. `Button()` - 369 edges
2. `VenueId` - 257 edges
3. `Input()` - 151 edges
4. `cn()` - 151 edges
5. `test` - 135 edges
6. `createRepositories()` - 121 edges
7. `toDataError()` - 119 edges
8. `FormNotice()` - 113 edges
9. `DialogHeader()` - 106 edges
10. `DialogTitle()` - 106 edges

## Surprising Connections (you probably didn't know these)
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `VenueSelection` --references--> `VenueId`  [EXTRACTED]
  apps/admin/src/app/venue-store.ts → packages/domain/src/ids.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `submit()` --indirect_call--> `position()`  [INFERRED]
  apps/admin/src/features/editor/connectors/connector-dialog.tsx → packages/routing/src/legs.ts

## Import Cycles
- None detected.

## Communities (339 total, 82 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (154): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AliasField(), FormNotice() (+146 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (146): createAuthRepository(), signOut(), Tables, CODE_RULES, CodeRule, DataError, DataErrorKind, DEFAULT_MESSAGES (+138 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (114): RFC-6238, createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums (+106 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (148): PlanBackground, MapLabel, parseModelRef(), three@catalog:, CrowdArea, CrowdGraph, FLOOR_3D_SOURCE_ID, Corners (+140 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (36): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+28 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (148): Can(), COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES (+140 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (141): ContrastTable(), PreviewTable(), BackupHistory(), App(), Gate, gateKey, readGate(), AuthShell() (+133 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (117): others, TimezoneSelect(), VenuePicker(), ClosurePlaces, fromVenueInput(), impactText(), offsetMs(), targetLabel() (+109 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (126): GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useAuthSync(), useCurrentProfile(), RequireAuth(), DataTableGallery() (+118 more)

### Community 9 - "Community 9"
Cohesion: 0.02
Nodes (57): floors, gu, options, radiology, square, toilet, venueId, submit() (+49 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (122): useFloorSelection(), UnitLocation(), chooseImage(), ACTION_LABELS, ImportDialog(), choose(), PLAN_COLUMNS, PlanTable() (+114 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (102): Draft, Json, CategoriesRepository, CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon() (+94 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (97): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), Editor(), footprintCenter(), useActivePlan(), useStepFloor() (+89 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (103): BrandGallery(), Section(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu() (+95 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (91): ConnectorPanel(), ANCHOR_OWNERS, Facts(), GraphProperties(), meters(), NODE_ROLE_LABELS, drawKindLabel(), drawKindValue() (+83 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (95): iconSpecs(), routeViewOn(), targetOfPick(), DemoRouteOptions, reducedMotion(), routePadding(), useDemoRoute(), snapHeight() (+87 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (83): app.check_edge_same_floor(), app.check_unit_single_location(), app.on_venue_created(), app.release_units_on_permanent_close(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at (+75 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (37): envFile, currentLicenseId(), DEV_KEY, devLicenseFile(), releaseLicense(), resetCheckin(), restoreLicense(), runScheduledCheckin() (+29 more)

### Community 18 - "Community 18"
Cohesion: 0.04
Nodes (84): currentProfileKey, data, initialAuthRedirectHash, useVenueSelection, VenueSelection, venuesKey, aliasesKey(), PROBLEM_MESSAGES (+76 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (78): LandingPage(), home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), Copy (+70 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (80): exportMap(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations(), MAX_BOARD_LOCATIONS (+72 more)

### Community 21 - "Community 21"
Cohesion: 0.03
Nodes (63): NON_RETRYABLE, queryClient, DataClientConfig, AnalyticsConfig, AnalyticsRepository, DISABLED, CadConverterRepository, CadLayer (+55 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (45): ACCOUNTS, env, Fixtures, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail (+37 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (68): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), FormPlace, useConnectors(), ClosureMenu, CONTROL_LABELS, EditorCanvas() (+60 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (79): signedLicense(), paidLicense(), canonicalize(), isCount(), isDate(), isText(), isTrialLicense(), Json (+71 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (79): byId(), LocationPlace, Place, SnapshotIndex, PositionSchema, OpeningHours, DisplayField, SafetyGroup (+71 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (72): floorLabel(), useConnectorDialog, CONNECTOR_KIND_LABELS, ConnectorDetails(), DIRECTION_LABELS, stopNames(), connectorsKey(), syncStop() (+64 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (37): Entry, GraphSaveQueueOptions, deferred(), setup(), venue, target, NavGraphChanges, createNotificationsRepository() (+29 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (60): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+52 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (46): StepFocus, Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS (+38 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (66): AppLayout(), NarrowScreenNotice(), subscribe(), EulaChoice, InstanceId(), ManualForm(), OnlineForm(), STATE_NOTICE (+58 more)

### Community 31 - "Community 31"
Cohesion: 0.04
Nodes (46): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+38 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (22): VisitorPage, createVariedVenues(), specs(), capture(), shot(), shot(), visitorSearch(), shot() (+14 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (54): GraphLayer(), graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp() (+46 more)

### Community 34 - "Community 34"
Cohesion: 0.04
Nodes (44): licenses_one_current, public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), public.license_checkin_claim() (+36 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (62): addDays(), addYear(), dayStart(), fail(), isCount(), isoSeconds(), JAKARTA_DAY, jakartaDay() (+54 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (49): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set() (+41 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (55): InsertedVenue, SnapshotBasemap, SnapshotNavEdge, SnapshotVenue, SnapshotSource, AIRLINES, FOOD, RETAIL (+47 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (46): public.system_settings, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.publish_abort(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+38 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (39): public.categories, public.facility_types, public.features, public.field_definitions, public.location_categories, public.location_types, public.location_units, public.locations (+31 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (58): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+50 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (54): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml(), firstSheetPath() (+46 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (51): PanelMessage(), VisitorShell(), useSnapshot(), ClosureMarkData, knownClosures(), CLOSURE_REFRESH_MS, closuresQuery(), useLiveClosures() (+43 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (54): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings() (+46 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (47): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+39 more)

### Community 46 - "Community 46"
Cohesion: 0.05
Nodes (29): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+21 more)

### Community 47 - "Community 47"
Cohesion: 0.05
Nodes (31): SheetSnap, createExploreStore(), ExploreList, ExploreState, FocusMode, INITIAL, initialState(), listKey() (+23 more)

### Community 48 - "Community 48"
Cohesion: 0.14
Nodes (18): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, ADDRESS, Collection, VENUES (+10 more)

### Community 49 - "Community 49"
Cohesion: 0.07
Nodes (40): ClosedElements, closedElements(), ClosedElementsOptions, ClosureFeature, featureNodeIds(), polygonsOf(), ClosureImpact, closureImpact() (+32 more)

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (43): DEFAULT_INSTRUCTION_TEMPLATES, connector(), connectors, edge(), edges, ENTRANCES, escalatorDown, escalatorUp (+35 more)

### Community 51 - "Community 51"
Cohesion: 0.05
Nodes (53): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+45 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (40): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+32 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (44): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+36 more)

### Community 54 - "Community 54"
Cohesion: 0.06
Nodes (47): root, API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse (+39 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (39): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+31 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (31): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+23 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (39): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+31 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (39): submit(), SnapshotPosition, aStar(), Goal, MinHeap, SearchOptions, SearchResult, Seed (+31 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (34): public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active, public.vendor_client_create() (+26 more)

### Community 62 - "Community 62"
Cohesion: 0.06
Nodes (45): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+37 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (48): lucide-react@catalog:, react-dom@catalog:, lucide-react, react-dom, lucide-react@catalog:, lucide-react@catalog:, react-dom@catalog:, dependencies (+40 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (24): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+16 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (38): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+30 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (40): PlaceField(), choose(), onKeyDown(), searchPlaces(), Calibration(), GeoreferencePanel(), meters, NumberField() (+32 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (40): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_STOPS, getCachedSearchIndex() (+32 more)

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (35): OriginChooser(), OriginRow(), OriginTapHint(), useOriginName(), AddStop(), targetOfHit(), tripSegments(), ClosureNotice() (+27 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (39): INSTRUCTION_ACTION_LABELS, SnapshotNavNode, GEOMETRY_ISSUE_CODES, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings() (+31 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (36): geometryOf(), RouteLayer(), useOriginMap(), FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion() (+28 more)

### Community 71 - "Community 71"
Cohesion: 0.07
Nodes (30): base, snapshot, facility, index, snapshot, at(), gzipBytes(), largeVenue() (+22 more)

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (38): COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem, PasswordContext (+30 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (38): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), currentGraph(), GraphActions (+30 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (34): expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, newDb(), NO_FILTERS, PNG, signIn() (+26 more)

### Community 75 - "Community 75"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (42): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, react@catalog:, react-router@catalog:, @tanstack/react-query@catalog:, zod@catalog: (+34 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (34): ACTION_ICONS, InstructionErrors, SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), haversineM(), InstructionAction (+26 more)

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (35): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+27 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (24): BlockEntry, createVendorClientsRepository(), createVendorRepository(), isStatus(), createVendorLicenseKeysRepository(), KeyRow, stringList(), toLicenseKey() (+16 more)

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (35): newLicenseId(), InviteInput, inviteScope(), Role, ROLES, activeSuperAdmin(), Caller, callerFromToken() (+27 more)

### Community 82 - "Community 82"
Cohesion: 0.05
Nodes (41): @indoor/ui@workspace:*, @indoor/third-party-notices@workspace:*, @vitejs/plugin-react@catalog:, @indoor/third-party-notices, @indoor/ui, @vitejs/plugin-react, dependencies, @indoor/domain@workspace:* (+33 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (16): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), capture(), shot(), checkTable(), IMPORT_HEADER (+8 more)

### Community 84 - "Community 84"
Cohesion: 0.09
Nodes (18): appServers, args, CI, projectArgs, capture(), shot(), perfEnv, tls (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (33): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+25 more)

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (24): ConnectorDialogState, OriginPointDraft, areaM2(), polygonAreaM2(), ringAreaM2(), Connector, LinearRingSchema, MultiPolygon (+16 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (22): FormState, Page, ActorRow, asRecord(), AuditFilters, AuditRepository, AuditRow, mapAuditRows() (+14 more)

### Community 88 - "Community 88"
Cohesion: 0.14
Nodes (37): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+29 more)

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (34): hasOpeningHours(), INFO_POINT_ZOOM, infoPointSnapshot(), buildSnapshot(), byId(), isColor(), isFieldValue(), isHeight() (+26 more)

### Community 90 - "Community 90"
Cohesion: 0.06
Nodes (38): tailwindcss@catalog:, @tailwindcss/vite@catalog:, tailwindcss, @tailwindcss/vite, tailwindcss@catalog:, @tailwindcss/vite@catalog:, dependencies, @indoor/data@workspace:* (+30 more)

### Community 91 - "Community 91"
Cohesion: 0.06
Nodes (34): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+26 more)

### Community 92 - "Community 92"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 93 - "Community 93"
Cohesion: 0.11
Nodes (30): BuildingType, slugFromName(), withNewIds(), newToken(), sha256Hex(), toBase64Url(), trialEnv(), trialSmtpConfig() (+22 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (36): @types/react@catalog:, @types/react-dom@catalog:, @types/react, @types/react-dom, @types/react@catalog:, @types/react-dom@catalog:, @types/react@catalog:, dependencies (+28 more)

### Community 95 - "Community 95"
Cohesion: 0.14
Nodes (30): data, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section() (+22 more)

### Community 96 - "Community 96"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 97 - "Community 97"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 98 - "Community 98"
Cohesion: 0.06
Nodes (35): @types/node, bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+27 more)

### Community 99 - "Community 99"
Cohesion: 0.08
Nodes (22): createAnalyticsRepository(), createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), InfoPointsRepository (+14 more)

### Community 100 - "Community 100"
Cohesion: 0.08
Nodes (21): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+13 more)

### Community 101 - "Community 101"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 102 - "Community 102"
Cohesion: 0.08
Nodes (29): checkFacilityTypeName(), FACILITY_TYPE_NAME_MAX, FacilityIconFileCheck, FacilityIconFileProblem, FacilityIconFormat, FacilityTypeNameProblem, ICON_EXTENSION, ICON_MIME (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (30): nearestTarget(), RouteFailure, routeFailure(), routeFloors(), stepTexts(), targetOfPlace(), graph, index (+22 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (34): @biomejs/biome, typescript, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog:, @types/geojson (+26 more)

### Community 106 - "Community 106"
Cohesion: 0.11
Nodes (20): SnapshotGraph, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs, nodeDistanceM(), connectorAllows(), connectorArcs() (+12 more)

### Community 107 - "Community 107"
Cohesion: 0.08
Nodes (30): ACCESSORIES, Accessory, BAGS, BOTTOM, BOTTOM_STYLES, BottomStyle, CROWD_PIXEL_RATIO, drawFigure() (+22 more)

### Community 108 - "Community 108"
Cohesion: 0.09
Nodes (27): FIELD_PROBLEM_MESSAGES, FIELD_TYPE_LABELS, useTypeChoice(), change(), lostOnChange(), customFieldInput(), CustomFieldProblem, customFieldsSchema() (+19 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (17): TestRouteState, DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), shownFloorOf(), stepTexts() (+9 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (25): useVisitorTour(), SearchField(), useDebouncedValue(), openHit(), SEARCH_DEBOUNCE_MS, SEARCH_RESULTS_ID, VenueSearch(), onKeyDown() (+17 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 112 - "Community 112"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 113 - "Community 113"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 114 - "Community 114"
Cohesion: 0.08
Nodes (20): NON_RETRYABLE, queryClient, LanguagePicker(), SharedState, applyVenueLanguage(), initial, readStoredLanguage(), setLanguage() (+12 more)

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (23): VenueSpec, CustomField, fieldKeyFromLabel(), airportStation, campus, custom, factoryWarehouse, hospital (+15 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 117 - "Community 117"
Cohesion: 0.20
Nodes (23): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+15 more)

### Community 118 - "Community 118"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 119 - "Community 119"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 120 - "Community 120"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (27): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEAT_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS (+19 more)

### Community 122 - "Community 122"
Cohesion: 0.11
Nodes (19): findRoute(), edgesClosedByHours(), gridGraph(), { performance }, at(), corridor(), edge(), node() (+11 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (28): SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd(), CrowdOptions (+20 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (21): colorNotes(), empty, channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT (+13 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 127 - "Community 127"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 128 - "Community 128"
Cohesion: 0.11
Nodes (21): LineStringSchema, PolygonSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult() (+13 more)

### Community 129 - "Community 129"
Cohesion: 0.16
Nodes (23): SnapshotConnector, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph() (+15 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (26): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GeometryIssueCode, GeometryValidationOptions (+18 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (18): ACCESSIBLE_WALK_SPEED_MPS, CONNECTOR_SECONDS, connectorSeconds(), DurationOptions, routeSeconds(), WALK_SPEED_MPS, ConnectorLeg, RouteLeg (+10 more)

### Community 132 - "Community 132"
Cohesion: 0.13
Nodes (21): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+13 more)

### Community 133 - "Community 133"
Cohesion: 0.10
Nodes (17): PublishedVenue, TestVenue, globalSetup(), Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, input() (+9 more)

### Community 134 - "Community 134"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 135 - "Community 135"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (23): roomGeometry(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar() (+15 more)

### Community 137 - "Community 137"
Cohesion: 0.13
Nodes (20): changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formFloorIds(), initialForm(), levelOf(), BUILDINGS (+12 more)

### Community 138 - "Community 138"
Cohesion: 0.16
Nodes (22): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, settings, toFormValues(), toPatch(), validate() (+14 more)

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (19): useMediaQuery(), Brand(), DESKTOP_QUERY, Logo(), MapArea(), MOBILE_HEADER_PX, BottomSheet(), onClick() (+11 more)

### Community 140 - "Community 140"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 143 - "Community 143"
Cohesion: 0.09
Nodes (23): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, vitest@catalog:, exports, ./testing/full-venue, ./testing/large-venue, ./testing/totp (+15 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (19): Crowd, personFacing(), personFrame(), personPosition(), CROWD_LAYER_ID, CROWD_MIN_ZOOM, CROWD_SOURCE_ID, crowdCollection() (+11 more)

### Community 145 - "Community 145"
Cohesion: 0.16
Nodes (16): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), Prefetch, PrefetchHolder, take() (+8 more)

### Community 146 - "Community 146"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 147 - "Community 147"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 148 - "Community 148"
Cohesion: 0.12
Nodes (15): createFacilityTypesRepository(), inUseError(), removeFile(), saveError(), uploadIcon(), facilityTypeInUseMessage(), FacilityTypeRow, FacilityTypesRepository (+7 more)

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (15): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+7 more)

### Community 151 - "Community 151"
Cohesion: 0.23
Nodes (17): anchored(), cross(), crossing(), EMPTY_PATCH, GraphChange, nearestNode(), NODE_MERGE_DISTANCE_M, Plane (+9 more)

### Community 152 - "Community 152"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 153 - "Community 153"
Cohesion: 0.10
Nodes (7): EventSave, base(), playlist(), PNG, setUp(), slide(), EventInput

### Community 154 - "Community 154"
Cohesion: 0.17
Nodes (18): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, Branding, BRANDING_KEYS, BrandingInput (+10 more)

### Community 155 - "Community 155"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 156 - "Community 156"
Cohesion: 0.13
Nodes (17): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, ACCESS_SUBJECTS, AccessSubject (+9 more)

### Community 157 - "Community 157"
Cohesion: 0.22
Nodes (19): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, installation(), modelOf(), num() (+11 more)

### Community 158 - "Community 158"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (17): applyGraphPatch(), edgeLengthM(), NAV_NODE_ROLES, NavNodeRole, apply(), BASE, degree(), draw() (+9 more)

### Community 160 - "Community 160"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 161 - "Community 161"
Cohesion: 0.18
Nodes (16): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+8 more)

### Community 162 - "Community 162"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+9 more)

### Community 163 - "Community 163"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 164 - "Community 164"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 165 - "Community 165"
Cohesion: 0.15
Nodes (16): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), LibraryModel (+8 more)

### Community 166 - "Community 166"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 167 - "Community 167"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 168 - "Community 168"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (10): GraphChangesInput, removeEntrancesOf(), Draft, mergeInto(), mergeNodes(), moveNode(), removeEdge(), removeNode() (+2 more)

### Community 170 - "Community 170"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.14
Nodes (15): ExportResult, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfExportInput, ImdfIssue (+7 more)

### Community 172 - "Community 172"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 173 - "Community 173"
Cohesion: 0.22
Nodes (12): ActivePlan(), PlanPreview(), CadLayers(), meters, UNIT_LABELS, Picked, UploadForm(), FloorPlanVersion (+4 more)

### Community 174 - "Community 174"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 175 - "Community 175"
Cohesion: 0.17
Nodes (13): TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point(), VENUE_ROW_TABLES, VenueRow (+5 more)

### Community 176 - "Community 176"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 177 - "Community 177"
Cohesion: 0.13
Nodes (15): @indoor/domain, dependencies, @indoor/domain@workspace:*, vitest@catalog:, exports, vitest, license, name (+7 more)

### Community 178 - "Community 178"
Cohesion: 0.30
Nodes (15): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+7 more)

### Community 179 - "Community 179"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (13): TRIAL_MAX_DAYS, checkHostedTrialRequest(), checkTrialRequest(), createRateLimiter(), hasControl(), HostedTrialRequestCheck, HostedTrialRequestInput, isEmail() (+5 more)

### Community 181 - "Community 181"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 182 - "Community 182"
Cohesion: 0.21
Nodes (11): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, WrittenUnit, Polygonal (+3 more)

### Community 183 - "Community 183"
Cohesion: 0.24
Nodes (12): mapDisplaySettingsRow(), CameraView, CameraViewSchema, COLOR_KINDS, DISPLAY_MODES, HEIGHT_KINDS, HeightSchema, isRecord() (+4 more)

### Community 184 - "Community 184"
Cohesion: 0.23
Nodes (11): checkCheckinRequest(), CheckinCheck, CheckinRequest, checkNewRelease(), InstallationReleaseState, installationReleaseState(), readSha256(), ReleaseCheck (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.21
Nodes (11): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+3 more)

### Community 186 - "Community 186"
Cohesion: 0.23
Nodes (9): PictogramKey, TemplateCategory, TemplateFacilityType, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), LEGACY_SHAPES, PICTOGRAM_SHAPES (+1 more)

### Community 187 - "Community 187"
Cohesion: 0.29
Nodes (4): SaveOp, SaveQueue, deferred(), setup()

### Community 188 - "Community 188"
Cohesion: 0.35
Nodes (3): page, thirdPartyNotices(), UI_FONT_NOTICES

### Community 189 - "Community 189"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 190 - "Community 190"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 191 - "Community 191"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 192 - "Community 192"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 193 - "Community 193"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 194 - "Community 194"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 195 - "Community 195"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 196 - "Community 196"
Cohesion: 0.15
Nodes (10): eastGf, facilities, index, [main, east], mainGf, mainL1, mainL2, outdoor (+2 more)

### Community 197 - "Community 197"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 198 - "Community 198"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 199 - "Community 199"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 201 - "Community 201"
Cohesion: 0.26
Nodes (9): BrandingPanel(), LogoChange, useSaveBranding(), useVenueDetail(), venueKey(), displaySettingsKey(), useDisplaySettings(), useSaveDisplaySettings() (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 203 - "Community 203"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 204 - "Community 204"
Cohesion: 0.17
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 205 - "Community 205"
Cohesion: 0.21
Nodes (10): EntranceFeature, BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+2 more)

### Community 206 - "Community 206"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 207 - "Community 207"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 208 - "Community 208"
Cohesion: 0.31
Nodes (10): RouteEnd, FeatureParts, featureTarget(), infoPointTarget(), LocationParts, locationTarget(), originPointTarget(), placeTarget() (+2 more)

### Community 209 - "Community 209"
Cohesion: 0.33
Nodes (6): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText()

### Community 210 - "Community 210"
Cohesion: 0.40
Nodes (8): A6_PT, contentStream(), fixed(), pdfString(), QrCard, qrCardPdf(), card, wrapText()

### Community 211 - "Community 211"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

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
Cohesion: 0.36
Nodes (7): submit(), isValidTimezone(), checkVenueInput(), confirmsVenueDeletion(), formatLatLng(), parseLatLng(), VenueInputProblem

### Community 218 - "Community 218"
Cohesion: 0.42
Nodes (5): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName()

### Community 219 - "Community 219"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 221 - "Community 221"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.22
Nodes (5): ValidatedFeature, boundary, features, FixtureFeature, issues

### Community 223 - "Community 223"
Cohesion: 0.42
Nodes (8): app.backup_runs, app.health_alerts, app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx, public.system_health()

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 225 - "Community 225"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 226 - "Community 226"
Cohesion: 0.36
Nodes (7): Db, DEMO_USERS, demoClosures(), demoEmail(), hoursFromNow(), RELEASE_NOTES, seedDemoUsers()

### Community 227 - "Community 227"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 228 - "Community 228"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 229 - "Community 229"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 230 - "Community 230"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 231 - "Community 231"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 232 - "Community 232"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 235 - "Community 235"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 236 - "Community 236"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 237 - "Community 237"
Cohesion: 0.57
Nodes (4): createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial()

### Community 238 - "Community 238"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 239 - "Community 239"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 240 - "Community 240"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 244 - "Community 244"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 245 - "Community 245"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

### Community 246 - "Community 246"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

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
Nodes (4): c, h, k, r

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 255 - "Community 255"
Cohesion: 0.60
Nodes (4): loadCrowd(), seededRandom(), CROWD_FRAMES, uniqueLooks()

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

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `TARGETS`, `RFC-9562`, `RFC-7946`, `RFC-6238` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2983 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **82 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 45` to `Community 0`, `Community 68`, `Community 7`, `Community 139`, `Community 43`, `Community 28`, `Community 110`, `Community 111`, `Community 15`, `Community 114`, `Community 92`, `Community 94`, `Community 95`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `TARGETS`, `RFC-9562` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.0464975845410628 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 137`, `Community 10`, `Community 138`, `Community 12`, `Community 133`, `Community 14`, `Community 15`, `Community 11`, `Community 145`, `Community 18`, `Community 20`, `Community 149`, `Community 21`, `Community 23`, `Community 148`, `Community 26`, `Community 27`, `Community 28`, `Community 43`, `Community 48`, `Community 53`, `Community 183`, `Community 65`, `Community 66`, `Community 67`, `Community 200`, `Community 201`, `Community 74`, `Community 77`, `Community 80`, `Community 85`, `Community 86`, `Community 88`, `Community 217`, `Community 95`, `Community 226`, `Community 99`, `Community 102`, `Community 104`, `Community 111`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.024717414755405467 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 138`, `Community 12`, `Community 13`, `Community 14`, `Community 18`, `Community 19`, `Community 149`, `Community 23`, `Community 26`, `Community 28`, `Community 30`, `Community 162`, `Community 43`, `Community 173`, `Community 45`, `Community 65`, `Community 66`, `Community 68`, `Community 70`, `Community 73`, `Community 77`, `Community 78`, `Community 95`, `Community 109`, `Community 110`, `Community 111`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.029832263874817067 - nodes in this community are weakly interconnected._