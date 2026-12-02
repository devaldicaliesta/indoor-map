# Graph Report - indoor-map  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10615 nodes · 34717 edges · 343 communities (262 shown, 81 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 523 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab0d7723`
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
- Community 267
- Community 268
- Community 269
- Community 270
- Community 271
- Community 272
- Community 273
- Community 274
- Community 276
- Community 277
- Community 278
- Community 279
- Community 280
- Community 281
- Community 282
- Community 285
- Community 301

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
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `submit()` --indirect_call--> `position()`  [INFERRED]
  apps/admin/src/features/editor/connectors/connector-dialog.tsx → packages/routing/src/legs.ts
- `as()` --calls--> `createDataClient()`  [EXTRACTED]
  e2e/tests/admin/verify/T-005-data-layer.spec.ts → packages/data/src/client.ts

## Import Cycles
- None detected.

## Communities (343 total, 81 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (176): Choice(), ColorField(), isColorValue(), Field(), fileSlug(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog() (+168 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (115): parseAuthRedirectError(), RFC-6238, createRepositories(), CompositeTypes, Constants, DatabaseWithoutInternals, DefaultSchema, Enums (+107 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (123): submit(), createAuthRepository(), signOut(), DataClientConfig, Tables, TablesUpdate, CODE_RULES, CodeRule (+115 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (147): Can(), COLUMNS, date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES (+139 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (137): ContrastTable(), count, KINDS, PreviewTable(), toChange(), BackupHistory(), Certificate(), Disks() (+129 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (129): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+121 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (102): move(), placeText(), takenMessage(), UnitLinks(), add(), addTyped(), onKeyDown(), UnitSelection (+94 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (118): GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useRole(), useCurrentProfile(), DataTableGallery(), HomeRedirect(), INSTALLATION_MODULES (+110 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (126): InsertedVenue, LocationPlace, Place, SnapshotIndex, PositionSchema, hasOpeningHours(), OpeningHours, INFO_POINT_ZOOM (+118 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (109): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+101 more)

### Community 10 - "Community 10"
Cohesion: 0.03
Nodes (75): Database, AliasesRepository, aliasKey(), AliasRow, createAliasesRepository(), groupAliasRows(), AnalyticsConfig, AnalyticsRepository (+67 more)

