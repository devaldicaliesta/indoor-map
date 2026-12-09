# Graph Report - indoor-map  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10685 nodes · 34992 edges · 358 communities (274 shown, 84 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 527 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c584c579`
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
- Community 291
- Community 292
- Community 293
- Community 294
- Community 295
- Community 296
- Community 297
- Community 300
- Community 316

## God Nodes (most connected - your core abstractions)
1. `Button()` - 386 edges
2. `VenueId` - 285 edges
3. `Input()` - 157 edges
4. `cn()` - 155 edges
5. `test` - 142 edges
6. `createRepositories()` - 126 edges
7. `FormNotice()` - 125 edges
8. `toDataError()` - 122 edges
9. `DialogHeader()` - 116 edges
10. `DialogTitle()` - 116 edges

## Surprising Connections (you probably didn't know these)
- `FloorTarget` --references--> `BuildingId`  [EXTRACTED]
  apps/admin/src/features/venues/floors/queries.ts → packages/domain/src/ids.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `EventSave` --references--> `EventInput`  [EXTRACTED]
  apps/admin/src/features/events/queries.ts → packages/domain/src/event.ts
- `DemoRouteOptions` --references--> `Snapshot`  [EXTRACTED]
  apps/landing/src/demo/use-demo-route.ts → packages/domain/src/snapshot.ts
- `OriginPointDraft` --references--> `Position`  [EXTRACTED]
  apps/admin/src/features/origin-points/queries.ts → packages/domain/src/geometry.ts

## Import Cycles
- None detected.

## Communities (358 total, 84 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.02
Nodes (196): useVenueTimezone(), CompletenessSection(), Dashboard(), Figure(), LocationsSection(), number, OperationsSection(), PublicationSection() (+188 more)

