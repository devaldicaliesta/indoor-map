# Graph Report - indoor-map  (2026-12-25)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 12303 nodes · 40330 edges · 390 communities (291 shown, 99 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 643 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05854e94`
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
- Community 293
- Community 294
- Community 295
- Community 296
- Community 297
- Community 298
- Community 299
- Community 302
- Community 303
- Community 304
- Community 305
- Community 306
- Community 307
- Community 308
- Community 309
- Community 310
- Community 311
- Community 312
- Community 313
- Community 314
- Community 315
- Community 316
- Community 317
- Community 318
- Community 321
- Community 339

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
- `PlacementSave` --references--> `PlacementInput`  [EXTRACTED]
  apps/admin/src/features/placements/queries.ts → packages/domain/src/placement.ts
- `Attempt` --references--> `DataClient`  [EXTRACTED]
  e2e/support/role-attempts.ts → packages/data/src/client.ts
- `Devices` --references--> `VenueId`  [EXTRACTED]
  tests/perf/specs/info-points.setup.ts → packages/domain/src/ids.ts
- `ClosureMarkData` --references--> `SnapshotPosition`  [EXTRACTED]
  apps/visitor/src/features/closures/closure-model.ts → packages/domain/src/snapshot.ts
- `submit()` --indirect_call--> `floorName()`  [INFERRED]
  apps/admin/src/features/origin-points/board-dialogs.tsx → tests/perf/src/large-venue.ts

## Import Cycles
- None detected.

## Communities (390 total, 99 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (190): Choice(), ColorField(), isColorValue(), Field(), saveBlob(), AccessGroupDialog(), DeleteAccessGroupDialog(), Open (+182 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (156): FormState, submit(), ACCOUNT_INACTIVE_MESSAGE, AUTH_EVENTS, authError(), AuthErrorCode, AuthErrorLike, AuthEvent (+148 more)