### Community 11 - "Community 11"
Cohesion: 0.03
Nodes (88): base, snapshot, facility, index, snapshot, index, snapshot, snapshot (+80 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (30): TEST_CENTER, AdminShell, EditorPage, EditorTool, at(), drawUnit(), ring(), square() (+22 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (91): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, useVenueSelection, venuesKey, AuthLayout() (+83 more)

### Community 14 - "Community 14"
Cohesion: 0.04
Nodes (88): BrandGallery(), Section(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage(), AccountMenu() (+80 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (93): signInVendorStaff(), Applicant, signedLicense(), paidLicense(), canonicalize(), fromBase64(), importLicensePublicKey(), isCount() (+85 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (25): Fixtures, FOOTPRINT, linkUnitsToPath(), unitSquare(), VisitorPage, createVariedVenues(), specs(), capture() (+17 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (94): MapLabel, DEFAULT_FILL, DEFAULT_HEIGHTS, DEFAULT_OUTLINE, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE (+86 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (87): submit(), SnapshotPosition, ARC_CONNECTOR, aStar(), Goal, MinHeap, SearchOptions, SearchResult (+79 more)

### Community 19 - "Community 19"
Cohesion: 0.03
Nodes (80): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+72 more)

### Community 20 - "Community 20"
Cohesion: 0.04
Nodes (89): CompletenessSection(), Dashboard(), Figure(), LocationsSection(), number, OperationsSection(), PublicationSection(), Section() (+81 more)

### Community 21 - "Community 21"
Cohesion: 0.03
Nodes (61): RouteSources, FormState, listPage(), Page, PAGE_SIZE, PageQuery, pageRange(), PageResponse (+53 more)

### Community 22 - "Community 22"
Cohesion: 0.03
Nodes (40): VenueSelection, settings, DisplaySettingsRepository, FeaturesRepository, InfoPointsRepository, Models3dRepository, NavGraphRepository, PublicationsRepository (+32 more)

### Community 23 - "Community 23"
Cohesion: 0.04
Nodes (71): PlanBackground, ScanPreviewLayer(), ScanConfidenceLevel, FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion() (+63 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (84): loadCrowd(), crowdAreas(), useCrowdMap(), areaSpots(), arrive(), between(), blankPerson(), buildNets() (+76 more)

### Community 25 - "Community 25"
Cohesion: 0.04
Nodes (60): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, toCollection() (+52 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (69): GraphLayer(), GraphStatus, graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, floorGraph(), OriginMap() (+61 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (38): env, envFile, test, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail (+30 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (66): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+58 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (51): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+43 more)

### Community 30 - "Community 30"
Cohesion: 0.03
Nodes (75): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react-dom@catalog:, typescript@catalog: (+67 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (63): AppLayout(), NarrowScreenNotice(), subscribe(), Sidebar(), SidebarState, useSidebar, ModuleNav, ActivationPage() (+55 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (63): submit(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+55 more)

### Community 33 - "Community 33"
Cohesion: 0.05
Nodes (63): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+55 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (59): GeoreferenceMap(), resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference() (+51 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (59): ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, fromVenueInput(), impactText(), offsetMs(), targetLabel() (+51 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (23): currentLicenseId(), DEV_KEY, devLicenseFile(), releaseLicense(), resetCheckin(), restoreLicense(), runScheduledCheckin(), sql() (+15 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (43): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+35 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (55): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+47 more)

### Community 39 - "Community 39"
Cohesion: 0.04
Nodes (48): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, checkedName(), createAccessGroupsRepository(), mine(), mapRow() (+40 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (51): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, EntranceField(), EntranceState, IDLE (+43 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (50): InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), INSTRUCTION_ACTION_LABELS, InstructionAction (+42 more)

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (58): FloorValidation, useFloorValidation(), MultiPolygon, areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon() (+50 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (50): ExportRequest, ExportResult, useExportMap(), RFC-9562, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress (+42 more)

### Community 45 - "Community 45"
Cohesion: 0.12
Nodes (21): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, AIRLINES, airportVenue(), FOOD (+13 more)

### Community 46 - "Community 46"
Cohesion: 0.04
Nodes (41): public.installation, public.licenses, app.license_active(), public.license_install(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick() (+33 more)

### Community 47 - "Community 47"
Cohesion: 0.06
Nodes (38): FormPlace, PlaceSources, floors, gu, options, radiology, square, toilet (+30 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (49): floorLabel(), useConnectorDialog, CONNECTOR_KIND_LABELS, ConnectorDetails(), ConnectorPanel(), DIRECTION_LABELS, stopNames(), connectorsKey() (+41 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (48): drawKindLabel(), drawKindValue(), FEATURE_KIND_LABELS, OUTDOOR_SUBTYPE_LABELS, UNIT_STATUS_LABELS, CommitInput(), FacilityFields(), hasHeight() (+40 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (48): eventPositions(), Placed, useEventMap(), featureName(), featurePosition(), featureView(), OriginView, originView() (+40 more)

### Community 51 - "Community 51"
Cohesion: 0.06
Nodes (36): haversineM(), SnapshotGraph, ARC_ACCESSIBLE, ArcDraft, ConnectorArcs, nodeDistanceM(), connectorAllows(), connectorArcs() (+28 more)

### Community 52 - "Community 52"
Cohesion: 0.04
Nodes (55): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+47 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (44): PanelMessage(), data, NONE, useRestrictedGraphs(), EventDetail(), EventList(), EventRow(), KindBadge() (+36 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (25): appServers, args, CI, projectArgs, createFullVenue(), Db, hoursRows(), insert() (+17 more)

### Community 55 - "Community 55"
Cohesion: 0.06
Nodes (41): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+33 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (43): useVisitorTour(), VisitorShell(), SearchField(), knownClosures(), CLOSURE_REFRESH_MS, closuresQuery(), useLiveClosures(), EDGE_HOURS_CHECK_MS (+35 more)

### Community 57 - "Community 57"
Cohesion: 0.12
Nodes (44): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), formatDate(), LocationStatus(), locationKindText() (+36 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (50): RestrictedGraph, restrictedTo(), splitRestricted(), usedNodes(), parseSnapshotGraph(), EMPTY_SNAPSHOT_GRAPH, snapshotGraphPath(), splitSnapshot() (+42 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (37): hosting.vendor_actions, app.license_reminders(), app.license_reminders_sent, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations (+29 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (42): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+34 more)

### Community 62 - "Community 62"
Cohesion: 0.04
Nodes (32): diagnoseWriteRejection(), sql(), json(), read(), results, root, DESKTOP, repoRoot (+24 more)

### Community 63 - "Community 63"
Cohesion: 0.06
Nodes (48): stringList(), toLicenseKey(), jakartaDay(), ActivationCheck, ActivationRequest, checkActivationRequest(), CROCKFORD_BASE32, isLicenseKeyStatus() (+40 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (43): submit(), toggle(), FIXTURE, generate(), subjectSetup(), target, USERS, VENUE (+35 more)

### Community 65 - "Community 65"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 66 - "Community 66"
Cohesion: 0.05
Nodes (50): lucide-react@catalog:, @types/react@catalog:, lucide-react, @types/react, @types/react@catalog:, lucide-react@catalog:, @types/react@catalog:, lucide-react@catalog: (+42 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (37): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+29 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (46): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+38 more)

### Community 71 - "Community 71"
Cohesion: 0.11
Nodes (39): newLicenseId(), InviteInput, inviteScope(), Role, ROLES, INACTIVE, activeSuperAdmin(), Caller (+31 more)

### Community 72 - "Community 72"
Cohesion: 0.07
Nodes (32): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_for_sending() (+24 more)

### Community 73 - "Community 73"
Cohesion: 0.09
Nodes (43): FloorUnit, FreeFloor, Pt, CONCOURSE, DRINK, FOOD, FOOTPRINT, GATES (+35 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (38): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+30 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (41): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+33 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (18): createExploreStore(), ExploreList, ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+10 more)

### Community 77 - "Community 77"
Cohesion: 0.05
Nodes (22): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+14 more)

### Community 78 - "Community 78"
Cohesion: 0.05
Nodes (46): @indoor/map-core@workspace:*, @indoor/ui@workspace:*, react-dom@catalog:, @indoor/map-core, @indoor/ui, react-dom, dependencies, @indoor/domain@workspace:* (+38 more)

### Community 79 - "Community 79"
Cohesion: 0.06
Nodes (37): Draft, expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, newDb(), NO_FILTERS, PNG (+29 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (39): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), ANCHOR_OWNERS, Facts() (+31 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (17): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+9 more)

### Community 82 - "Community 82"
Cohesion: 0.07
Nodes (33): createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), checkIconPng(), createFacilityTypesRepository(), inUseError() (+25 more)

### Community 83 - "Community 83"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 84 - "Community 84"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (37): SnapshotNavNode, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+29 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (20): ACCOUNTS, globalSetup(), capture(), shot(), input(), PATHS, PNG, seedLocations() (+12 more)

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (25): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+17 more)

### Community 88 - "Community 88"
Cohesion: 0.06
Nodes (39): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, react@catalog:, react-router@catalog:, @tanstack/react-query@catalog:, zod@catalog:, zustand@catalog: (+31 more)

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 90 - "Community 90"
Cohesion: 0.08
Nodes (26): EMPTY, ScanState, LineString, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject() (+18 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (20): rootElement, router, NON_RETRYABLE, queryClient, LanguagePicker(), applyVenueLanguage(), initial, readStoredLanguage() (+12 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (12): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), capture(), shot(), checkTable(), IMPORT_HEADER (+4 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (26): public.system_settings, public.public_visitor_url(), app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.has_verified_totp(), app.mfa_recovery_codes, app.mfa_required_roles(), app.user_role() (+18 more)

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (30): createForUnit(), editorQueues(), graphSaveQueue(), pickFacilityTypeId(), PropertiesPatch, saveQueue(), SHAPE_OF, UNIT_CODE_MESSAGES (+22 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (29): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+21 more)

### Community 96 - "Community 96"
Cohesion: 0.10
Nodes (25): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd (+17 more)

### Community 97 - "Community 97"
Cohesion: 0.15
Nodes (29): failure, useMapAvailable(), useMapShown(), OriginChooser(), OriginRow(), OriginTapHint(), useOriginName(), AddStop() (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 100 - "Community 100"
Cohesion: 0.11
Nodes (30): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, hhmm(), isOpenAt(), localParts() (+22 more)

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (30): colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingForm(), submit(), BrandingPanel() (+22 more)

### Community 102 - "Community 102"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (29): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (18): app.log_event(), audit_events_occurred_idx, public.audit_events, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, public.search_audit_events() (+10 more)

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (25): ClosurePlaces, submit(), ConnectorDialogState, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, formDraft(), formFloorIds(), initialForm() (+17 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (21): page, vite-plugin-pwa@catalog:, vite-plugin-pwa, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label() (+13 more)

### Community 107 - "Community 107"
Cohesion: 0.09
Nodes (17): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+9 more)

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (28): requestTrial(), en, id, TRIAL_COPY, TrialCopy, Field(), Problems, State (+20 more)

### Community 109 - "Community 109"
Cohesion: 0.07
Nodes (32): typescript, typescript@catalog:, devDependencies, typescript@catalog:, vitest@catalog:, exports, vitest, license (+24 more)

### Community 110 - "Community 110"
Cohesion: 0.10
Nodes (27): LibraryModel, MODEL_BASE_HEIGHT, MODEL_LIBRARY, MODEL_SCALE, parseModelRef(), three@catalog:, createModelsLayer(), rebuild() (+19 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (24): useVenueGraph(), NONE, NOTHING_CLOSED, otherFloors(), useGraphStatus(), instructionTemplatesKey(), useInfoPoints(), useInstructionTemplates() (+16 more)

### Community 112 - "Community 112"
Cohesion: 0.12
Nodes (26): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, AnalyticsQueue, choice, choosePrivacy(), listeners (+18 more)

### Community 113 - "Community 113"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 115 - "Community 115"
Cohesion: 0.16
Nodes (22): VenueSpec, airportStation, campus, custom, factoryWarehouse, hospital, hours, VENUE_TEMPLATES (+14 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (17): areaM2(), polygonAreaM2(), ringAreaM2(), Cell, cell(), CellQueue, centroidCell(), labelPoint() (+9 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (21): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, public.user_invite_check() (+13 more)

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
Cohesion: 0.08
Nodes (18): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock(), public.acquire_edit_lock(), public.publish_abort(), public.take_over_edit_lock() (+10 more)

### Community 125 - "Community 125"
Cohesion: 0.09
Nodes (18): public.publications, publications_one_active, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit(), locations_venue_name_idx (+10 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 127 - "Community 127"
Cohesion: 0.18
Nodes (22): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+14 more)

### Community 128 - "Community 128"
Cohesion: 0.07
Nodes (28): @indoor/domain, dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog: (+20 more)

### Community 129 - "Community 129"
Cohesion: 0.08
Nodes (28): @biomejs/biome, dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, vitest@catalog:, exports, ./export (+20 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (25): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, toPatch(), validate(), submit(), mapDisplaySettingsRow() (+17 more)

### Community 131 - "Community 131"
Cohesion: 0.14
Nodes (24): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED, NO_STOPS (+16 more)

### Community 132 - "Community 132"
Cohesion: 0.14
Nodes (25): addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES, EventInputErrors (+17 more)

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (24): SnapshotNodeRole, FloorNet, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph (+16 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (23): app.hook_password_verification_attempt(), app.hook_password_verification_attempt(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module (+15 more)

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (23): placeOfTarget(), nearestTarget(), RouteFailure, routeFailure(), routeFloors(), stepTexts(), targetOfPlace(), graph (+15 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 137 - "Community 137"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 138 - "Community 138"
Cohesion: 0.11
Nodes (23): applyGraphPatch(), BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+15 more)

### Community 139 - "Community 139"
Cohesion: 0.11
Nodes (24): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsCsv() (+16 more)

### Community 140 - "Community 140"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 142 - "Community 142"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (19): FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), CustomField, customFieldInput(), CustomFieldProblem, customFieldsSchema() (+11 more)

### Community 144 - "Community 144"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 146 - "Community 146"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 147 - "Community 147"
Cohesion: 0.15
Nodes (20): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+12 more)

### Community 148 - "Community 148"
Cohesion: 0.15
Nodes (19): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+11 more)

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (16): Branding, channel(), contrastRatio(), parseHex(), readableTextOn(), relativeLuminance(), WCAG_AA_TEXT, WCAG_AA_UI (+8 more)

### Community 150 - "Community 150"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (14): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+6 more)

### Community 152 - "Community 152"
Cohesion: 0.19
Nodes (17): Brand(), DESKTOP_QUERY, Logo(), MapArea(), BottomSheet(), onClick(), onKeyDown(), onPointerDown() (+9 more)

### Community 153 - "Community 153"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (17): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+9 more)

### Community 155 - "Community 155"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 156 - "Community 156"
Cohesion: 0.13
Nodes (15): createFeaturesRepository(), list(), FeatureProps, FeatureRow, finiteNumber(), FloorFeatures, mapFeatureRow(), modelProps() (+7 more)

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (14): infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey(), SnapError, toChanges(), useOriginPoints() (+6 more)

### Community 158 - "Community 158"
Cohesion: 0.26
Nodes (16): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+8 more)

### Community 159 - "Community 159"
Cohesion: 0.15
Nodes (17): filter(), BlockValueCheck, LEADS_CSV_HEADER, leadsCsv(), LeadsCsvLabels, leadStage(), MAX_TRIAL_EXTENSION_DAYS, PUBLIC_EMAIL_DOMAINS (+9 more)

### Community 160 - "Community 160"
Cohesion: 0.12
Nodes (19): @types/node, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports (+11 more)

### Community 161 - "Community 161"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS, PICTOGRAM_KEYS (+8 more)

### Community 162 - "Community 162"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 163 - "Community 163"
Cohesion: 0.18
Nodes (16): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, BRANDING_KEYS, BrandingInput, BrandingProblem (+8 more)

### Community 164 - "Community 164"
Cohesion: 0.13
Nodes (13): FALLBACK_CENTER, FootprintMap(), dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, EDIT_COLORS (+5 more)

### Community 165 - "Community 165"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 166 - "Community 166"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 167 - "Community 167"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 168 - "Community 168"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 169 - "Community 169"
Cohesion: 0.11
Nodes (18): bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, vitest (+10 more)

### Community 170 - "Community 170"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.24
Nodes (15): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+7 more)

### Community 172 - "Community 172"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 173 - "Community 173"
Cohesion: 0.14
Nodes (3): EditorState, Direction, GraphPatch

### Community 174 - "Community 174"
Cohesion: 0.24
Nodes (13): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), PrivacyPage(), apply() (+5 more)

### Community 175 - "Community 175"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 176 - "Community 176"
Cohesion: 0.25
Nodes (15): matchToken(), normalizeSearchText(), plainWords(), prepareSearch(), queryTokens(), scoreEntry(), searchEntries(), SearchMatch (+7 more)

### Community 177 - "Community 177"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 178 - "Community 178"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (14): useDocumentMeta(), OUTCOMES, pending, postVerify(), RequestResult, retryVerify(), VerifyResult, verifyTrial() (+6 more)

### Community 180 - "Community 180"
Cohesion: 0.21
Nodes (8): contrastOn(), enableAutoTours(), luminance(), resetTourProgress(), TourPopover, tourProgress(), openVenue(), PHONE_EN

### Community 181 - "Community 181"
Cohesion: 0.15
Nodes (7): EventSave, base(), playlist(), PNG, setUp(), slide(), EventInput

### Community 182 - "Community 182"
Cohesion: 0.20
Nodes (11): ClosureMarkData, closureMarks(), useClosureMap(), areaFilter(), CLOSURE_COLOR, CLOSURE_LAYER_IDS, CLOSURE_SOURCE_ID, closureCollection() (+3 more)

### Community 183 - "Community 183"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 184 - "Community 184"
Cohesion: 0.18
Nodes (10): ConnectorInput, ConnectorRow, ConnectorsRepository, createConnectorsRepository(), isDirection(), isKind(), mapConnectorRow(), row (+2 more)

### Community 185 - "Community 185"
Cohesion: 0.20
Nodes (12): DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER, OUTDOOR_FILTER (+4 more)

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 187 - "Community 187"
Cohesion: 0.26
Nodes (10): keyOf(), readDeviceToken(), saveDeviceToken(), DeviceAccess, useInfoPointDevice(), beat(), INFO_POINT_HEARTBEAT_SECONDS, INFO_POINT_OFFLINE_SECONDS (+2 more)

### Community 188 - "Community 188"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 189 - "Community 189"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 190 - "Community 190"
Cohesion: 0.29
Nodes (10): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+2 more)

### Community 191 - "Community 191"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 193 - "Community 193"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 194 - "Community 194"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 195 - "Community 195"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 196 - "Community 196"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 197 - "Community 197"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 198 - "Community 198"
Cohesion: 0.15
Nodes (3): VendorClientsRepository, VendorLicense, VendorTrialRequest

### Community 199 - "Community 199"
Cohesion: 0.18
Nodes (10): BackupRun, DiskUsage, HEALTH_ALERT_KINDS, HEALTH_THRESHOLDS, HealthAlertKind, ReportRowSchema, ServerReport, ServiceStatus (+2 more)

### Community 200 - "Community 200"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 201 - "Community 201"
Cohesion: 0.15
Nodes (8): connectors, edges, graph, hall, nodes, now, options, square

### Community 202 - "Community 202"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 203 - "Community 203"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 204 - "Community 204"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 205 - "Community 205"
Cohesion: 0.29
Nodes (7): addTrial(), createAuthUser(), createVendorFixture(), createVendorStaff(), quote(), removeVendorFixture(), VendorFixture

### Community 206 - "Community 206"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 207 - "Community 207"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 208 - "Community 208"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 209 - "Community 209"
Cohesion: 0.25
Nodes (10): commit(), submit(), Calibration(), GeoreferencePanel(), meters, NumberField(), commit(), parseDecimal() (+2 more)

### Community 210 - "Community 210"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 211 - "Community 211"
Cohesion: 0.29
Nodes (8): copy(), alertText(), date, sentence(), SERVICE_STATES, serviceStateText(), text(), HealthAlert

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (5): LABEL_FONT, LATIN, LATIN_EXT, LATIN, LATIN_EXT

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 215 - "Community 215"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 216 - "Community 216"
Cohesion: 0.27
Nodes (8): createLocationTypesRepository(), FieldRow, mapFieldRow(), mapLocationTypeRow(), toFieldRow(), TypeRow, field, FieldDefinitionIdSchema

### Community 217 - "Community 217"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 218 - "Community 218"
Cohesion: 0.27
Nodes (7): PictogramKey, TemplateCategory, TemplateFacilityType, LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 219 - "Community 219"
Cohesion: 0.20
Nodes (7): { chromium }, EMBLEMS, font, LOGOS, out, require, root

### Community 220 - "Community 220"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 221 - "Community 221"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 222 - "Community 222"
Cohesion: 0.22
Nodes (9): ADMIN_URL, FUNCTIONS_URL, PGDATABASE, PGHOST, PGPASSWORD, PGSSLMODE, PGSSLROOTCERT, PGUSER (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.33
Nodes (5): ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 224 - "Community 224"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 225 - "Community 225"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 226 - "Community 226"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 227 - "Community 227"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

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
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 242 - "Community 242"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 243 - "Community 243"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 245 - "Community 245"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 246 - "Community 246"
Cohesion: 0.47
Nodes (4): Providers(), NON_RETRYABLE, queryClient, Toaster()

### Community 247 - "Community 247"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 248 - "Community 248"
Cohesion: 0.53
Nodes (4): createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial()

### Community 249 - "Community 249"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

### Community 250 - "Community 250"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 251 - "Community 251"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 254 - "Community 254"
Cohesion: 0.33
Nodes (4): c, h, k, r

### Community 255 - "Community 255"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 256 - "Community 256"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 258 - "Community 258"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 259 - "Community 259"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 260 - "Community 260"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 262 - "Community 262"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

### Community 264 - "Community 264"
Cohesion: 0.67
Nodes (3): Stat(), Summary(), VendorSummary

## Knowledge Gaps
- **9 isolated node(s):** `RFC-6238`, `RFC-7946`, `TARGETS`, `RFC-4180`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3026 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **81 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 57` to `Community 96`, `Community 97`, `Community 0`, `Community 5`, `Community 9`, `Community 234`, `Community 14`, `Community 112`, `Community 50`, `Community 61`, `Community 53`, `Community 88`, `Community 56`, `Community 91`, `Community 152`, `Community 30`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-7946`, `TARGETS` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.04211144125307215 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 3`, `Community 4`, `Community 6`, `Community 7`, `Community 9`, `Community 13`, `Community 14`, `Community 147`, `Community 20`, `Community 148`, `Community 25`, `Community 29`, `Community 158`, `Community 31`, `Community 33`, `Community 35`, `Community 164`, `Community 40`, `Community 174`, `Community 48`, `Community 49`, `Community 50`, `Community 179`, `Community 53`, `Community 56`, `Community 57`, `Community 61`, `Community 75`, `Community 80`, `Community 209`, `Community 97`, `Community 229`, `Community 101`, `Community 108`, `Community 112`, `Community 127`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.026047274778239246 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 22` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 130`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 147`, `Community 20`, `Community 21`, `Community 25`, `Community 27`, `Community 156`, `Community 157`, `Community 29`, `Community 28`, `Community 32`, `Community 159`, `Community 35`, `Community 39`, `Community 41`, `Community 44`, `Community 45`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 53`, `Community 56`, `Community 184`, `Community 187`, `Community 61`, `Community 74`, `Community 77`, `Community 79`, `Community 81`, `Community 82`, `Community 86`, `Community 216`, `Community 94`, `Community 101`, `Community 105`, `Community 107`, `Community 111`, `Community 112`, `Community 116`, `Community 120`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.026335174953959484 - nodes in this community are weakly interconnected._