### Community 1 - "Community 1"
Cohesion: 0.02
Nodes (156): closureTargetAt(), MapLabel, FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), DEFAULT_FILL (+148 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (157): ColorField(), isColorValue(), Field(), useVenueSelection, venuesKey, AccessGroupDialog(), submit(), DeleteAccessGroupDialog() (+149 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (140): createAuthRepository(), signOut(), Tables, TablesUpdate, CODE_RULES, CodeRule, DataError, DEFAULT_MESSAGES (+132 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (39): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+31 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (111): createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+103 more)

### Community 6 - "Community 6"
Cohesion: 0.03
Nodes (150): GRACE_READ_ONLY_HINT, useCan(), useLicenseReadOnly(), useCurrentProfile(), BrandGallery(), COLUMNS, DataTableGallery(), date (+142 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (143): ContrastTable(), count, KINDS, PreviewTable(), toChange(), BackupHistory(), App(), Gate (+135 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (107): EditorTourButton(), EntranceField(), EntranceLayer(), EntranceState, IDLE, useEntranceStore, EntrancesPanel(), suggest() (+99 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (89): AccountMenu(), AppLayout(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody(), ModuleItem(), NavItem() (+81 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (95): ClosurePlaces, ConnectorDialogState, useConnectorDialog, FormPlace, ConnectorDetails(), ConnectorPanel(), DIRECTION_LABELS, stopNames() (+87 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (45): ACCOUNTS, env, envFile, createHostedTrial(), endHostedTrial(), HostedTrialUser, removeHostedTrial(), currentLicenseId() (+37 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (100): others, TimezoneSelect(), VenuePicker(), AccessGroupSelect(), useAccessGroups(), AREA_KINDS, targetKey(), TargetPicker() (+92 more)

### Community 13 - "Community 13"
Cohesion: 0.03
Nodes (47): VenueSelection, AnalyticsQueue, DataClient, DataClientConfig, AliasesRepository, AnalyticsConfig, AnalyticsRepository, DISABLED (+39 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (68): seedPublishHistory(), envFile, VENUES, CONTEXT, VENUES, ADDRESS, Collection, VENUES (+60 more)

### Community 15 - "Community 15"
Cohesion: 0.04
Nodes (100): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+92 more)

### Community 16 - "Community 16"
Cohesion: 0.03
Nodes (74): Json, CategoriesRepository, mapCategoryRow(), BulkEditRow, createLocationBulkEditsRepository(), get(), LocationBulkEditsRepository, mapBulkEditRow() (+66 more)

### Community 17 - "Community 17"
Cohesion: 0.03
Nodes (68): FormState, DataErrorKind, Page, PageQuery, ActorRow, asRecord(), AuditRepository, AuditRow (+60 more)

### Community 18 - "Community 18"
Cohesion: 0.03
Nodes (80): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+72 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (76): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, aliasesKey(), PROBLEM_MESSAGES, useAliasDraft() (+68 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (79): EntityIcon(), ListRow(), FacilityDetail(), Missing(), UnitDetail(), FieldValue(), LocationProfile(), Places() (+71 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (78): PanelMessage(), ROUTE_TOURS, ROUTES_WITHOUT_TOUR, useVisitorTour(), VisitorShell(), useRestrictedGraphs(), knownClosures(), CLOSURE_REFRESH_MS (+70 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (81): submit(), EdgeHours, SnapshotConnectorKind, SnapshotPosition, ARC_ACCESSIBLE, ARC_CONNECTOR, ArcDraft, ConnectorArcs (+73 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (80): Applicant, DEV_KEY, newDb(), signedLicense(), signIn(), DEV_KEY, newDb(), paidLicense() (+72 more)

### Community 24 - "Community 24"
Cohesion: 0.04
Nodes (19): VisitorPage, createVariedVenues(), specs(), shot(), visitorSearch(), shot(), visitorLabel(), TILE_PNG (+11 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (70): Choice(), fileSlug(), saveBlob(), Format, printDate, PrintExport(), exportMap(), download() (+62 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (58): EntranceFeature, Geometry, dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, COORDINATE_DECIMALS (+50 more)

### Community 27 - "Community 27"
Cohesion: 0.04
Nodes (47): haversineM(), SnapshotConnector, SnapshotGraph, aStar(), MinHeap, buildGraph(), RouteResult, gridGraph() (+39 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (54): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), Editor(), footprintCenter(), useActivePlan(), useStepFloor() (+46 more)

### Community 29 - "Community 29"
Cohesion: 0.04
Nodes (71): devDependencies, @biomejs/biome@catalog:, @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/node@catalog:, @types/react-dom@catalog:, typescript@catalog: (+63 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (61): COLUMNS, dateFormat, FILTERS, FloorPlanHistory(), columns, dateTime, LicenseHistory(), SOURCE_LABELS (+53 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (60): BrandingFormErrors, BrandingFormValues, ColorNote, MESSAGES, ratio, DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES (+52 more)

### Community 32 - "Community 32"
Cohesion: 0.04
Nodes (54): ClosureDialogState, interceptCanvasClick(), ClosureMenu, CONTROL_LABELS, EditorCanvas(), FALLBACK_CENTER, PlanBackground, toCollection() (+46 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (43): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+35 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (56): licenseFileName(), HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice() (+48 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (62): InsertedVenue, OpeningHours, SnapshotBasemap, SnapshotBuilding, SnapshotFeatureKind, SnapshotField, SnapshotGeometry, SnapshotLocationStatus (+54 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (54): GraphLayer(), graphSnapFeatures(), graphViews(), neighbourPositions(), NO_STATUS, createGraphInteractions(), onMove(), onUp() (+46 more)

### Community 37 - "Community 37"
Cohesion: 0.05
Nodes (47): base, snapshot, facility, index, snapshot, at(), gzipBytes(), largeVenue() (+39 more)

### Community 38 - "Community 38"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 39 - "Community 39"
Cohesion: 0.04
Nodes (41): public.installation, public.licenses, app.license_active(), public.license_install(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick() (+33 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (37): RFC-6238, Fixtures, LoginPage, InvitedUser, inviteUser(), Mail, MailpitDetail, MailpitSummary (+29 more)

### Community 41 - "Community 41"
Cohesion: 0.04
Nodes (37): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+29 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (47): instructionTemplatesKey(), InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), FILTERS, InstructionsForm() (+39 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (50): resize(), FloorPlanVersion, FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference() (+42 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (56): FeatureFieldset(), FormProblem(), fromQuotaDraft(), toQuotaDraft(), LicenseKeyForm(), stringList(), toLicenseKey(), addDays() (+48 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (48): newLicenseId(), LicenseRejection, onPremTrialIssueRequest(), trialApprovalDaysProblem(), InviteInput, inviteScope(), Role, ROLES (+40 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (36): TestRouteState, useRestrictedOnly(), nearestTarget(), RouteFailure, routeFailure(), routeFloors(), stepTexts(), targetOfPlace() (+28 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (46): BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap(), FULL_TOP_GAP_PX (+38 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (28): appServers, args, CI, projectArgs, base(), playlist(), PNG, setUp() (+20 more)

### Community 49 - "Community 49"
Cohesion: 0.04
Nodes (40): createAnalyticsRepository(), createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock (+32 more)

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (33): AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine(), mapRow() (+25 more)

### Community 51 - "Community 51"
Cohesion: 0.05
Nodes (54): dependencies, fflate@^0.8.3, @indoor/domain@workspace:*, @indoor/ui@workspace:*, react@catalog:, react-dom@catalog:, react-router@catalog:, @tanstack/react-query@catalog: (+46 more)

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (53): @indoor/data@workspace:*, @indoor/routing@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, @indoor/routing@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog: (+45 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (40): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.check_webhook_input(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location() (+32 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (37): hosting.vendor_actions, app.license_reminders(), app.license_reminders_sent, public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations (+29 more)

### Community 55 - "Community 55"
Cohesion: 0.05
Nodes (23): SheetSnap, targetOfPick(), useExploreMap(), createExploreStore(), ExploreList, ExploreState, FocusMode, INITIAL (+15 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (44): candidatesFor(), DirectoryFilterOptions, DirectoryGroup, directoryGroups(), directoryLetter(), directoryLocations(), matchesPlace(), NO_DIRECTORY_FILTER (+36 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (49): applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, snapshotGraphPath(), splitSnapshot(), hasBlockingFindings(), venueToday() (+41 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (38): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+30 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 60 - "Community 60"
Cohesion: 0.06
Nodes (37): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+29 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (43): floorLabel(), impactText(), offsetMs(), targetLabel(), places, zoneParts(), useVenueFloors(), DeviceControls() (+35 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (45): fromVenueInput(), submit(), commit(), EventCard(), pick(), scheduleText(), emptyInput(), EventDialog() (+37 more)

### Community 63 - "Community 63"
Cohesion: 0.12
Nodes (43): attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets(), nearestOnGraph() (+35 more)

### Community 64 - "Community 64"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (40): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+32 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (45): hasOpeningHours(), INFO_POINT_ZOOM, infoPointSnapshot(), Graph, mergeById(), restrictedTo(), splitRestricted(), usedNodes() (+37 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (20): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+12 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (40): endPlace(), endTarget(), featureAt(), SharedState, sharedState(), facility, index, none (+32 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (32): vault.create_secret(), vault.decrypted_secrets, vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_for_sending() (+24 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (42): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED, NO_STOPS (+34 more)

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (43): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+35 more)

### Community 72 - "Community 72"
Cohesion: 0.10
Nodes (40): Can(), useRole(), inVenueTime(), OUTDOOR, FILTERS, IMAGE_PROBLEMS, MediaLibrary(), MediaThumb() (+32 more)

### Community 73 - "Community 73"
Cohesion: 0.05
Nodes (45): @types/react@catalog:, @types/react, @types/react@catalog:, @types/react@catalog:, @types/react@catalog:, dependencies, class-variance-authority@catalog:, clsx@catalog: (+37 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (32): InfoPointShell(), Brand(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY, MOBILE_HEADER_PX, LanguagePicker() (+24 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (43): @biomejs/biome, @types/node, typescript, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, devDependencies, @biomejs/biome@catalog: (+35 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (18): ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent, AuthRepository, EMAIL_UNAVAILABLE_PREFIXES (+10 more)

### Community 77 - "Community 77"
Cohesion: 0.05
Nodes (43): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+35 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (36): OUTCOMES, pending, postVerify(), RequestResult, requestTrial(), VerifyResult, visitorUrl, en (+28 more)

### Community 79 - "Community 79"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (36): TRIAL_MIN_DAYS, checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest, OnPremTrialStatus (+28 more)

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (37): PREVIEW_READY, PreviewSnapshotMessage, BuildingSchema, FeatureSchema, FloorSchema, GraphSchema, hexColor, HoursSchema (+29 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (35): DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, HoursInputs(), change(), Toggle(), changeEdge(), checkEdgeHours() (+27 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (25): app.enforce_publish_per_day(), app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota (+17 more)

### Community 84 - "Community 84"
Cohesion: 0.12
Nodes (31): data, NONE, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents() (+23 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (31): PrivacyNotice(), PrivacyToggle(), ANALYTICS_FLUSH_MS, ANALYTICS_FLUSH_SIZE, choice, choosePrivacy(), listeners, PrivacyChoice (+23 more)

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (21): BlockEntry, createVendorClientsRepository(), createVendorRepository(), isStatus(), createVendorLicenseKeysRepository(), KeyRow, VendorLicenseKeysRepository, LifecycleRun (+13 more)

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (26): public.system_settings, public.public_visitor_url(), app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.has_verified_totp(), app.mfa_recovery_codes, app.mfa_required_roles(), app.user_role() (+18 more)

### Community 89 - "Community 89"
Cohesion: 0.11
Nodes (32): colorNotes(), livePreview(), empty, toBrandingFormValues(), validateBranding(), BrandingPreview(), CHIPS, Mark() (+24 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (20): AdminTour, LABELS, seenKey, useTourStore(), ANALYTICS_TOUR, CLOSURES_TOUR, DASHBOARD_TOUR, EVENTS_TOUR (+12 more)

### Community 91 - "Community 91"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 92 - "Community 92"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (30): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+22 more)

### Community 94 - "Community 94"
Cohesion: 0.08
Nodes (32): CrowdPerson, ACCESSORIES, Accessory, BAGS, BOTTOM, BOTTOM_STYLES, BottomStyle, CrowdFacing (+24 more)

### Community 95 - "Community 95"
Cohesion: 0.16
Nodes (24): currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), mergeParallelEdges(), addEntrance(), applyEntrances(), linkEntrance() (+16 more)

### Community 96 - "Community 96"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (18): app.log_event(), audit_events_occurred_idx, public.audit_events, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, public.search_audit_events() (+10 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (34): @indoor/map-core@workspace:*, lucide-react@catalog:, @indoor/map-core, lucide-react, dependencies, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:* (+26 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (23): PublishedVenue, TestVenue, globalSetup(), Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, capture() (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.09
Nodes (27): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+19 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (24): collection(), ExportFeature, ExportFeatureCollection, ExportGeometry, GEOJSON_EXPORT_FORMAT, GEOJSON_EXPORT_VERSION, graphFeatures(), locationFeatures() (+16 more)

### Community 103 - "Community 103"
Cohesion: 0.18
Nodes (25): isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings(), writeLevels() (+17 more)

### Community 104 - "Community 104"
Cohesion: 0.15
Nodes (28): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+20 more)

### Community 105 - "Community 105"
Cohesion: 0.12
Nodes (26): submit(), toggle(), grantableModules(), hasModulePermission(), MODULE_ROLES, modulesBeyondRole(), normalizeModulePermissions(), PermissionHolder (+18 more)

### Community 106 - "Community 106"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 107 - "Community 107"
Cohesion: 0.12
Nodes (25): crowdAreas(), useCrowdMap(), Crowd, CrowdArea, CrowdGraph, personFacing(), personFrame(), CROWD_PIXEL_RATIO (+17 more)

### Community 108 - "Community 108"
Cohesion: 0.11
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (24): LibraryModel, MODEL_LIBRARY, parseModelRef(), three@catalog:, createModelsLayer(), rebuild(), report(), placeModels() (+16 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (21): public.info_points, app.enforce_quota(), app.quota_limit(), buildings_quota, floors_quota, info_points_quota, venues_quota, public.user_invite_check() (+13 more)

### Community 111 - "Community 111"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 112 - "Community 112"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 113 - "Community 113"
Cohesion: 0.07
Nodes (30): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED (+22 more)

### Community 114 - "Community 114"
Cohesion: 0.12
Nodes (25): cert_json(), clean(), disk_json(), disks_json(), services_json(), health-report.sh script, ask(), ask_secret() (+17 more)

### Community 115 - "Community 115"
Cohesion: 0.08
Nodes (18): public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock(), public.acquire_edit_lock(), public.publish_abort(), public.take_over_edit_lock() (+10 more)

### Community 116 - "Community 116"
Cohesion: 0.08
Nodes (25): connector(), connectors, edge(), edges, escalatorDown, escalatorUp, gtColumns, gtDoor (+17 more)

### Community 117 - "Community 117"
Cohesion: 0.09
Nodes (18): public.publications, publications_one_active, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit(), locations_venue_name_idx (+10 more)

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 119 - "Community 119"
Cohesion: 0.18
Nodes (20): VenueSpec, airportStation, campus, custom, factoryWarehouse, hospital, hours, office (+12 more)

### Community 120 - "Community 120"
Cohesion: 0.09
Nodes (18): createSnapshotsRepository(), privateFile(), privateLatest(), PRIVATE_NO_ACCESS, PRIVATE_VENUE, SERVICE_INACTIVE, TRIAL_ENDED, newDb() (+10 more)

### Community 121 - "Community 121"
Cohesion: 0.16
Nodes (24): ApiKeysPanel(), deliveriesKey, keysKey, root, useApiKeys(), useCreateApiKey(), useCreateWebhook(), useInvalidate() (+16 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (22): BASEMAP_MESSAGES, orNull(), SystemFormErrors, SystemFormValues, SystemTextField, base, toPatch(), URL_MESSAGES (+14 more)

### Community 123 - "Community 123"
Cohesion: 0.08
Nodes (27): dependencies, @indoor/domain@workspace:*, @supabase/supabase-js@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+19 more)

### Community 124 - "Community 124"
Cohesion: 0.09
Nodes (23): FACILITY_TYPE_NAME_MAX, FacilityIconFileCheck, FacilityIconFileProblem, FacilityIconFormat, FacilityTypeNameProblem, ICON_EXTENSION, ICON_MIME, ENTRIES (+15 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (23): app.hook_password_verification_attempt(), app.hook_password_verification_attempt(), access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module (+15 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (7): ConversionError, _extents(), inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest

### Community 127 - "Community 127"
Cohesion: 0.24
Nodes (18): axis_walls(), close_doors(), Deadline, decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls() (+10 more)

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (25): ANALYTICS_DEVICES, ANALYTICS_ORIGIN_KINDS, ANALYTICS_QUERY_MAX, ANALYTICS_RETENTION_DAYS, ANALYTICS_SOURCES, ANALYTICS_TARGET_KINDS, AnalyticsContext, analyticsDays() (+17 more)

### Community 129 - "Community 129"
Cohesion: 0.14
Nodes (22): COMMON_WORDS, contextWords(), isTrivialSequence(), LEET, letterCore(), letters(), NewPasswordProblem, PasswordContext (+14 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (24): addYear(), EVENT_KINDS, EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES (+16 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (26): areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GeometryIssueCode, GeometryValidationOptions (+18 more)

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (21): ensureStyle(), findTourTarget(), reducedMotion(), runTour(), TourEnd, TourHandle, TourLabels, trapFocus() (+13 more)

### Community 133 - "Community 133"
Cohesion: 0.12
Nodes (21): changeKind(), CONNECTOR_KIND_LABELS, CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName(), formFloorIds(), initialForm(), levelOf() (+13 more)

### Community 134 - "Community 134"
Cohesion: 0.14
Nodes (18): useDebouncedValue(), SEARCH_DEBOUNCE_MS, SEARCH_RESULTS_ID, keyOf(), readDeviceToken(), saveDeviceToken(), OnScreenKeyboard(), ROWS (+10 more)

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (20): LineStringSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult(), SCAN_CONFIDENCE_LABELS (+12 more)

### Community 136 - "Community 136"
Cohesion: 0.11
Nodes (17): areaM2(), polygonAreaM2(), ringAreaM2(), LinearRingSchema, LineString, MultiPolygon, MultiPolygonSchema, PointSchema (+9 more)

### Community 137 - "Community 137"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 138 - "Community 138"
Cohesion: 0.19
Nodes (23): roomGeometry(), Box, boxesOverlap(), boxOf(), clipConvex(), cross(), dot(), findEar() (+15 more)

### Community 139 - "Community 139"
Cohesion: 0.18
Nodes (25): SnapshotNodeRole, areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd(), CrowdOptions (+17 more)

### Community 140 - "Community 140"
Cohesion: 0.17
Nodes (22): at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures(), FloorGraph, floorGraph(), floorName() (+14 more)

### Community 141 - "Community 141"
Cohesion: 0.15
Nodes (17): graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot(), useSnapshot(), Prefetch, PrefetchHolder (+9 more)

### Community 142 - "Community 142"
Cohesion: 0.12
Nodes (16): createFacilityTypesRepository(), inUseError(), removeFile(), saveError(), facilityTypeInUseMessage(), FacilityTypeRow, FacilityTypesRepository, isUpload() (+8 more)

### Community 143 - "Community 143"
Cohesion: 0.08
Nodes (24): dependencies, zod@catalog:, vitest@catalog:, exports, ./export, ./fixtures/*, ./license, ./license-issue (+16 more)

### Community 144 - "Community 144"
Cohesion: 0.13
Nodes (18): ACCESSIBLE_WALK_SPEED_MPS, CONNECTOR_SECONDS, connectorSeconds(), DurationOptions, routeMinutes(), routeSeconds(), WALK_SPEED_MPS, RouteLeg (+10 more)

### Community 145 - "Community 145"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 146 - "Community 146"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 147 - "Community 147"
Cohesion: 0.18
Nodes (20): BasemapUrlProblem, checkBasemapTileUrl(), escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf() (+12 more)

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (20): copy(), Certificate(), Disks(), LastBackup(), Row(), Services(), alertText(), date (+12 more)

### Community 149 - "Community 149"
Cohesion: 0.12
Nodes (5): main(), supabase_access_check(), call(), check(), AccessCheckTest

### Community 150 - "Community 150"
Cohesion: 0.18
Nodes (19): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), fetch_images(), health_check() (+11 more)

### Community 151 - "Community 151"
Cohesion: 0.10
Nodes (22): @types/geojson@catalog:, @types/geojson, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/three@catalog:, typescript@catalog:, vitest@catalog: (+14 more)

### Community 152 - "Community 152"
Cohesion: 0.12
Nodes (17): applyGraphPatch(), apply(), BASE, degree(), draw(), edgeList(), EMPTY, expectValid() (+9 more)

### Community 153 - "Community 153"
Cohesion: 0.25
Nodes (18): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+10 more)

### Community 154 - "Community 154"
Cohesion: 0.21
Nodes (16): home(), LanguageSwitch(), MobileMenu(), privacyPage(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES (+8 more)

### Community 155 - "Community 155"
Cohesion: 0.23
Nodes (18): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), stepTexts(), targetName() (+10 more)

### Community 156 - "Community 156"
Cohesion: 0.13
Nodes (20): expected(), expected(), newDb(), NO_FILTERS, signIn(), CategoryKey, createLargeVenue(), Db (+12 more)

### Community 157 - "Community 157"
Cohesion: 0.13
Nodes (14): createFloorPlansRepository(), put(), venueOf(), FloorPlanRow, FloorPlansRepository, FloorPlanUpload, isCorners(), mapFloorPlanRow() (+6 more)

### Community 158 - "Community 158"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, can(), ACCESS_SUBJECTS (+10 more)

### Community 159 - "Community 159"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (19): Dashboard(), number, Range, RANGES, Ranked(), save(), SECTIONS, shiftDay() (+11 more)

### Community 161 - "Community 161"
Cohesion: 0.15
Nodes (18): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 163 - "Community 163"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 164 - "Community 164"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 165 - "Community 165"
Cohesion: 0.14
Nodes (13): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+5 more)

### Community 166 - "Community 166"
Cohesion: 0.18
Nodes (16): [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label(), licenseOf(), Notice, NOTICES_FILE (+8 more)

### Community 167 - "Community 167"
Cohesion: 0.18
Nodes (18): ActionLimits(), CHECKIN_RESULTS, CheckInButton(), date, dateTime, LicenseContent(), LicensePage(), OpenSourceNotice() (+10 more)

### Community 168 - "Community 168"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 169 - "Community 169"
Cohesion: 0.19
Nodes (17): archive_package(), assemble_package(), assert_image_key(), build_images(), check_package(), collect_licenses(), copy_from_image(), export_source() (+9 more)

### Community 170 - "Community 170"
Cohesion: 0.18
Nodes (8): contrastOn(), enableAutoTours(), luminance(), resetTourProgress(), TourPopover, tourProgress(), openVenue(), PHONE_EN

### Community 171 - "Community 171"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 172 - "Community 172"
Cohesion: 0.22
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 173 - "Community 173"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 174 - "Community 174"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 175 - "Community 175"
Cohesion: 0.16
Nodes (14): AUDIT_ACTIONS, AUDIT_EXPORT_LIMIT, AUDIT_LOG_LIMIT, AUDIT_MODULES, AuditAction, AuditActionSchema, AuditChange, auditChanges() (+6 more)

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (14): BackupRun, daysUntil(), diskPercent(), DiskUsage, HEALTH_ALERT_KINDS, HEALTH_THRESHOLDS, HealthAlert, HealthAlertKind (+6 more)

### Community 177 - "Community 177"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 178 - "Community 178"
Cohesion: 0.26
Nodes (14): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+6 more)

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 180 - "Community 180"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 181 - "Community 181"
Cohesion: 0.12
Nodes (3): LicenseRepository, LicenseLimits, QuotaUsage

### Community 182 - "Community 182"
Cohesion: 0.19
Nodes (12): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+4 more)

### Community 183 - "Community 183"
Cohesion: 0.16
Nodes (14): checkGlb(), checkModelPlacement(), GLB_MIME, GLB_PROBLEM_MESSAGES, GlbProblem, inRange(), latin1(), MAX_GLB_BYTES (+6 more)

### Community 184 - "Community 184"
Cohesion: 0.18
Nodes (12): ENTRANCES, FeatureParts, featureTarget(), infoPointTarget(), LocationParts, locationTarget(), originPointTarget(), placeTarget() (+4 more)

### Community 185 - "Community 185"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 186 - "Community 186"
Cohesion: 0.13
Nodes (15): @indoor/domain, dependencies, @indoor/domain@workspace:*, vitest@catalog:, exports, vitest, license, name (+7 more)

### Community 187 - "Community 187"
Cohesion: 0.27
Nodes (12): infoPointsKey(), useRemoveInfoPoint(), useSaveInfoPoint(), OriginPointDraft, originPointsKey(), SnapError, toChanges(), useOriginPoints() (+4 more)

### Community 188 - "Community 188"
Cohesion: 0.15
Nodes (6): rootElement, router, NON_RETRYABLE, queryClient, rootElement, router

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 191 - "Community 191"
Cohesion: 0.20
Nodes (10): ExportRequest, ExportResult, ImdfAddressDraft, ImdfAddressProblem, IMDF_VERSION, ImdfAddress, ImdfExport, ImdfExportInput (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.18
Nodes (13): API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS, AUDIT_TABLE_LABELS, auditTableLabel(), BULK_KINDS, describeDetails(), FAILURE_REASONS (+5 more)

### Community 193 - "Community 193"
Cohesion: 0.14
Nodes (13): image, restart, volumes, name, services, auth, volumes, caddy-config (+5 more)

### Community 194 - "Community 194"
Cohesion: 0.24
Nodes (8): createNotificationsRepository(), NotificationsRepository, isNotificationKind(), NOTIFICATION_KINDS, NotificationKind, NotificationPreferences, RECIPIENT_ROLES, withDefaultPreferences()

### Community 195 - "Community 195"
Cohesion: 0.29
Nodes (10): columnIndex(), columnName(), escapeXml(), firstSheetPath(), readXlsx(), texts(), unescapeXml(), writeXlsx() (+2 more)

### Community 196 - "Community 196"
Cohesion: 0.24
Nodes (8): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), seed, EULA_VERSION

### Community 197 - "Community 197"
Cohesion: 0.28
Nodes (9): AUDIT_CSV_HEADER, auditCsv(), base, describeAuditDetails(), RFC-4180, guessDelimiter(), neutralizeCsvFormula(), parseCsv() (+1 more)

### Community 198 - "Community 198"
Cohesion: 0.24
Nodes (12): auditCsvFilename(), auditFieldLabel(), describeAuditChange(), AuditLog(), exportCsv(), ChangeList(), COLUMNS, count (+4 more)

### Community 199 - "Community 199"
Cohesion: 0.35
Nodes (3): page, thirdPartyNotices(), UI_FONT_NOTICES

### Community 200 - "Community 200"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 201 - "Community 201"
Cohesion: 0.17
Nodes (13): environment, image, restart, ALLOWED_ORIGINS, APP_VERSION, JWT_SECRET, LICENSE_VENDOR_URL, SEND_EMAIL_HOOK_SECRET (+5 more)

### Community 202 - "Community 202"
Cohesion: 0.15
Nodes (13): ADMIN_DOMAIN, API_DOMAIN, PANDUARAH_ANON_KEY, PANDUARAH_API_URL, TLS_DIRECTIVE, VISITOR_DOMAIN, web, depends_on (+5 more)

### Community 203 - "Community 203"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 204 - "Community 204"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 205 - "Community 205"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 206 - "Community 206"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 207 - "Community 207"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 208 - "Community 208"
Cohesion: 0.27
Nodes (11): app.event_locations_before_insert(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at, events_venue_live_idx (+3 more)

### Community 209 - "Community 209"
Cohesion: 0.23
Nodes (10): A4, analyticsPdf(), fixed(), Line, lines(), pages(), ANALYTICS_KIND_LABELS, ANALYTICS_KINDS (+2 more)

### Community 210 - "Community 210"
Cohesion: 0.24
Nodes (9): RFC-9562, createImdfWriter(), IMDF_FEATURE_TYPES, ImdfFeature, ImdfFeatureType, ImdfGeometry, hex(), isUuid() (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 212 - "Community 212"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 213 - "Community 213"
Cohesion: 0.27
Nodes (8): createVenueDashboardRepository(), VenueDashboardRepository, count(), hasUnpublishedChanges(), parseVenueDashboard(), record(), text(), VenueDashboard

### Community 214 - "Community 214"
Cohesion: 0.18
Nodes (7): anonHeaders, gzip, options, QUERIES, TABLE_USERS, tablePage(), tables()

### Community 215 - "Community 215"
Cohesion: 0.24
Nodes (4): createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, TourSeenStore

### Community 216 - "Community 216"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 217 - "Community 217"
Cohesion: 0.24
Nodes (8): PictogramKey, TemplateCategory, TemplateFacilityType, TemplateLocationType, LIBRARY_SHAPES, LUCIDE_VERSION, LEGACY_SHAPES, PictogramPart

### Community 218 - "Community 218"
Cohesion: 0.24
Nodes (9): BASE, corridor, EMPTY, FEATURES, m(), near(), point(), unit() (+1 more)

### Community 219 - "Community 219"
Cohesion: 0.20
Nodes (7): MODULE_NAV, MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, ADMIN_MODULES

### Community 220 - "Community 220"
Cohesion: 0.20
Nodes (9): QUOTA_FIELDS, QuotaDraft, QuotaKey, REQUIRED, Draft, LIMIT_KINDS, LIMIT_LABELS, QUOTA_KINDS (+1 more)

### Community 221 - "Community 221"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 222 - "Community 222"
Cohesion: 0.20
Nodes (10): command, environment, image, profiles, restart, volumes, PGPORT, POSTGRES_DB (+2 more)

### Community 223 - "Community 223"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 224 - "Community 224"
Cohesion: 0.36
Nodes (9): ANALYTICS_BATCH_MAX, sanitizeAnalyticsEvents(), allow, clientAddress(), config(), corsHeaders, ingest(), json() (+1 more)

### Community 225 - "Community 225"
Cohesion: 0.36
Nodes (8): GRACE_DAYS, importTooLarge(), LicenseNotice, LimitKind, quotaBlockMessage(), QuotaKind, quotaReachedPrefix(), uploadTooLarge()

### Community 226 - "Community 226"
Cohesion: 0.20
Nodes (7): { chromium }, EMBLEMS, font, LOGOS, out, require, root

### Community 227 - "Community 227"
Cohesion: 0.38
Nodes (8): make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail(), _json()

### Community 228 - "Community 228"
Cohesion: 0.38
Nodes (9): app.backup_runs, app.health_alerts, app.health_backup_result(), app.health_conditions(), app.health_evaluate(), app.health_report(), app.server_health, backup_runs_finished_idx (+1 more)

### Community 229 - "Community 229"
Cohesion: 0.42
Nodes (8): Banner(), CheckinNotice(), date, LicenseNotice(), ValidityNotice(), useCheckinOverdueSince(), useLicenseValidUntil(), licenseNotice()

### Community 230 - "Community 230"
Cohesion: 0.39
Nodes (7): Summary(), VendorEmail(), date, HostedTrialEnded(), HostedTrialNotice(), hostedTrialDeleteAt(), daysRemaining()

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
Cohesion: 0.22
Nodes (5): ValidatedFeature, boundary, features, FixtureFeature, issues

### Community 236 - "Community 236"
Cohesion: 0.39
Nodes (6): submit(), checkVenueInput(), confirmsVenueDeletion(), formatLatLng(), parseLatLng(), VenueInputProblem

### Community 237 - "Community 237"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 238 - "Community 238"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 239 - "Community 239"
Cohesion: 0.25
Nodes (4): context, existing, header, type

### Community 240 - "Community 240"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 242 - "Community 242"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 243 - "Community 243"
Cohesion: 0.38
Nodes (4): Demo(), DemoBoundary, DemoMap, DEMO_URL

### Community 244 - "Community 244"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 245 - "Community 245"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 246 - "Community 246"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 247 - "Community 247"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 248 - "Community 248"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 250 - "Community 250"
Cohesion: 0.57
Nodes (7): healthcheck, healthcheck, interval, retries, test, timeout, healthcheck

### Community 251 - "Community 251"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 252 - "Community 252"
Cohesion: 0.33
Nodes (4): pdfText(), download(), evidence(), pdfText()

### Community 253 - "Community 253"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 254 - "Community 254"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 255 - "Community 255"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 256 - "Community 256"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 257 - "Community 257"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 258 - "Community 258"
Cohesion: 0.73
Nodes (5): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), importHeader()

### Community 259 - "Community 259"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 260 - "Community 260"
Cohesion: 0.40
Nodes (3): repoRoot, settled(), sheet()

### Community 261 - "Community 261"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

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
Cohesion: 0.33
Nodes (5): [command, ...args], env, result, root, supabase

### Community 267 - "Community 267"
Cohesion: 0.33
Nodes (4): c, h, k, r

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
Cohesion: 0.60
Nodes (4): loadCrowd(), seededRandom(), CROWD_FRAMES, uniqueLooks()

### Community 272 - "Community 272"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 273 - "Community 273"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 274 - "Community 274"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 275 - "Community 275"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **9 isolated node(s):** `RFC-7946`, `RFC-7946`, `TARGETS`, `RFC-4180`, `RFC-9562` (+4 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3042 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **84 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Community 2` to `Community 0`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 19`, `Community 148`, `Community 20`, `Community 21`, `Community 25`, `Community 154`, `Community 155`, `Community 28`, `Community 153`, `Community 30`, `Community 160`, `Community 32`, `Community 161`, `Community 167`, `Community 42`, `Community 44`, `Community 61`, `Community 62`, `Community 198`, `Community 72`, `Community 78`, `Community 82`, `Community 84`, `Community 85`, `Community 89`, `Community 243`, `Community 244`, `Community 121`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-7946`, `TARGETS` to the rest of the system?**
  _9 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02206389335784877 - nodes in this community are weakly interconnected._
- **Why does `react-i18next` connect `Community 20` to `Community 134`, `Community 9`, `Community 74`, `Community 12`, `Community 47`, `Community 15`, `Community 51`, `Community 84`, `Community 85`, `Community 21`, `Community 215`, `Community 29`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02391200382592061 - nodes in this community are weakly interconnected._
- **Why does `ExploreState` connect `Community 55` to `Community 134`, `Community 70`, `Community 13`, `Community 46`, `Community 47`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.05019457169597557 - nodes in this community are weakly interconnected._