### Community 2 - "Community 2"
Cohesion: 0.02
Nodes (130): createRepositories(), CompositeTypes, Constants, Database, DatabaseWithoutInternals, DefaultSchema, Enums, TablesInsert (+122 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (53): FOOTPRINT, linkUnitsToPath(), test, TEST_CENTER, unitSquare(), AdminShell, EditorPage, EditorTool (+45 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (138): submit(), submit(), haversineM(), EdgeHours, RestrictedGraph, SnapshotFeature, SnapshotFloor, SnapshotGraph (+130 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (156): BrandGallery(), Section(), ContrastTable(), readToken(), SURFACES, TEXT_PAIRS, TOKENS, UiGalleryPage() (+148 more)

### Community 6 - "Community 6"
Cohesion: 0.02
Nodes (128): floors, gu, options, radiology, square, toilet, venueId, Draft (+120 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (131): COLUMNS, DataTableGallery(), date, DEMO_STATES, DemoState, FILTERS, FLOORS, NAMES (+123 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (132): change(), VenueEntrances(), PositionSchema, hasOpeningHours(), INFO_POINT_ZOOM, infoPointSnapshot(), isZoom(), LABEL_PLACEMENTS (+124 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (54): env, envFile, appServers, args, CI, projectArgs, freshInstallation(), withoutLastAdminGuard() (+46 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (112): useCan(), useCurrentProfile(), MODULE_TERMS, useModuleLabel(), HomeRedirect(), INSTALLATION_MODULES, ModulePage(), ModuleRoute() (+104 more)

### Community 11 - "Community 11"
Cohesion: 0.02
Nodes (70): retryDelay(), NON_RETRYABLE, queryClient, retryDelay(), shouldRetry(), AuthRepository, DataClient, CadConverterRepository (+62 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (123): CompletenessSection(), Dashboard(), Figure(), LocationsSection(), number, OperationsSection(), PublicationSection(), Section() (+115 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (103): currentProfileKey, useAuthSync(), RequireAuth(), data, initialAuthRedirectHash, initialAuthRedirectSearch, AuthLayout(), ForgotPasswordPage() (+95 more)

### Community 14 - "Community 14"
Cohesion: 0.02
Nodes (59): VenueSelection, DataClientConfig, AliasesRepository, AnalyticsConfig, AnalyticsRepository, createAnalyticsRepository(), DISABLED, FeaturesRepository (+51 more)

### Community 15 - "Community 15"
Cohesion: 0.03
Nodes (101): PlanBackground, FOCUS_MIN_ZOOM, focusFeature(), focusZoom(), geometryBounds(), prefersReducedMotion(), DEFAULT_OUTLINE, EDGE_WIDTH_M (+93 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (75): seedPublishHistory(), envFile, VENUES, InsertedVenue, SnapshotConnector, SnapshotNavEdge, SnapshotSource, CONTEXT (+67 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (100): all, buildings, floorFeatures(), floors, MapPreview(), showFloor(), MapPreviewPage(), start (+92 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (96): placementViewed, EventDetail(), EventList(), EventRow(), KindBadge(), LiveBadge(), LocationEvents(), Section() (+88 more)

### Community 19 - "Community 19"
Cohesion: 0.04
Nodes (89): embedded(), PanelMessage(), data, graphQuery(), loadSnapshot(), loadSnapshotWithGraph(), snapshotKey(), useRouteSnapshot() (+81 more)

### Community 20 - "Community 20"
Cohesion: 0.03
Nodes (80): base, snapshot, facility, index, snapshot, at(), gzipBytes(), largeVenue() (+72 more)

### Community 21 - "Community 21"
Cohesion: 0.03
Nodes (36): VisitorPage, fillIdpLogin(), idpMetadata(), removeSsoData(), SSO_DOMAIN, ssoSignIn(), createVariedVenues(), specs() (+28 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (74): AccountMenu(), AppLayout(), demo, DemoBadge(), NarrowScreenNotice(), subscribe(), FeatureItem(), ItemBody() (+66 more)

### Community 23 - "Community 23"
Cohesion: 0.04
Nodes (53): LoginPage, InvitedUser, inviteUser(), countMails(), Mail, MailpitDetail, MailpitSummary, search() (+45 more)

### Community 24 - "Community 24"
Cohesion: 0.04
Nodes (86): resetPlacementViews, setPlacementSink, tracker, PrivacyNotice(), PrivacyToggle(), createRouteRecorder(), RouteRecorderOptions, EDGES (+78 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (80): signedLicense(), paidLicense(), applyEntitlements(), enabledFeatures(), FEATURE_LABELS, PAID_FEATURES, canonicalize(), fromBase64() (+72 more)

### Community 26 - "Community 26"
Cohesion: 0.03
Nodes (59): public.profiles, app.guard_last_super_admin(), app.log_profile_changes(), profiles_guard_last_super_admin, profiles_log_changes, app.revoke_sessions_on_deactivate(), profiles_revoke_sessions_on_deactivate, app.can_access_floor() (+51 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (82): ClosureDialog(), ClosureForm(), NO_CLOSURES, useClosureDialog, fromVenueInput(), impactText(), offsetMs(), targetLabel() (+74 more)

### Community 28 - "Community 28"
Cohesion: 0.04
Nodes (69): app.check_edge_same_floor(), app.on_venue_created(), app.touch_updated_at(), app.user_role(), closures_venue_period_idx, display_settings_touch_updated_at, features_floor_idx, features_geom_idx (+61 more)

### Community 29 - "Community 29"
Cohesion: 0.05
Nodes (82): loadCrowd(), areaSpots(), arrive(), between(), blankPerson(), buildNets(), createCrowd(), Crowd (+74 more)

### Community 30 - "Community 30"
Cohesion: 0.03
Nodes (51): ContrastFailure, contrastFailures(), CheckResult, escapeHtml(), readJson(), readRepo(), renderSummary(), repoRoot (+43 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (76): MapFeatureProperties, MapLabel, DEFAULT_FILL, DEFAULT_HEIGHTS, MAP_BACKGROUND, OUTDOOR_SUBTYPE_FILL, POINT_COLOR, POINT_STYLE (+68 more)

### Community 32 - "Community 32"
Cohesion: 0.05
Nodes (63): ClosureDialogState, closureTargetAt(), interceptCanvasClick(), useConnectorDialog, useConnectors(), ClosureMenu, CONTROL_LABELS, EditorCanvas() (+55 more)

### Community 33 - "Community 33"
Cohesion: 0.04
Nodes (56): StepFocus, Geometry, COORDINATE_DECIMALS, createFeatureEditor(), onClick(), drawStyles(), EditableFeature, editableFlags() (+48 more)

### Community 34 - "Community 34"
Cohesion: 0.05
Nodes (65): RouteSources, InstructionErrors, previewInstruction(), SAMPLE, SAMPLE_FLOOR, validateInstruction(), distanceM(), DEFAULT_INSTRUCTION_TEMPLATES (+57 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (62): vault.decrypted_secrets, app.hook_password_verification_attempt(), public.smtp_password_for_sending(), public.delete_connector(), public.public_visitor_url(), app.hook_password_verification_attempt(), app.request_account_notice(), app.server_settings (+54 more)

### Community 36 - "Community 36"
Cohesion: 0.03
Nodes (79): @indoor/third-party-notices@workspace:*, tailwindcss@catalog:, @tailwindcss/vite@catalog:, @types/react-dom@catalog:, @vitejs/plugin-react@catalog:, @indoor/third-party-notices, tailwindcss, @tailwindcss/vite (+71 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (49): app.check_unit_single_location(), app.release_units_on_permanent_close(), location_units_single_location, locations_release_units, public.categories, public.facility_types, public.features, public.field_definitions (+41 more)

### Community 38 - "Community 38"
Cohesion: 0.05
Nodes (47): MODULE_TOURS, PAGE_TOURS, ROUTES_WITHOUT_TOUR, allTours, sources, AdminTour, LABELS, seenKey (+39 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (64): exportMap(), download(), boardsPdf(), floorFeatures(), KIND_LABELS_EN, languageOf(), locationStickerUrl(), mainLocations() (+56 more)

### Community 40 - "Community 40"
Cohesion: 0.05
Nodes (51): capitalize(), closureText(), connectorNames(), FailedPlan, FailureContext, FailureText, failureText(), floorGap() (+43 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (65): FeatureFieldset(), FormProblem(), fromQuotaDraft(), QUOTA_FIELDS, QuotaDraft, QuotaFieldset(), QuotaKey, REQUIRED (+57 more)

### Community 42 - "Community 42"
Cohesion: 0.04
Nodes (42): public.installation, public.licenses, app.license_active(), public.license_status(), app.clock_rolled_back(), app.license_active(), app.license_tick(), public.license_checkin_claim() (+34 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (54): HOSTED_TRIAL_DAYS, content(), dateText(), dateTimeText(), NoticeDetails, NoticeEmail, renderAccountNotice(), sentence() (+46 more)

### Community 44 - "Community 44"
Cohesion: 0.05
Nodes (54): BPM, Copy, COPY, EN, ID, SCENES, assets, drawScene() (+46 more)

### Community 45 - "Community 45"
Cohesion: 0.06
Nodes (43): public.publications, public.system_settings, public.venues, public.publish_abort(), public.publish_begin(), public.publish_commit(), public.publish_begin(), public.publish_commit() (+35 more)

### Community 46 - "Community 46"
Cohesion: 0.11
Nodes (52): others, TimezoneSelect(), VenuePicker(), AnalyticsOverview(), CrowdHours(), shade(), slot(), ClosurePlaces (+44 more)

### Community 47 - "Community 47"
Cohesion: 0.04
Nodes (40): Page, PageQuery, AuditRepository, ClosurePageFilters, ClosuresRepository, blank(), createEventsRepository(), get() (+32 more)

### Community 48 - "Community 48"
Cohesion: 0.06
Nodes (31): globalSetup(), capture(), shot(), createDataClient(), createFullVenue(), Db, hoursRows(), insert() (+23 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (51): licenseFileName(), newLicenseId(), onPremTrialIssueRequest(), trialApprovalDaysProblem(), AddInput, addProvider(), audit(), gotrueFailure() (+43 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (49): createGraphInteractions(), onMove(), onUp(), preview(), snapped(), GraphInteractionOptions, GraphNodeDrag, ARROW_IMAGE_ID (+41 more)

### Community 51 - "Community 51"
Cohesion: 0.11
Nodes (50): EntityIcon(), ListRow(), placementClicked, FacilityDetail(), Missing(), UnitDetail(), formatDate(), LocationStatus() (+42 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (50): candidatesFor(), useNearestRequest(), NearestList, english(), locationDescription(), DirectoryFilter, DirectoryFilterOptions, directoryFilterOptions() (+42 more)

### Community 53 - "Community 53"
Cohesion: 0.04
Nodes (37): BlockEntry, createVendorClientsRepository(), functionError(), Functions, LicenseRow, NewVendorClient, NewVendorInstallation, readLicenseFile() (+29 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (56): hasBlockingFindings(), venueToday(), activeSnapshot(), activeVersion(), BlockedError, callerTicket(), changes(), draftBody() (+48 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (50): copy(), Certificate(), CpuLoad(), Disks(), LastBackup(), Memory(), Row(), Services() (+42 more)

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (45): app.api_key_check(), app.api_spans(), app.check_venue_list(), app.webhook_emit(), app.webhook_flush(), app.webhook_location_touched(), app.webhook_on_location(), app.webhook_on_location_child() (+37 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (47): resize(), FALLBACK_CENTER, footprintBox(), loadImageSize(), Measure, startingPlacement(), useGeoreference(), calibrate() (+39 more)

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (41): InfoPointShell(), Brand(), demo, DemoBadge(), Logo(), MapArea(), useMediaQuery(), DESKTOP_QUERY (+33 more)

### Community 59 - "Community 59"
Cohesion: 0.04
Nodes (29): app.log_event(), audit_events_occurred_idx, public.audit_events, public.edit_locks, app.floor_writable(), public.acquire_edit_lock(), public.release_edit_lock(), public.take_over_edit_lock() (+21 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (56): dependencies, @indoor/domain@workspace:*, @indoor/map-core@workspace:*, @indoor/routing@workspace:*, @indoor/ui@workspace:*, lucide-react@catalog:, react-dom@catalog:, react-router@catalog: (+48 more)

### Community 61 - "Community 61"
Cohesion: 0.09
Nodes (42): AccessGroupSelect(), DEFAULT_HOURS, EdgeRulesFields(), HOURS_ERRORS, Toggle(), ANCHOR_OWNERS, Facts(), GraphProperties() (+34 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (48): DemoRouteOptions, BottomSheet(), onClick(), onKeyDown(), onPointerDown(), onPointerMove(), onPointerUp(), cycleSnap() (+40 more)

### Community 63 - "Community 63"
Cohesion: 0.05
Nodes (40): hosting.trials, app.can_write_floor(), app.can_write_location(), app.can_write_location_type(), app.reject_locked_venue(), app.venue_locked(), app.writable_venue_ids(), edit_locks_trial_lock (+32 more)

### Community 64 - "Community 64"
Cohesion: 0.05
Nodes (52): @indoor/data@workspace:*, pdfjs-dist@catalog:, @indoor/data@workspace:*, devDependencies, @axe-core/playwright@catalog:, @biomejs/biome@catalog:, fflate@^0.8.3, @indoor/data@workspace:* (+44 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (31): EditorTourButton(), defaultDrawKinds(), EditorState, EMPTY_GRAPH, FeaturePatch, GRAPH_SHOWN, GRAPH_TOOLS, IDLE (+23 more)

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (50): roomGeometry(), areaFormat, Boundary, BOUNDARY_TOLERANCE_M, Checked, checkPolygon(), duplicateCodeIssues(), GEOMETRY_ISSUE_CODES (+42 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (35): public.vendor_clients(), public.vendor_installations(), vendor.checkins, vendor.clients, vendor.installations, vendor.licenses, licenses_one_active, public.vendor_client_create() (+27 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (45): Can(), GRACE_READ_ONLY_HINT, useLicenseReadOnly(), inVenueTime(), OUTDOOR, DeviceStatus(), deviceStatusOf(), LABELS (+37 more)

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (44): Range, RANGES, Ranked(), SECTIONS, Sparkbars(), Totals(), TrendTable(), number (+36 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (41): svgToPng(), usePickedFile(), pick(), renderPdfPage(), selectPage(), loadPdfJs(), openPdf(), PdfDocument (+33 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (43): AUDIT_CSV_HEADER, auditCsv(), auditCsvFilename(), base, API_COUNT_LABELS, AUDIT_LABELS, AUDIT_MODULE_LABELS, AUDIT_TABLE_LABELS (+35 more)

### Community 72 - "Community 72"
Cohesion: 0.07
Nodes (39): RFC-2045, RFC-2387, accepted(), claim(), logError(), NoticeRow, release(), text() (+31 more)

### Community 73 - "Community 73"
Cohesion: 0.08
Nodes (43): PERMISSION_MODULE_LABELS, ROLE_LABELS, MODULE_HINTS, modulePermissionSummary(), PermissionsDialog(), submit(), toggle(), mfaUsersKey (+35 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (42): passwordKey, settingsKey, useSaveSystemSettings(), useSendTestEmail(), useSmtpPasswordIsSet(), useSystemSettings(), AnalyticsSettings(), SystemInput (+34 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (39): CategoryRow, createCategoriesRepository(), removeFile(), saveError(), uploadIcon(), isUpload(), checkIconPng(), createFacilityTypesRepository() (+31 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (46): API_SCOPE_LABELS, API_SCOPES, API_UPSERT_MAX, ApiClosureInput, ApiHoursRow, ApiLocationUpsert, ApiParse, ApiScope (+38 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (45): CLOSE_BUTTON, OPTION_LIFT_A, SAVE_BUTTON, SELECT_BOX, EDITOR_CAM, PUBLISH_BUTTON, unitCorner(), VALIDATE_BUTTON (+37 more)

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (45): PlacementPageFilters, addYear(), EVENT_LIMITS, EVENT_PHASE_LABELS, EVENT_REPEATS, EVENT_SOON_DAYS, EVENT_STATUS_LABELS, EVENT_STATUSES (+37 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (41): main(), requireEnv(), adminModule(), DEMO_ACCOUNTS, nav(), openLogin(), signIn(), Target (+33 more)

### Community 80 - "Community 80"
Cohesion: 0.06
Nodes (44): IMDF_ACCESS_CONTROL, IMDF_ACCESSIBILITY, IMDF_AMENITY_CATEGORIES, IMDF_BUILDING_CATEGORIES, IMDF_FOOTPRINT_CATEGORIES, IMDF_LEVEL_CATEGORIES, IMDF_OCCUPANT_CATEGORIES, IMDF_OPENING_CATEGORIES (+36 more)

### Community 81 - "Community 81"
Cohesion: 0.04
Nodes (48): catalog, @axe-core/playwright, @biomejs/biome, class-variance-authority, clsx, driver.js, i18next, lucide-react (+40 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (19): SheetSnap, createExploreStore(), ExploreState, FocusMode, INITIAL, InitialExplore, initialState(), listKey() (+11 more)

### Community 83 - "Community 83"
Cohesion: 0.08
Nodes (41): DisplayFormErrors, DisplayFormValues, HEIGHT_MESSAGES, number, stackGap(), settings, toFormValues(), toPatch() (+33 more)

### Community 84 - "Community 84"
Cohesion: 0.08
Nodes (34): key(), listWithUrls(), useFloorPlans(), useUploadFloorPlan(), candidateLabels(), CandidateList(), ImageSource(), KIND_LABELS (+26 more)

### Community 85 - "Community 85"
Cohesion: 0.09
Nodes (39): BrandingForm(), BrandingPanel(), LogoDraft, LogoField(), LogoChange, useSaveBranding(), useVenueDetail(), venueKey() (+31 more)

### Community 86 - "Community 86"
Cohesion: 0.06
Nodes (38): featurePosition(), endPlace(), endTarget(), featureAt(), placeEnd(), SharedState, sharedState(), shareLink() (+30 more)

### Community 87 - "Community 87"
Cohesion: 0.09
Nodes (39): RouteGraphStatus, ExploreContext, ExploreData, ExploreProvider(), loadSearch(), NO_PREFERENCES, NO_RESTRICTED, NO_STOPS (+31 more)

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (34): RFC-9562, isPolygonal(), builtinIcon(), writeOccupants(), writeOpening(), writePoints(), snapshotToImdf(), writeBuildings() (+26 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (34): expected(), LocationPageFilters, createVenueDashboardRepository(), VenueDashboardRepository, newDb(), NO_FILTERS, PNG, signIn() (+26 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (38): TRIAL_FEATURES, TRIAL_MIN_DAYS, checkOnPremTrialRequest(), ONPREM_TRIAL_DEFAULT_DAYS, ONPREM_TRIAL_STATUSES, OnPremTrialCheck, onPremTrialRefusal(), OnPremTrialRequest (+30 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (36): INSTRUCTION_ACTIONS, IssueSeverity, geometryFindings(), instructionFindings(), isEmptyValue(), locationFindings(), planFindings(), byFloor() (+28 more)

### Community 92 - "Community 92"
Cohesion: 0.08
Nodes (39): ModuleNav, columns, dateTime, LicenseHistory(), SOURCE_LABELS, Banner(), CheckinNotice(), date (+31 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (36): privacyPage(), OUTCOMES, pending, RequestResult, requestTrial(), VerifyResult, visitorUrl, en (+28 more)

### Community 94 - "Community 94"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, css, parser, files, ignoreUnknown (+34 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (16): ACCOUNTS, capture(), shot(), input(), openModule(), PATHS, PNG, seedLocations() (+8 more)

### Community 96 - "Community 96"
Cohesion: 0.10
Nodes (31): createForUnit(), editorQueues(), featuresRetry, graphRetry, graphSaveQueue(), PropertiesPatch, retryOnStatus(), saveQueue() (+23 more)

### Community 97 - "Community 97"
Cohesion: 0.09
Nodes (31): Block(), BLOCKS, EulaConsent(), LegalBlock, legalTextVersion(), parseLegalText(), COMMON_WORDS, contextWords() (+23 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (32): createMediaRepository(), list(), IMAGE_EXTENSIONS, isBucket(), mapMediaRow(), MediaRepository, MediaRow, usagesOf() (+24 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (40): dependencies, class-variance-authority@catalog:, clsx@catalog:, driver.js@catalog:, @indoor/domain@workspace:*, radix-ui@catalog:, sonner@catalog:, tailwind-merge@catalog: (+32 more)

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (35): HoursInputs(), change(), currentGraph(), GraphActions, useGraphActions(), setEdgeAccessible(), changeEdge(), checkEdgeHours() (+27 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (26): Json, createFeaturesRepository(), list(), FeatureProps, FeatureRow, finiteNumber(), labelProps(), mapFeatureRow() (+18 more)

### Community 102 - "Community 102"
Cohesion: 0.09
Nodes (30): fileSlug(), ExportRequest, ExportResult, useExportMap(), collection(), ExportFeature, ExportFeatureCollection, ExportGeometry (+22 more)

### Community 103 - "Community 103"
Cohesion: 0.06
Nodes (35): autoStills(), frozenRuns(), audio, build, { chromium }, clips, decode(), encoded (+27 more)

### Community 104 - "Community 104"
Cohesion: 0.05
Nodes (38): environment, API_EXTERNAL_URL, GOTRUE_API_HOST, GOTRUE_API_PORT, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DB_MAX_IDLE_POOL_SIZE, GOTRUE_DB_MAX_POOL_SIZE (+30 more)

### Community 105 - "Community 105"
Cohesion: 0.06
Nodes (37): concurrency, cancel-in-progress, group, run, env, DOTNET_CLI_TELEMETRY_OPTOUT, jobs, server-scripts (+29 more)

### Community 106 - "Community 106"
Cohesion: 0.09
Nodes (14): main(), make_handler(), _allowed_origin(), _cors(), do_GET(), do_OPTIONS(), do_POST(), _fail() (+6 more)

### Community 107 - "Community 107"
Cohesion: 0.06
Nodes (36): defaults, name, runs-on, steps, timeout-minutes, runs-on, steps, timeout-minutes (+28 more)

### Community 108 - "Community 108"
Cohesion: 0.06
Nodes (36): concurrency, cancel-in-progress, group, name, runs-on, steps, name, runs-on (+28 more)

### Community 109 - "Community 109"
Cohesion: 0.08
Nodes (21): app.enforce_quota(), app.enforce_storage_quota(), app.license_is_trial(), features_quota, locations_quota, objects_license_quota, origin_points_quota, profiles_quota (+13 more)

### Community 110 - "Community 110"
Cohesion: 0.12
Nodes (31): useRole(), chooseImage(), ImageItem, ImagesDraft, LocationImagesField(), accept(), Picking, srcOf() (+23 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (21): page, vite-plugin-pwa@catalog:, vite-plugin-pwa, [product, nodeModules], authorOf(), collectNotices(), ExtraNotice, label() (+13 more)

### Community 112 - "Community 112"
Cohesion: 0.21
Nodes (34): ClosureState, DIALOG, dialog(), drawClosures(), table(), drawEditor(), featurePanel(), propertiesPanel() (+26 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (29): ConnectorFormBody(), submit(), FloorFields(), FloorSelect(), changeKind(), CONNECTOR_PROBLEM_MESSAGES, ConnectorForm, defaultName() (+21 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (17): FloorPlanVersion, submit(), FloorsRepository, checkFloorDuplicateInput(), duplicateUnitCode(), FloorDuplicateInput, FloorDuplicateProblem, suggestCodeFind() (+9 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (30): crowdAreas(), iconSpecs(), categoryIconSpecs(), facilityIconSpecs(), MinimapCanvas(), parseFacilityIcon(), canvas2d(), categoryIconTypeId() (+22 more)

### Community 116 - "Community 116"
Cohesion: 0.10
Nodes (10): DataTablePage, drawPlan(), multiPagePdf(), openGallery(), checkTable(), IMPORT_HEADER, shot(), openAuditTab() (+2 more)

### Community 117 - "Community 117"
Cohesion: 0.07
Nodes (33): @biomejs/biome, devDependencies, @biomejs/biome@catalog:, @types/geojson@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, exports (+25 more)

### Community 118 - "Community 118"
Cohesion: 0.09
Nodes (18): submit(), AccessGroupCandidate, AccessGroupRow, AccessGroupsRepository, AccessGroupWithMembers, checkedName(), createAccessGroupsRepository(), mine() (+10 more)

### Community 119 - "Community 119"
Cohesion: 0.16
Nodes (24): VenueSpec, CustomField, PictogramKey, airportStation, campus, custom, factoryWarehouse, hospital (+16 more)

### Community 120 - "Community 120"
Cohesion: 0.07
Nodes (32): devDependencies, @biomejs/biome@catalog:, supabase@catalog:, turbo@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, engines (+24 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (30): addEntrance(), attachAt(), clamp01(), closestBetween(), firstPosition(), inside(), LinkTargets, linkTargets() (+22 more)

### Community 122 - "Community 122"
Cohesion: 0.07
Nodes (31): fflate@^0.8.3, react@catalog:, zod@catalog:, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, @types/react@catalog:, typescript@catalog: (+23 more)

### Community 123 - "Community 123"
Cohesion: 0.11
Nodes (26): useVenueSelection, venuesKey, accessGroupsKey(), membersKey(), useAccessGroupMembers(), useAccessGroups(), useRemoveAccessGroup(), useSaveAccessGroup() (+18 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (30): canvasArea(), connectorColor(), drawPlan(), strokeRoute(), deskAndMonitor(), LOBBY, lobby(), screenQuad() (+22 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (27): count, fallbackLabel(), FeatureList(), onSearchKey(), GroupRow(), ItemRow(), buildRows(), collator (+19 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (15): Entry, GraphChangesInput, GraphSaveQueue, GraphSaveQueueOptions, deferred(), setup(), venue, toChanges() (+7 more)

### Community 127 - "Community 127"
Cohesion: 0.10
Nodes (27): box(), C, canvas, caption(), clamp(), ctx, drawLogo(), DURATION_MS (+19 more)

### Community 128 - "Community 128"
Cohesion: 0.12
Nodes (19): i18next@catalog:, ROUTE_TOURS, ROUTES_WITHOUT_TOUR, createDeviceTourStore(), deviceTourStore, SEEN_STORAGE_KEY, useVisitorTour(), homeTour() (+11 more)

### Community 129 - "Community 129"
Cohesion: 0.06
Nodes (30): fixture_audit_events, fixture_buildings, fixture_categories, fixture_closures, fixture_connector_stops, fixture_connectors, fixture_display_settings, fixture_edit_locks (+22 more)

### Community 130 - "Community 130"
Cohesion: 0.14
Nodes (27): ApiKeysPanel(), DeliveriesPanel(), DELIVERY_TABLE_PREFIX, isStatus(), TONES, deliveriesKey, keysKey, root (+19 more)

### Community 131 - "Community 131"
Cohesion: 0.09
Nodes (24): RFC-4180, CROWD_DISCLAIMER, cell(), CROWD_EMPTY_CELL_NOTE, CROWD_HOURS, crowdCsv(), CrowdReportPath, CrowdReportPlace (+16 more)

### Community 132 - "Community 132"
Cohesion: 0.11
Nodes (23): LibraryModel, MODEL_BASE_HEIGHT, MODEL_SCALE, createModelsLayer(), rebuild(), report(), placeModels(), libraryModel() (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (22): BrandingPreview(), CHIPS, Mark(), RouteSketch(), Branding, channel(), contrastRatio(), parseHex() (+14 more)

### Community 134 - "Community 134"
Cohesion: 0.13
Nodes (25): EditorState, TOOLS, Connector, CONNECTORS, CORRIDORS, DESTINATION, DESTINATION_UNIT, FLOOR_D (+17 more)

### Community 135 - "Community 135"
Cohesion: 0.18
Nodes (22): LandingPage(), useLanguage(), Contact(), BUILDING_ICONS, Buildings(), FEATURE_ICONS, Features(), Hero() (+14 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (8): inspect_dxf(), Inspection, is_dwg(), _read(), InspectTest, DoorAndBlockTest, plan_with_doors_and_block(), with_room_layer()

### Community 137 - "Community 137"
Cohesion: 0.12
Nodes (23): ANALYTICS_TARGET_KINDS, AnalyticsKind, AnalyticsTargetKind, byCountThenId(), CrowdEdge, CrowdPeak, CrowdPlace, CrowdSummary (+15 more)

### Community 138 - "Community 138"
Cohesion: 0.14
Nodes (25): SnapshotNodeRole, SnapshotPolygon, FloorNet, at(), CATEGORY_ID, DENSE_FLOOR, FACILITY_TYPE_ID, floorFeatures() (+17 more)

### Community 139 - "Community 139"
Cohesion: 0.08
Nodes (23): dependencies, @indoor/domain@workspace:*, maplibre-gl@catalog:, terra-draw@catalog:, terra-draw-maplibre-gl-adapter@catalog:, three@catalog:, exports, ./styles.css (+15 more)

### Community 140 - "Community 140"
Cohesion: 0.15
Nodes (21): adminToken(), ANON, anonHeaders, API, API_KEY, BUSY_CODE, gzip, INFO_POINT_CODE (+13 more)

### Community 141 - "Community 141"
Cohesion: 0.08
Nodes (27): dependencies, zod@catalog:, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, ./export (+19 more)

### Community 142 - "Community 142"
Cohesion: 0.10
Nodes (17): ComponentSummary, ConnectorLinks, graphComponents(), isolatedNodeIds(), NO_OTHERS, smallestId(), summarizeComponents(), unionFind() (+9 more)

### Community 143 - "Community 143"
Cohesion: 0.17
Nodes (23): fontCss(), main(), printPdf(), readArticles(), ADMIN_CHAPTERS, adminManualHtml(), Article, document() (+15 more)

### Community 144 - "Community 144"
Cohesion: 0.09
Nodes (15): EventSave, Fixtures, base(), playlist(), PNG, setUp(), slide(), event() (+7 more)

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (23): BrandingFormErrors, BrandingFormValues, ColorNote, colorNotes(), livePreview(), MESSAGES, ratio, empty (+15 more)

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (20): DemoOrigin, demoOrigin(), demoRoute(), destinationGroups(), routeFloorIds(), routeViewOn(), shownFloorOf(), stepTexts() (+12 more)

### Community 147 - "Community 147"
Cohesion: 0.09
Nodes (16): useVenueLabels(), applyVenueLabels(), applyVenueLanguage(), DEFAULT_TERMS, initial, readStoredLanguage(), DYNAMIC_PREFIXES, flatten() (+8 more)

### Community 148 - "Community 148"
Cohesion: 0.09
Nodes (8): InfoPointShell, Log, Paths, ConfigFile, Executable, LocalData, LogFile, WebViewData

### Community 149 - "Community 149"
Cohesion: 0.14
Nodes (12): ConversionError, _extents(), Deadline, to_original(), _expand(), extract_vectors(), _limit(), _paths() (+4 more)

### Community 150 - "Community 150"
Cohesion: 0.21
Nodes (21): LinearRingSchema, PolygonCoordinatesSchema, along(), anchored(), cross(), crossing(), EMPTY_PATCH, GraphChange (+13 more)

### Community 151 - "Community 151"
Cohesion: 0.14
Nodes (22): BuildingType, slugFromName(), TRIAL_SAMPLE_LIMITS, TRIAL_TEMPLATES, trialSample(), TrialSampleLimits, hoursRows(), point() (+14 more)

### Community 152 - "Community 152"
Cohesion: 0.24
Nodes (18): Assert-Admin(), Assert-Distro(), ConvertTo-LinuxPath(), Copy-WindowsScript(), Fail(), Get-DistroAddress(), Install-FirewallRule(), Invoke-Linux() (+10 more)

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (15): alignmentPositions(), BLOCKS, dataBytes(), dataCodewords(), divisor(), ECC_PER_BLOCK, encodeQr(), Grid (+7 more)

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (21): ModelFields(), modelsKey(), number, NumberField(), parseNumber(), checkGlb(), checkModelPlacement(), GLB_MIME (+13 more)

### Community 155 - "Community 155"
Cohesion: 0.13
Nodes (18): LineStringSchema, PolygonSchema, confidenceLevel(), isPositive(), pixelToLngLat(), PlanCorners, readObject(), readScanResult() (+10 more)

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (21): buildingCam(), buildingMarkers(), BuildingOpts, buildingRoute(), drawBuilding(), FLOOR_GAP, FLOORS, floorZ() (+13 more)

### Community 157 - "Community 157"
Cohesion: 0.18
Nodes (21): admin_psql(), bootstrap_external_db(), check_external_db(), db_psql(), dc(), die(), ensure_saml_key(), fetch_images() (+13 more)

### Community 158 - "Community 158"
Cohesion: 0.08
Nodes (23): concurrency, cancel-in-progress, group, GH_TOKEN, jobs, release, name, on (+15 more)

### Community 159 - "Community 159"
Cohesion: 0.18
Nodes (20): analyticsPdf(), lines(), blank(), crowdPdf(), hours(), tables(), A4, cellOps() (+12 more)

### Community 160 - "Community 160"
Cohesion: 0.17
Nodes (17): canEditAny(), EditorAccess, ROUTE_TOOLS, toolAllowed(), TOOLS, AudienceSelect(), geometryOf(), RouteLayer() (+9 more)

### Community 161 - "Community 161"
Cohesion: 0.19
Nodes (18): allHelpSlugs(), articles, HelpArticle, helpArticle(), helpContents(), sources, articleLinks(), articleTitle() (+10 more)

### Community 162 - "Community 162"
Cohesion: 0.15
Nodes (16): app.asset_in_use(), app.enforce_placement_image(), app.placement_locations_write(), app.placements_before_write(), objects_placement_image, placement_locations_location_idx, placement_locations_write, placements_before_write (+8 more)

### Community 163 - "Community 163"
Cohesion: 0.17
Nodes (19): userHeaders(), base32Decode(), RFC-6238, totpCode(), options, setup, enrollAccounts(), login() (+11 more)

### Community 164 - "Community 164"
Cohesion: 0.31
Nodes (16): axis_walls(), close_doors(), decode(), diagonal_walls(), drop_small(), find_rooms(), find_walls(), image_size() (+8 more)

### Community 165 - "Community 165"
Cohesion: 0.10
Nodes (21): @playwright/test@catalog:, @playwright/test, @playwright/test@catalog:, @playwright/test@catalog:, devDependencies, @biomejs/biome@catalog:, @playwright/test@catalog:, @types/node@catalog: (+13 more)

### Community 166 - "Community 166"
Cohesion: 0.13
Nodes (18): FIXTURE, generate(), subjectSetup(), target, USERS, VENUE, can(), ACCESS_SUBJECTS (+10 more)

### Community 167 - "Community 167"
Cohesion: 0.20
Nodes (19): BasemapUrlProblem, escapeAttribution(), LOCAL_HOSTS, ParsedUrl, CallerRest, installation(), modelOf(), num() (+11 more)

### Community 168 - "Community 168"
Cohesion: 0.15
Nodes (15): InfoPointPlace, SnapshotNavNode, Network, RouteDraft, gridGraph(), { performance }, draftOf(), distance() (+7 more)

### Community 169 - "Community 169"
Cohesion: 0.18
Nodes (20): access_group_members_audit, access_group_members_check, access_group_members_require_module, access_group_members_user_idx, access_groups_audit, access_groups_require_module, access_groups_touch, access_groups_venue_name (+12 more)

### Community 170 - "Community 170"
Cohesion: 0.15
Nodes (16): LATENCY_REPORT, LOCATION, signIn(), think(), setup(), options, setup(), VUS (+8 more)

### Community 171 - "Community 171"
Cohesion: 0.09
Nodes (21): agentGuidance, dependsOn, outputs, cache, persistent, cache, $schema, tasks (+13 more)

### Community 172 - "Community 172"
Cohesion: 0.14
Nodes (4): Application, App, Autostart, ConfigWindow

### Community 173 - "Community 173"
Cohesion: 0.15
Nodes (17): FIELD_PROBLEM_MESSAGES, useTypeChoice(), change(), lostOnChange(), checkCustomField(), customFieldInput(), CustomFieldProblem, customFieldsSchema() (+9 more)

### Community 174 - "Community 174"
Cohesion: 0.10
Nodes (20): concurrency, cancel-in-progress, group, jobs, update, name, on, push (+12 more)

### Community 175 - "Community 175"
Cohesion: 0.16
Nodes (7): bbox(), iou(), load(), matched(), png(), ScanFixtureTest, ScanLimitTest

### Community 176 - "Community 176"
Cohesion: 0.14
Nodes (19): isBusy(), VISITOR, MAX, options, setup(), stop, analyticsLimited, assetsOf() (+11 more)

### Community 177 - "Community 177"
Cohesion: 0.24
Nodes (16): home(), LanguageSwitch(), MobileMenu(), SiteFooter(), SiteHeader(), useDocumentMeta(), PAGES, root (+8 more)

### Community 178 - "Community 178"
Cohesion: 0.18
Nodes (18): archive_package(), assemble_package(), assert_image_key(), build_images(), build_manuals(), check_package(), collect_licenses(), copy_from_image() (+10 more)

### Community 179 - "Community 179"
Cohesion: 0.14
Nodes (14): PublishedVenue, TestVenue, Attempt, RoleTargets, SERVER_ATTEMPTS, SQUARE, ROLES, signedIn() (+6 more)

### Community 180 - "Community 180"
Cohesion: 0.14
Nodes (16): ENTRIES, Entry, HAYSTACKS, info(), isPictogramKey(), KEY_SET, PICTOGRAM_CATEGORIES, PICTOGRAM_CATEGORY_LABELS (+8 more)

### Community 181 - "Community 181"
Cohesion: 0.25
Nodes (19): bench(), box(), BUILDERS, busStop(), COLORS, cylinder(), elevator(), escalator() (+11 more)

### Community 182 - "Community 182"
Cohesion: 0.11
Nodes (19): marked, devDependencies, @biomejs/biome@catalog:, @indoor/domain@workspace:*, marked@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog: (+11 more)

### Community 183 - "Community 183"
Cohesion: 0.21
Nodes (4): render_svg(), sample_dxf(), RenderTest, ServerTest

### Community 184 - "Community 184"
Cohesion: 0.21
Nodes (15): downloadCsvTemplate(), downloadXlsxTemplate(), save(), slug(), columnIndex(), columnName(), escapeXml(), firstSheetPath() (+7 more)

### Community 185 - "Community 185"
Cohesion: 0.17
Nodes (17): ChangeSummary(), count, GROUP_LABELS, GroupSection(), ItemList(), KIND_LABELS, byName(), CHANGE_GROUPS (+9 more)

### Community 186 - "Community 186"
Cohesion: 0.14
Nodes (12): ICONS, K, scene6, CATEGORY, closureHatch(), mix(), paperGrid(), paths (+4 more)

### Community 188 - "Community 188"
Cohesion: 0.11
Nodes (19): command, environment, image, profiles, restart, volumes, ADMIN_URL, FUNCTIONS_URL (+11 more)

### Community 189 - "Community 189"
Cohesion: 0.11
Nodes (19): ADMIN_DOMAIN, API_DOMAIN, GATEWAY_MAX_AUTH, GATEWAY_MAX_FUNCTIONS, GATEWAY_MAX_REST, GATEWAY_MAX_STORAGE, GATEWAY_QUEUE_SECONDS, PANDUARAH_ANON_KEY (+11 more)

### Community 190 - "Community 190"
Cohesion: 0.11
Nodes (15): attr(), brandDir, { chromium }, emailWidth, logo, outputs, paths, pngs (+7 more)

### Community 191 - "Community 191"
Cohesion: 0.11
Nodes (18): bin, license-cli, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, vitest (+10 more)

### Community 192 - "Community 192"
Cohesion: 0.12
Nodes (18): devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vite@catalog:, vitest@catalog:, exports, vite (+10 more)

### Community 193 - "Community 193"
Cohesion: 0.20
Nodes (7): SaveState, SaveOp, SaveQueue, SaveQueueOptions, SaveStatus, deferred(), setup()

### Community 194 - "Community 194"
Cohesion: 0.13
Nodes (16): saveValid(), { chromium }, envFile, locationId(), OUT, require, rest(), root (+8 more)

### Community 195 - "Community 195"
Cohesion: 0.22
Nodes (15): CopyField(), copyText(), EmbedPanel(), MinimapSection(), EMBED_MAP_SIZE, EMBED_MINIMAP_SIZE, escapeAttribute(), iframeCode() (+7 more)

### Community 197 - "Community 197"
Cohesion: 0.16
Nodes (7): pendingId(), runDue(), scheduleViaUi(), venueLocal(), openPublish(), DESKTOP, PLACES

### Community 198 - "Community 198"
Cohesion: 0.12
Nodes (17): @types/node, devDependencies, @biomejs/biome@catalog:, @types/node@catalog:, typescript@catalog:, vitest@catalog:, vitest, license (+9 more)

### Community 199 - "Community 199"
Cohesion: 0.12
Nodes (17): typescript, dependencies, devDependencies, @biomejs/biome@catalog:, typescript@catalog:, vitest@catalog:, exports, vitest (+9 more)

### Community 200 - "Community 200"
Cohesion: 0.21
Nodes (12): areaM2(), polygonAreaM2(), ringAreaM2(), roundAreaM2(), LabelPlacement, LabelDisplay, labelDisplay(), labelPriority() (+4 more)

### Community 201 - "Community 201"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleDetection (+10 more)

### Community 202 - "Community 202"
Cohesion: 0.21
Nodes (12): Copy, COPY, en, id, Language, initialLanguage(), LanguageContext, LanguageProvider() (+4 more)

### Community 203 - "Community 203"
Cohesion: 0.21
Nodes (9): borrowTrialTemplate(), createHostedTrial(), endHostedTrial(), fillTrialForm(), HostedTrialUser, removeHostedTrial(), removeTrialRequest(), capture() (+1 more)

### Community 204 - "Community 204"
Cohesion: 0.12
Nodes (16): KEY, URL, jobs, ping, name, on, schedule, workflow_dispatch (+8 more)

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (9): removeEntrancesOf(), Draft, sameEdge(), sameNode(), mergeInto(), mergeNodes(), moveNode(), removeEdge() (+1 more)

### Community 206 - "Community 206"
Cohesion: 0.19
Nodes (15): applyGraphPatch(), edgeLengthM(), apply(), BASE, degree(), draw(), edgeList(), EMPTY (+7 more)

### Community 207 - "Community 207"
Cohesion: 0.17
Nodes (15): VenueTemplateSchema, checkLabels(), DEFAULT_LABELS, isRecord(), LABEL_LANGUAGES, LABEL_TERMS, LabelLanguage, LabelProblems (+7 more)

### Community 208 - "Community 208"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+8 more)

### Community 209 - "Community 209"
Cohesion: 0.16
Nodes (11): BrandMarkProps, Part, SYMBOL_PARTS, LOGO_HEIGHT, LOGO_WIDTH, SYMBOL_BLUE, SYMBOL_WIDTH, SYMBOL_YELLOW (+3 more)

### Community 210 - "Community 210"
Cohesion: 0.28
Nodes (13): downloadPdf(), downloadPng(), INSTRUCTIONS, qrFilename(), save(), A6_PT, contentStream(), fixed() (+5 more)

### Community 211 - "Community 211"
Cohesion: 0.26
Nodes (15): ask(), ask_secret(), assert_database_mode(), assert_env_version(), assert_own_hook_secret(), b64url(), check_prerequisites(), external_db_env() (+7 more)

### Community 212 - "Community 212"
Cohesion: 0.21
Nodes (14): daysRemaining(), GRACE_DAYS, importTooLarge(), LicenseNotice, licenseNotice(), LIMIT_KINDS, LIMIT_LABELS, LimitKind (+6 more)

### Community 213 - "Community 213"
Cohesion: 0.26
Nodes (11): public.info_points, app.log_info_point(), info_point_pairing_codes_point_idx, info_points_audit, public.create_info_point_pairing_code(), public.info_point_devices, public.info_point_heartbeat(), public.info_point_pairing_codes (+3 more)

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (13): submit(), submit(), DOMAIN, parseSsoDomains(), queryValue(), SSO_MAX_DOMAINS, SSO_MAX_METADATA_BYTES, SsoDomainsResult (+5 more)

### Community 215 - "Community 215"
Cohesion: 0.29
Nodes (14): archive_release(), build_package(), changelog_section(), check_changelog(), create_tag(), ensure_tag(), git_(), load_gate() (+6 more)

### Community 216 - "Community 216"
Cohesion: 0.20
Nodes (5): medium(), save(), simple(), text_heavy(), wall()

### Community 217 - "Community 217"
Cohesion: 0.18
Nodes (10): ConnectorInput, ConnectorRow, ConnectorsRepository, createConnectorsRepository(), isDirection(), isKind(), mapConnectorRow(), row (+2 more)

### Community 218 - "Community 218"
Cohesion: 0.33
Nodes (14): addNoise(), addTone(), bass(), CHORDS, duckGain(), kick(), midi(), mixdown() (+6 more)

### Community 219 - "Community 219"
Cohesion: 0.22
Nodes (12): app.event_locations_before_insert(), app.events_before_write(), app.license_has_feature(), event_locations_before_insert, event_locations_location_idx, events_before_write, events_floor_idx, events_touch_updated_at (+4 more)

### Community 220 - "Community 220"
Cohesion: 0.20
Nodes (4): InfoPointShell.Core, InfoPointShell.Core.Tests, ShellExitCode, CommandLineTests

### Community 221 - "Community 221"
Cohesion: 0.30
Nodes (3): RestartPolicy, Watchdog, RestartPolicyTests

### Community 222 - "Community 222"
Cohesion: 0.21
Nodes (9): vault.create_secret(), vault.key, vault.secrets, vault.update_secret(), app.log_settings_changed(), public.set_smtp_password(), public.smtp_password_is_set(), system_settings_log_changes (+1 more)

### Community 223 - "Community 223"
Cohesion: 0.15
Nodes (12): image, restart, name, services, cad, volumes, caddy-config, caddy-data (+4 more)

### Community 224 - "Community 224"
Cohesion: 0.26
Nodes (13): logging, logging, logging, logging, driver, options, logging, max-file (+5 more)

### Community 225 - "Community 225"
Cohesion: 0.17
Nodes (13): environment, ALLOWED_ORIGINS, ANALYTICS_RATE_PER_MINUTE, APP_VERSION, CAD_MAX_JOBS, CAD_QUEUE_SECONDS, JWT_SECRET, LICENSE_VENDOR_URL (+5 more)

### Community 226 - "Community 226"
Cohesion: 0.15
Nodes (13): ANON_KEY, AUTH_JWT_SECRET, DATABASE_URL, ENABLE_IMAGE_TRANSFORMATION, FILE_SIZE_LIMIT, FILE_STORAGE_BACKEND_PATH, GLOBAL_S3_BUCKET, POSTGREST_URL (+5 more)

### Community 227 - "Community 227"
Cohesion: 0.15
Nodes (13): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_MAX_ROWS, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_DB_USE_LEGACY_GUCS, PGRST_JWT_SECRET, depends_on (+5 more)

### Community 228 - "Community 228"
Cohesion: 0.15
Nodes (12): patterns, prefix, actions, interval, updates, commit-message, directory, groups (+4 more)

### Community 229 - "Community 229"
Cohesion: 0.21
Nodes (7): createEditLocksRepository(), acquire(), EditLocksRepository, Endpoint, LockRow, mapLockRow(), EditLock

### Community 230 - "Community 230"
Cohesion: 0.15
Nodes (3): IntegrationsRepository, ApiKey, Webhook

### Community 231 - "Community 231"
Cohesion: 0.24
Nodes (8): PICTOGRAM_KEYS, LIBRARY_SHAPES, LUCIDE_VERSION, partAttributes(), Pictogram(), LEGACY_SHAPES, PICTOGRAM_SHAPES, PictogramPart

### Community 232 - "Community 232"
Cohesion: 0.15
Nodes (5): CryptoKey, CryptoKeyPair, KeyUsage, SubtleCrypto, TextEncoder

### Community 233 - "Community 233"
Cohesion: 0.22
Nodes (11): ellipse(), here, lines, lucideRoot, num(), points(), rect(), require (+3 more)

### Community 234 - "Community 234"
Cohesion: 0.20
Nodes (3): rootElement, rootElement, router

### Community 235 - "Community 235"
Cohesion: 0.27
Nodes (9): createPlacementTracker(), deliver(), remember(), seen(), PLACEMENT_VIEWS_KEY, PlacementEvent, session, setup() (+1 more)

### Community 236 - "Community 236"
Cohesion: 0.23
Nodes (8): install_reset_schedule(), reset_demo(), save_snapshot(), demo.sh script, restore.sh script, rollback.sh script, rollback(), upgrade.sh script

### Community 237 - "Community 237"
Cohesion: 0.23
Nodes (12): steps, steps, BASE, CHANGES, E2E, steps, env, id (+4 more)

### Community 238 - "Community 238"
Cohesion: 0.17
Nodes (12): if, name, needs, runs-on, strategy, timeout-minutes, args, name (+4 more)

### Community 239 - "Community 239"
Cohesion: 0.21
Nodes (7): PublishSchedulesRepository, PUBLISH_SCHEDULE_STATUSES, PublishSchedule, PublishScheduleStatus, SCHEDULE_MAX_AHEAD_DAYS, SCHEDULE_NOTES_MAX, now

### Community 240 - "Community 240"
Cohesion: 0.21
Nodes (10): EntranceFeature, BASE, corridor, EMPTY, FEATURES, m(), near(), point() (+2 more)

### Community 241 - "Community 241"
Cohesion: 0.29
Nodes (7): Cell, cell(), CellQueue, centroidCell(), labelPoint(), segmentDistanceSq(), signedDistance()

### Community 242 - "Community 242"
Cohesion: 0.31
Nodes (8): aliasesKey(), PROBLEM_MESSAGES, useAliasDraft(), ALIAS_MAX_LENGTH, ALIASES_MAX, AliasProblem, checkAliases(), normalizeAliases()

### Community 243 - "Community 243"
Cohesion: 0.18
Nodes (11): depends_on, condition, required, aliases, db, depends_on, image, networks (+3 more)

### Community 244 - "Community 244"
Cohesion: 0.29
Nodes (11): healthcheck, image, restart, volumes, healthcheck, interval, retries, test (+3 more)

### Community 245 - "Community 245"
Cohesion: 0.20
Nodes (8): CommandLine, ShellMode, Configure, Help, InstallAutostart, RemoveAutostart, Show, Watchdog

### Community 246 - "Community 246"
Cohesion: 0.38
Nodes (6): useVenueBranding(), snapshot, VenueBrand, venueBrand(), brandDisplayName(), applyBranding()

### Community 247 - "Community 247"
Cohesion: 0.20
Nodes (10): condition, auth, storage, depends_on, entrypoint, image, profiles, volumes (+2 more)

### Community 248 - "Community 248"
Cohesion: 0.31
Nodes (6): api(), ReceivedWebhook, signatureValid(), startWebhookReceiver(), shot(), visitorLabel()

### Community 249 - "Community 249"
Cohesion: 0.20
Nodes (10): outputs, runs-on, jobs, changes, result, code, if, name (+2 more)

### Community 250 - "Community 250"
Cohesion: 0.44
Nodes (8): cert_json(), clean(), disk_json(), disks_json(), load_json(), memory_json(), services_json(), health-report.sh script

### Community 251 - "Community 251"
Cohesion: 0.22
Nodes (9): with, cache, fetch-depth, if-no-files-found, key, name, node-version-file, path (+1 more)

### Community 252 - "Community 252"
Cohesion: 0.22
Nodes (5): ValidatedFeature, boundary, features, FixtureFeature, issues

### Community 253 - "Community 253"
Cohesion: 0.33
Nodes (6): attributed, Basemap, BASEMAP_LAYER_ID, BASEMAP_SOURCE_ID, firstLayerAfterBackground(), setBasemap()

### Community 254 - "Community 254"
Cohesion: 0.22
Nodes (6): NORMAL_THRESHOLDS, options, SCANS, device(), heartbeat(), infoPoint()

### Community 255 - "Community 255"
Cohesion: 0.33
Nodes (8): accepted, flood(), form(), honeypot(), limited, options, post(), rejected

### Community 256 - "Community 256"
Cohesion: 0.32
Nodes (5): ConnectorDialogState, OriginPointDraft, EntranceSuggestion, Position, OriginSnap

### Community 257 - "Community 257"
Cohesion: 0.36
Nodes (5): net10.0, Microsoft.NET.Sdk, net10.0-windows, Microsoft.Web.WebView2 (1.0.4402.50), xunit.v3 (4.0.4)

### Community 258 - "Community 258"
Cohesion: 0.36
Nodes (3): license_of(), license_text(), main()

### Community 259 - "Community 259"
Cohesion: 0.32
Nodes (4): pdfText(), pdfText(), download(), evidence()

### Community 260 - "Community 260"
Cohesion: 0.29
Nodes (6): ALL, capture(), MENUS, shot(), SUPER_ADMIN_ONLY, WITHOUT_ADMIN_ONLY

### Community 261 - "Community 261"
Cohesion: 0.39
Nodes (7): base64(), Claimed, deliver(), dispatch(), encoder, rpc(), sign()

### Community 262 - "Community 262"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 263 - "Community 263"
Cohesion: 0.29
Nodes (5): compilerOptions, types, extends, include, $schema

### Community 264 - "Community 264"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, preview, test, typecheck

### Community 265 - "Community 265"
Cohesion: 0.43
Nodes (5): apply(), saved(), systemDark(), Theme, ThemeToggle()

### Community 266 - "Community 266"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 267 - "Community 267"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 268 - "Community 268"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 270 - "Community 270"
Cohesion: 0.29
Nodes (7): rest, condition, storage, depends_on, image, restart, volumes

### Community 271 - "Community 271"
Cohesion: 0.67
Nodes (5): check(), check_return(), die(), say(), uji-paket.sh script

### Community 272 - "Community 272"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 273 - "Community 273"
Cohesion: 0.33
Nodes (6): DAYS, dryRun, [file, ...flags], parseCsv(), text, usage()

### Community 274 - "Community 274"
Cohesion: 0.29
Nodes (6): concurrency, cancel-in-progress, group, name, permissions, contents

### Community 275 - "Community 275"
Cohesion: 0.29
Nodes (6): compilerOptions, jsx, lib, types, extends, include

### Community 276 - "Community 276"
Cohesion: 0.29
Nodes (5): c, doomed, h, k, r

### Community 277 - "Community 277"
Cohesion: 0.29
Nodes (6): compilerOptions, lib, types, exclude, extends, include

### Community 278 - "Community 278"
Cohesion: 0.40
Nodes (3): base64UrlDecode(), PUBLIC_FUNCTIONS, validJwt()

### Community 280 - "Community 280"
Cohesion: 0.47
Nodes (5): domainGraph(), filesIn(), functionsDir, root, specifiers()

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
Cohesion: 0.33
Nodes (5): [command, ...args], env, result, root, supabase

### Community 286 - "Community 286"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 287 - "Community 287"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 288 - "Community 288"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 289 - "Community 289"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 290 - "Community 290"
Cohesion: 0.33
Nodes (5): compilerOptions, lib, types, extends, include

### Community 291 - "Community 291"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 292 - "Community 292"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 293 - "Community 293"
Cohesion: 0.40
Nodes (4): compilerOptions, types, extends, include

### Community 295 - "Community 295"
Cohesion: 0.40
Nodes (5): on, pull_request, push, workflow_dispatch, branches

## Knowledge Gaps
- **24 isolated node(s):** `RFC-7946`, `RFC-4180`, `ConfigFile`, `Executable`, `LocalData` (+19 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 3457 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **99 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-i18next` connect `Community 51` to `Community 128`, `Community 0`, `Community 36`, `Community 8`, `Community 46`, `Community 17`, `Community 18`, `Community 19`, `Community 147`, `Community 22`, `Community 24`, `Community 58`, `Community 60`, `Community 62`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `RFC-7946`, `RFC-4180`, `ConfigFile` to the rest of the system?**
  _24 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.04171524808913071 - nodes in this community are weakly interconnected._
- **Why does `VenueId` connect `Community 14` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 5`, `Community 6`, `Community 7`, `Community 10`, `Community 11`, `Community 12`, `Community 142`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 24`, `Community 154`, `Community 27`, `Community 30`, `Community 32`, `Community 160`, `Community 34`, `Community 39`, `Community 40`, `Community 46`, `Community 47`, `Community 48`, `Community 179`, `Community 53`, `Community 61`, `Community 62`, `Community 195`, `Community 68`, `Community 69`, `Community 197`, `Community 75`, `Community 83`, `Community 85`, `Community 86`, `Community 87`, `Community 217`, `Community 89`, `Community 95`, `Community 96`, `Community 98`, `Community 101`, `Community 102`, `Community 110`, `Community 239`, `Community 113`, `Community 242`, `Community 114`, `Community 118`, `Community 121`, `Community 123`, `Community 126`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.025158730158730158 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `Community 0` to `Community 130`, `Community 5`, `Community 133`, `Community 7`, `Community 135`, `Community 265`, `Community 10`, `Community 12`, `Community 13`, `Community 17`, `Community 146`, `Community 18`, `Community 19`, `Community 22`, `Community 24`, `Community 154`, `Community 27`, `Community 32`, `Community 160`, `Community 40`, `Community 41`, `Community 46`, `Community 177`, `Community 51`, `Community 55`, `Community 185`, `Community 58`, `Community 61`, `Community 195`, `Community 68`, `Community 69`, `Community 71`, `Community 73`, `Community 74`, `Community 84`, `Community 85`, `Community 92`, `Community 93`, `Community 110`, `Community 113`, `Community 123`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.02496667070658102 - nodes in this community are weakly interconnected._